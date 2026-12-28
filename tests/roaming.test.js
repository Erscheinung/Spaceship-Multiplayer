import test from 'node:test';
import assert from 'node:assert/strict';
import { cityObstacles, FLIGHT_SPEED } from '../src/lib/game/course.js';
import { Simulation } from '../src/lib/game/simulation.js';
import { advanceDelivery, createDeliveryState, hitDeliveryTargets, finishDelivery, spawnDestination, stopInView } from '../src/lib/game/delivery.js';

test('endless solo shuffles all four phrases, rotates destinations and bounds long-run entities', () => {
  const sim = new Simulation({ solo: true, settings: { mode: 'delivery' }, random: () => .5 });
  sim.setInput(0, { x: 0, z: 0, cruise: true, boost: true, turbo: true });
  const kinds = new Set(), kindCounts = new Map(); let maxTargets = 0, maxReleases = 0, previousSerial = 0, lastEncounter = 0, maxGap = 0;
  for (let i = 0; i < 60 * 360; i++) {
    sim.tick();
    if(sim.state.delivery.encounterSerial !== previousSerial){
      previousSerial = sim.state.delivery.encounterSerial;
      maxGap = Math.max(maxGap, sim.state.time-lastEncounter);lastEncounter=sim.state.time;
      const kind=sim.state.delivery.targets.at(-1)?.kind;kindCounts.set(kind,(kindCounts.get(kind)??0)+1);
    }
    sim.state.delivery.targets.forEach(target => {
      kinds.add(target.kind);
      assert.ok(Number.isFinite(target.x + target.y + target.z));
      assert.ok(Math.abs(target.x) <= 12 && target.y >= 1.5 && target.y <= 24);
    });
    maxTargets = Math.max(maxTargets, sim.state.delivery.targets.length);
    maxReleases = Math.max(maxReleases, sim.state.delivery.releases.length);
  }
  assert.deepEqual([...kinds].sort(), ['crab', 'moth', 'parcel', 'sorter']);
  assert.equal(sim.state.over, false);
  assert.ok(maxTargets <= 8 && maxReleases <= 16, `${maxTargets}/${maxReleases}`);
  assert.ok(sim.state.delivery.encounterSerial >= 12);
  assert.ok([...kindCounts.values()].every(count=>count>=3));
  assert.ok(maxGap < 50, `Encounter gap ${maxGap}s`);
  assert.equal(sim.state.players[0].hp, 5);
});

function spawnNextRoaming(delivery, players) {
 const serial=delivery.encounterSerial;
 let time=delivery.nextEncounter;
 for(let attempt=0;attempt<100&&delivery.encounterSerial===serial;attempt++) {
  players.forEach(p=>{p.z=-25*time});
  advanceDelivery(delivery,{time,dt:0,players,callbacks:{random:()=>.25}});
  if(delivery.encounterSerial!==serial)return time;
  time=Math.max(time+.25,delivery.nextEncounter);
 }
 assert.fail('A roaming encounter never found a clear approach during forward flight');
}

test('sorter requires three distinct swept hits and releases one letter per drawer', () => {
  const d = createDeliveryState(true);
  const players = [{id:0,active:true,hp:5,x:0,y:4,z:0}];
  d.bag = ['sorter'];
  const spawnedAt=spawnNextRoaming(d,players);
  const target = d.targets[0];
  for (let i=0;i<3;i++) {
    const time = spawnedAt + 1 + i;
    const motion = advanceDelivery(d, {time,dt:1,players});
    const bullet = {id:i,x:target.x,y:target.y,z:target.z-10,life:1};
    hitDeliveryTargets(d,{bullets:[bullet],bulletStarts:new Map([[i,{...bullet,z:target.z+10}]]),targetStarts:motion.targetStarts,time});
    assert.equal(target.drawers, i+1);
  }
  assert.equal(target.stage,'stamped');
  assert.equal(d.releases.length,3);
  assert.equal(finishDelivery(d,{time:120}),false);
});

test('every shuffled cycle has unique IDs and all four kinds before repeats', () => {
 const d=createDeliveryState(true), players=[{id:0,active:true,hp:5,x:0,y:4,z:0}]; const ids=new Set();
 for(let cycle=0;cycle<4;cycle++) {
  const kinds=[];
  for(let i=0;i<4;i++) {
   d.targets=[];
   spawnNextRoaming(d,players);
   kinds.push(d.targets[0].kind);
   for(const t of d.targets){assert.ok(!ids.has(t.id));ids.add(t.id)}
  }
  assert.equal(new Set(kinds).size,4);
 }
});

