import test from 'node:test';
import assert from 'node:assert/strict';
import {inflate} from '../scripts/unity-bundle.mjs';

test('Il lettore LZ4 ricostruisce anche sequenze lunghe con riferimenti sovrapposti',()=>{
  // Sequenze sintetiche ripetute con distanze diverse, poi cinque byte letterali.
  for(const seed of ['a','BCD','0123456789']){
    const length=seed.length, extra=255*256+21, count=15+4+extra;
    const block=Buffer.concat([
      Buffer.from([(length<<4)|15]),Buffer.from(seed),Buffer.from([length,0]),
      Buffer.alloc(256,255),Buffer.from([21,0x50]),Buffer.from('fine!')
    ]);
    const expected=seed+seed.repeat(Math.ceil(count/length)).slice(0,count)+'fine!';
    for(const mode of [2,3])assert.equal(inflate(block,expected.length,mode).toString(),expected);
  }
  assert.throws(()=>inflate(Buffer.from([0x10,66,2,0]),5,2),/Offset LZ4/);
  assert.throws(()=>inflate(Buffer.from([0x1f,66,1,0,255]),512,2),/incompleto/);
});
