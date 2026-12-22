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
// La nuova build contiene due griglie, entrambe con numerazione 0–9.
// Associare ogni distretto al suo GameObject padre, mai all'ordine nel bundle.
const all=objects(bytes);
const index=new Map(all.map(r=>[r.id,r]));
const pointer=(data,at)=>index.get(data.readBigInt64LE(at));
const nameOf=d=>{
  const p=8+12*d.readUInt32LE(0);
  return d.toString('utf8',p+4,p+4+d.readUInt32LE(p));
};
const grids=new Map();
for(const r of all){
  const d=r.data;
  if(r.type!==114||d.length<92||d.readInt32LE(28)!==0||d.readUInt32LE(32)!==1||d.readUInt32LE(88)!==config.settlementsPerDistrict)continue;
  const go=pointer(d,4).data;
  assert.equal(nameOf(go),'Sector'+d.toString('utf8',36,37));
  const transform=pointer(go,8).data;
  const parent=pointer(transform,60+12*transform.readUInt32LE(52)).data;
  const grid=nameOf(pointer(parent,4).data);
  if(!grids.has(grid))grids.set(grid,[]);
  grids.get(grid).push(r);
}
const current=build==='27506826';
if(current)assert.deepEqual([...grids.keys()].sort(),['Runtime_RealmGrid_v0','Runtime_RealmGrid_v1']);
else assert.equal(grids.size,1);
const labels = {
  farm_1: 'Reservoir', lab_1: 'Laboratory', defense_points: 'Bunker',
  equipment_discount_1: 'Gear Factory', weapon_discount_1: 'Arms Factory',
  block_station: 'Abandoned Checkpoint', improved_alcohol_cargo_exchange: 'Black Market'
};

function district({data},alternate=false) {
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
  const buildings = alternate?[]:{};
  for (let i = 0; i < buildingCount; i++) {
    const grid = readGrid();
    offset += 28 + 4 * data.readUInt32LE(offset + 24);
    const name = labels[readString()];
    assert.ok(name);
    if(alternate)buildings.push({name,grid});
    else{assert.ok(info.buildings.includes(name));buildings[name]=grid;}
  }
  assert.equal(data.length - offset, 28);
  if(!alternate)assert.deepEqual(Object.keys(buildings).sort(), [...info.buildings].sort());
  return {id: 'district-' + index, name: info.name, settlements, buildings};
}

function layout(records,alternate=false){
 const result=records.map(r=>district(r,alternate)).sort((a,b)=>a.id.localeCompare(b.id));
 assert.equal(result.length,config.districts.length);
 assert.equal(new Set(result.map(d=>d.id)).size,result.length);
 const grid=result.flatMap(d=>[...d.settlements,...(alternate?d.buildings.map(b=>b.grid):Object.values(d.buildings))]);
 assert.equal(new Set(grid.map(String)).size,grid.length);
 return result;
}
const districts=layout(current?grids.get('Runtime_RealmGrid_v0'):[...grids.values()][0]);
const alternate=current?layout(grids.get('Runtime_RealmGrid_v1'),true):null;
console.log('{"steamBuild":'+JSON.stringify(build)+',"districts":[');
console.log(districts.map(d=>JSON.stringify(d)).join(',\n'));
if(alternate){
 console.log('],"alternate":[');
 console.log(alternate.map(d=>JSON.stringify(d)).join(',\n'));
}
console.log(']}');
