import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const hub=readFileSync(new URL('../app/final/page.tsx',import.meta.url),'utf8');
const home=readFileSync(new URL('../app/page.tsx',import.meta.url),'utf8');
test('final hub linked from home',()=>assert.match(home,/href="\/final"/));
test('evidence counts distinguish records and actual usage',()=>{for(const s of ["Candidate response records','5","Employer audience responses','2","Conditional unpaid pilot interest','1","Documented paying customers','0","Verified repeat use','Unknown","not seven verified distinct application users"])assert.ok(hub.includes(s));});
test('creative transfer retains nonparticipation alternative and human judgment',()=>{for(const s of ['Equivalent alternative','Human judgment','no independent verification','No automated ranking'])assert.ok(hub.includes(s));});
test('commercial model and effort boundaries preserved',()=>{for(const s of ['2,500','1,700','800 (32%)','3,400','34,000','five additional collective candidate hours','90 days','10,000'])assert.ok(hub.includes(s));});
test('worksheet is local only and creates no lead',()=>{assert.match(hub,/URL\.createObjectURL/);assert.match(hub,/Nothing was submitted/);assert.doesNotMatch(hub,/fetch\(|supabase|localStorage/);});

test('final MONEY governance and voluntary contact',()=>{for(const s of ['1,500','eight founder hours','40 founder hours','one actual paid process','two documented conditional purchasing commitments','30% post-acquisition','one targeted corrective iteration','mailto:hanadagerbuilds@gmail.com','Contact us about a voluntary pilot','Do not include confidential candidate information'])assert.ok(hub.includes(s));assert.ok(!hub.includes('three qualifying paid commitments'));});
