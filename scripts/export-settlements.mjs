import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {objects} from './atlas.mjs';
import {readBundle} from './unity-bundle.mjs';

// Output goes to stdout so a new client can be compared before replacing the snapshot.
const [file, build] = process.argv.slice(2);
assert.ok(file && /^\d+$/.test(build), 'Uso: node scripts/export-settlements.mjs <bundle> <build Steam>');
const config = JSON.parse(readFileSync(new URL('../data/districts.json', import.meta.url)));
const header = readBundle(file, 64);
const bytes = readBundle(file, Number(header.readBigUInt64BE(24)));
const records = objects(bytes, 'SettlementIndex');
const labels = {
  farm_1: 'Reservoir', lab_1: 'Laboratory', defense_points: 'Bunker',
  equipment_discount_1: 'Gear Factory', weapon_discount_1: 'Arms Factory',
  block_station: 'Abandoned Checkpoint', improved_alcohol_cargo_exchange: 'Black Market'
};

function district({data}) {
  // The anonymous sector component starts with the MonoBehaviour header.
  assert.equal(data.readInt32LE(28), 0);
  let offset = 32;
  function readString() {
    const length = data.readUInt32LE(offset);
    const value = data.toString('utf8', offset + 4, offset + 4 + length);
    offset += 4 + Math.ceil(length / 4) * 4;
    return value;
  }
  function readGrid() {
    return [data.readInt32LE(offset), data.readInt32LE(offset + 4)];
  }
  const index = Number(readString());
  const info = config.districts[index];
  assert.ok(info);
  offset += 48; // Four mesh references precede the cell array.
  const count = data.readUInt32LE(offset);
  assert.equal(count, config.settlementsPerDistrict);
  offset += 4;
  const settlements = [];
  for (let i = 0; i < count; i++) {
    const [x, y] = readGrid();
    const worldX = data.readFloatLE(offset + 8);
    const worldZ = data.readFloatLE(offset + 16);
    // Validate the staggered grid against the two independent world coordinates.
    assert.ok(Math.abs((x + Math.abs(y % 2) / 2) * 1.0132785 - worldX) < 0.00001);
    assert.ok(Math.abs(y * 0.8775 + worldZ) < 0.00001);
    offset += 24 + 4 * data.readUInt32LE(offset + 20);
    const id = data.readUInt32LE(offset);
    assert.ok(id < count && !settlements[id]);
    settlements[id] = [x, y];
    offset += 32; // Index, two object references and an aligned flag.
  }
  const buildingCount = data.readUInt32LE(offset);
  offset += 4;
  const buildings = {};
  for (let i = 0; i < buildingCount; i++) {
    const grid = readGrid();
    offset += 28 + 4 * data.readUInt32LE(offset + 24);
    const name = labels[readString()];
    assert.ok(info.buildings.includes(name));
    buildings[name] = grid;
  }
  assert.equal(data.length - offset, 28);
  assert.deepEqual(Object.keys(buildings).sort(), [...info.buildings].sort());
  return {id: 'district-' + index, name: info.name, settlements, buildings};
}

const districts = records.map(district).sort((a, b) => a.id.localeCompare(b.id));
assert.equal(new Set(districts.map(d => d.id)).size, config.districts.length);
const grid = districts.flatMap(d => [...d.settlements, ...Object.values(d.buildings)]);
assert.equal(new Set(grid.map(String)).size, grid.length);
console.log('{"steamBuild":' + JSON.stringify(build) + ',"districts":[');
console.log(districts.map(d => JSON.stringify(d)).join(',\n'));
console.log(']}');