test('encounters never delete or relocate the deterministic road obstacle kit', () => {
 const sim = new Simulation({solo:true,settings:{mode:'delivery'},random:()=>.5});
 sim.setInput(0,{x:0,z:0,cruise:true,boost:true});
 let sawEncounter = false;
 for(let i=0;i<60*40;i++) {
  const expected = cityObstacles(sim.state.time+1/60, sim.state.players.filter(p=>p.active&&p.hp>0));
  sim.tick();
  assert.deepEqual(sim.state.obstacles, expected);
  if(sim.state.delivery.targets.length)sawEncounter=true;
 }
 assert.ok(sawEncounter);
});

test('a courier hugging either edge of the lane still delivers, and nothing hides the post stop on approach', () => {
  for (const world of ['postlands', 'lantern']) for (const side of [-1, 1]) {
    const sim = new Simulation({ solo: true, settings: { mode: 'delivery', world }, random: () => .5 });
    let stops = 0, delivered = 0, current = null;
    for (let i = 0; i < 60 * 180; i++) {
      sim.setInput(0, { x: side * (i % 120 < 90 ? 1 : 0), z: 0, cruise: true }); sim.tick();
      const { delivery, time } = sim.state; delivery.rack[0].letters = Math.max(1, delivery.rack[0].letters);
      const stop = delivery.destination; if (!stop) { current = null; continue; }
      if (current?.id !== stop.spawnedAt) {
        current = { id: stop.spawnedAt, done: false }; stops++;
        for (const o of cityObstacles(time, [{ z: stop.z + 130 }], world)) {
          assert.ok(Math.abs(o.z - stop.z) > (o.depth ?? 0) / 2 + 6, `${world}: ${o.type} inside the stop`);
          if (o.z > stop.z && o.z < stop.z + 85) assert.ok(o.kind === 'tower' && Math.abs(o.x) > 5, `${world}: ${o.type} in front of the stop`);
        }
      }
      if (stop.deliveredAt !== null && !current.done) { current.done = true; delivered++; }
    }
    assert.ok(stops >= 2); assert.ok(delivered >= stops - 1, `${world} ${side}: ${delivered} of ${stops}`);
  }
});

test('an empty mailbag postpones the post stop until there is something to deliver', () => {
  const sim = new Simulation({ solo: true, settings: { mode: 'delivery' }, random: () => .5 }), { delivery } = sim.state;
  const fly = seconds => { for (let i = 0; i < 60 * seconds; i++) { sim.setInput(0, { x: 0, z: 0, cruise: true }); delivery.rack.forEach(rack => { rack.letters = 0; }); delivery.releases = []; sim.tick(); if (delivery.destination) return true; } return false; };
  delivery.encounterSerial = 3; delivery.nextEncounter = 0;
  assert.equal(fly(12), false); assert.equal(delivery.stopDue, true);
  delivery.rack[0].letters = 1; sim.tick();
  assert.ok(delivery.destination); assert.equal(delivery.stopDue, false);
});

test('a missed post stop comes round again, for the same shop, while mail is aboard', () => {
  const sim = new Simulation({ solo: true, settings: { mode: 'delivery' }, random: () => .5 }), { delivery } = sim.state;
  delivery.encounterSerial = 3; delivery.nextEncounter = 0; let first = null, again = null;
  for (let i = 0; i < 60 * 60 && !again; i++) {
    sim.setInput(0, { x: 0, z: 0, cruise: true, lift: true }); delivery.rack[0].letters = 2; sim.state.players[0].y = 27.5; sim.tick();
    const stop = delivery.destination; if (stop && !first) first = { at: stop.spawnedAt, shop: stop.shop };
    if (first && stop && stop.spawnedAt > first.at) again = stop;
  }
  assert.ok(again, 'no second chance'); assert.equal(again.shop, first.shop); assert.equal(delivery.deliveries, 0);
});
test('co-op clears targets it has flown past', () => {
  const sim = new Simulation({ solo: false, settings: { mode: 'delivery' }, random: () => .5 });
  for (let i = 0; i < 60 * 40; i++) { for (const id of [0, 1]) sim.setInput(id, { x: 0, z: 0, cruise: true }); sim.state.players.forEach(p => { p.hp = 5; p.cooldown = 9; }); sim.tick();
    const lead = Math.min(...sim.state.players.map(p => p.z)); assert.ok(sim.state.delivery.targets.every(t => t.completedAt !== null || t.z < lead + 46)); }
});

test('a post stop always finds a spot in clear view, from anywhere on the route', () => {
  for (const world of ['postlands', 'lantern']) for (let start = 0; start < 576; start += 2) {
    const time = 40, delivery = { world, milestones: {} }, z = time * FLIGHT_SPEED - 1600 - start;
    spawnDestination(delivery, [{ z, alive: true, hp: 3 }], time);
    assert.ok(stopInView(delivery.destination.z, time, world), `${world} from ${start} m`);
    assert.ok(z - delivery.destination.z > 270, 'far enough ahead to see it coming');
  }
});
