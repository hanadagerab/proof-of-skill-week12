import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../app/product/page.tsx',import.meta.url),'utf8');
test('finance owner transition clears history and previous private draft',()=>{assert.match(s,/owner\.current=next;generation\.current\+\+/);assert.match(s,/setUserId\(next\);setHistory\(\[\]\);setSaved\(false\)/);assert.match(s,/if\(previous!==null\)\{setForm\(\{\.\.\.initial\}\);setGenerated\(null\);\}/);assert.match(s,/userId&&history\.map/)});
test('finance load and save discard responses from previous owner generation',()=>{for(const name of ['load','save']){const part=s.split('async function '+name+'()')[1].split('\n')[0];assert.match(part,/owner\.current!==userId/);assert.match(part,/const epoch=generation\.current/);assert.match(part,/await .*?;if\(epoch!==generation\.current\|\|owner\.current!==userId\)return/)}assert.match(s,/\.eq\('user_id',userId\)/)});
