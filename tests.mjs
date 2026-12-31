import {days,due,calendarDay,themes} from './src/core.js';
import assert from 'node:assert/strict';
const zone='Europe/Copenhagen';
const t=calendarDay(new Date('2026-12-30T23:15Z'),zone);
for(const [v,d] of [['1/1',1],['2027-01-02',2],['2 dage (02.01)',2],['2026-12-29',-2],['3',3],['31/02',null],['unknown',null],['i morgen',1],['2026-12-31T23:30Z',1]]) assert.equal(days(v,t,zone),d);
assert.deepEqual([null,-1,0,1,2,3].map(d=>due(d,2)),[false,false,true,true,true,false]);
assert.equal(due(0,0),true);
assert.equal(new Set(themes).size,38);

for (const [value,expected] of [
 ['0.0',0],['2.0',2],['2.00',2],['om 2.0 dage',2],['in 3.0 days',3],
 ['-1.0',-1],['2.01',2],['2.01.2027',2],['31.02',null]
]) assert.equal(days(value,t,zone),expected,value);
assert.equal(due(days('0.0',t,zone),0),true);
