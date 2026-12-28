# World and ship module contract

Local frame everywhere: +X right, +Y up, **-Z forward**. Units are metres. The route (`course.js courseFrame(distance)`) curves, climbs and banks; hairpins bring other legs of the route near this one. Ships fly x ±13, y 0..28; the deck surface is y = -4 (`DECK_Y`), so a ship at y 0 is 4 m above it. Camera sits ~11.5 m behind and 3 m above the ship.

## World: `worlds/<id>.js` exports `create<Id>({ scene, renderer, camera, quality })`
Returns `{ sky, ready, obstacle(piece), update(frame), dispose() }`.
- `sky`: overrides for `atmosphere.js setPalette` (colours and light levels for day, golden hour, night).
- `ready`: promise, resolved when textures are decoded.
- `obstacle(piece)`: called ONCE per type in `course.js OBSTACLE_TYPES[id]` at load; returns a Group. The engine clones it (shared geometry/material) and poses it. Towers: origin at route height y=0 with the solid volume from y=-4 to y=height-4, centred on x/z, `width`×`depth`. Gates: origin at the centre of the solid beam, `width`×`height`×`depth`. **The visible solid mass must fill the collision box and not extend past it by more than 0.3 m where a ship could touch it.** Supports of gates belong outside |x| > 13.6. Decoration that reads as soft (petals, bunting, vines, lantern strings above) may overhang.
- `update({ distance, time, dt, night, gold, camera, point, boost })` runs every frame: no allocation, no geometry creation, no texture creation. Move/recycle only.
- `quality.detail` (1 desktop, .6 phone) scales foliage cards, far clusters and decor counts at build time.
- `dispose()` frees every geometry, material and texture the module made and removes its objects.

Use `worlds/kit.js`: `KitBuilder` (merge into one geometry), `paintedMaterial` (cel ramp + atlas + night emissive), `createRibbon` (deck, parapets, rails, cables that follow the banked course), `createSegments` (recycled scenery with hairpin clearance via `userData.clear={x,z,radius}`), `placeOnCourse`, `routeClearance`, `seeded`, `loadTexture`.

Scenery stays outside |x| ≥ 13.6 for all heights a ship can reach (y -4..30). Overhanging soft foliage above y 14 may reach |x| 10.

Budget per world, whole frame, desktop 1280×800: ≤ 110 draw calls including shadow pass, ≤ 170k triangles, ≤ 12 MB GPU textures; phone tier ≤ 75 calls, ≤ 90k triangles. Merge aggressively; one shared atlas material per world. Load build ≤ 250 ms on a laptop.

## Ship: `ships/<id>.js` exports `create<Id>({ color, owner, quality })`
Returns `{ group, update(state), dispose() }`. Nose toward -Z, origin at the centre of mass, wingspan 4.0-4.6 m, length ≤ 5 m, height ≤ 1.7 m. `color` is the pilot's chosen accent (hex string).
`update(state)`: `{ time, dt, vx, vy, boost, surge (0..1 above cruise), ability (seconds left), abilityTime (seconds since start), duration, abilityDir (-1,0,1), charge (0..1), invulnerable, night }`. The engine already poses, banks and pitches `group`; animate children only. No per-frame allocation. Budget ≤ 9 draw calls, ≤ 14k triangles.

## Post stop: world method `stop()`
Called once at load, after the obstacles. Returns `{ group, update(state) }`; the world's `dispose()` frees it. It is the delivery goal: something that **hangs over the route** and carries a hoop the ship flies through. Origin at the route centre, y=0 is route height (deck at -4), hoop opening faces the pilot (+Z) and has an inner radius of about 12.5 centred at x 0, y 9, so it frames the whole flight lane. No ground supports (it can appear beside any scenery). Inside |x| < 13.6 and below y 30 only soft things (garland, lanterns, ribbon, small bulbs); the hard body sits above y 24. `update({ time, dt, night, calm, lit (0..1), district (0,1,2) })`: `lit` goes 0 to 1 when the mail is delivered and must be unmistakable; `district` picks one of three signs (Nightjar Radio, Comet Coffee, Moss & Moon). No allocation per frame. Budget: 6 draw calls, 14k triangles, no new texture above 512x512.

## Encounters: `encounters.js` exports `createEncounters({ quality })`
Returns factories `moth, parcel, crab, sorter, letter, bulb`, each giving `{ group, update(state) }`, plus `dispose()`. Factories are called several times (pooled), so share geometry and materials. Local frame: +Z faces the pilot, origin at the hit centre. The engine poses and scales `group`; animate children only. `state`: `{ time, dt, night, calm, open (0 closed to 1 open), ready (can be hit now), done (0..1 after success), repairing (crab, 0..1), drawers (sorter, drawers already opened 0..3), index, held (letter/bulb, 0..1 flying to the ship) }`. No allocation per frame.

## Seeing your work
Write a comma-separated list of shot names into `.lab/request` (e.g. `hero,night`), optionally `ship=manta` on a second line. Wait until `.lab/done` appears or updates (about 10-25 s; poll with sleep 3). PNGs land in `.lab/out/`, statistics and any shader/page errors in `.lab/log.txt`. View the PNGs with your image viewing tool. Shots: hero, turn, gold, night, nightturn, portrait, portraitnight, high, landscape, close, closenight, ability, stop, stoplit, stopnight, stopportrait, cast, castnight, castdone. Do not try to launch a browser or a server yourself; the sandbox blocks both.
