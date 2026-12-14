// Read UnityFS LZ4 blocks from the installed game's localization assets.
import {readFileSync} from 'node:fs';

export function inflate(input, length, mode) {
  if (!mode) return input;
  if (![2, 3].includes(mode)) throw new Error('Compressione UnityFS sconosciuta');
  const out = Buffer.alloc(length);
  let at = 0, to = 0;
  function run(n) {
    if (n !== 15) return n;
    let b;
    do { if (at >= input.length) throw new Error('LZ4 incompleto'); b = input[at++]; n += b; } while (b === 255);
    return n;
  }
  while (at < input.length) {
    const tag = input[at++];
    const literals = run(tag >> 4);
    if (to + literals > length || at + literals > input.length) throw new Error('LZ4 non valido');
    input.copy(out, to, at, at + literals);
    to += literals;
    at += literals;
    if (at === input.length) break;
    const back = input.readUInt16LE(at);
    at += 2;
    const count = run(tag & 15) + 4;
    if (!back || back > to || to + count > length) throw new Error('Offset LZ4 non valido');
    // Una corrispondenza LZ4 può ripetere una sequenza più corta del blocco.
    // Ogni copia usa soltanto byte già prodotti, anche se count supera back.
    const start = to - back, end = to + count;
    while (to < end) {
      const n = Math.min(end - to, to - start);
      out.copyWithin(to, start, start + n);
      to += n;
    }
  }
  if (to !== length) throw new Error('Blocco incompleto');
  return out;
}

export function bundleFiles(path){
  return readBundle(path,0,0,true);
}
export function readBundle(path, limit = Infinity, start = 0, directoryOnly = false) {
  const bytes = readFileSync(path);
  if (bytes.toString('ascii', 0, 7) !== 'UnityFS') throw new Error('Formato inatteso');
  let p = bytes.indexOf(0, bytes.indexOf(0, 12) + 1) + 9;
  const compressed = bytes.readUInt32BE(p), size = bytes.readUInt32BE(p + 4);
  const flags = bytes.readUInt32BE(p + 8);
  p = Math.ceil((p + 12) / 16) * 16;
  const infoStart = flags & 128 ? bytes.length - compressed : p;
  const info = inflate(bytes.subarray(infoStart, infoStart + compressed), size, flags & 63);
  if (!(flags & 128)) p += compressed;
  if (flags & 512) p = Math.ceil(p / 16) * 16;
  if(directoryOnly){
    let pos=20+10*info.readUInt32BE(16);
    const files=[],size=info.readUInt32BE(pos);
    pos+=4;
    for(let i=0;i<size;i++){
      const end=info.indexOf(0,pos+20);
      files.push({name:info.toString('utf8',pos+20,end),start:Number(info.readBigUInt64BE(pos)),length:Number(info.readBigUInt64BE(pos+8))});
      pos=end+1;
    }
    return files;
  }
  const blocks = [];
  let decoded = 0;
  for (let i = 0; i < info.readUInt32BE(16) && decoded < limit; i++) {
    const pos = 20 + i * 10, len = info.readUInt32BE(pos + 4);
    if(decoded+info.readUInt32BE(pos)>start){
      blocks.push(inflate(bytes.subarray(p, p + len), info.readUInt32BE(pos), info.readUInt16BE(pos + 8) & 63).subarray(Math.max(0,start-decoded)));
    }
    decoded += info.readUInt32BE(pos);
    p += len;
  }
  return Buffer.concat(blocks);
}
