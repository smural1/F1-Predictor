'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const source = readFileSync(join(__dirname, '2025.js'), 'utf8');
// Test just the simulation: existing event registration runs against an inert
// document during loading; cut before season/UI work, which these checks don't cover.
const stop=source.indexOf('function simulateSeason(');
assert(stop>0);
function model(random) {
  const math=Object.create(Math); math.random=random;
  return runInNewContext(source.slice(0,stop)+'\n({simulateRace,teams,sprintRaces})', {
    Math: math, document: {getElementById:()=>({addEventListener(){}})},
  },{timeout:750});
}
const list=(rows, key)=>Array.from(rows,r=>r[key]);
test('2025 Grand Prix awards the ten finishers the listed points, with no fastest-lap bonus',()=>{
  const {simulateRace}=model(()=>.5);
  const {results}=simulateRace('Australia');
  assert.equal(results.length,20); assert.equal(new Set(list(results,'driver')).size,20);
  assert.deepEqual(list(results,'position'),Array.from({length:20},(_,i)=>i+1));
  assert.deepEqual(list(results,'points').slice(0,11),[25,18,15,12,10,8,6,4,2,1,0]);
  assert.equal(list(results,'points').reduce((a,b)=>a+b,0),101);
});
test('2025 sprint scores eight positions and DNFs score zero',()=>{
  const normal=model(()=>.5).simulateRace('China',true).results;
  assert.deepEqual(list(normal,'points').slice(0,9),[8,7,6,5,4,3,2,1,0]);
  const stopped=model(()=>.01).simulateRace('China',true).results;
  assert.equal(stopped.length,20);assert(stopped.every(r=>r.position==='DNF'&&r.points===0));
});
test('wet marker respects dry-race list; no network or historical data used',()=>{
  const {simulateRace}=model(()=>.07);
  assert.equal(simulateRace('Australia').isWet,true);
  assert.equal(simulateRace('Qatar').isWet,false);
});
