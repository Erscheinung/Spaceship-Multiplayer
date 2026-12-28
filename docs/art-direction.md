# Neon Wing visual direction

Hand-painted anime skies, real architecture and one small courier ship. Everything should look like a frame from an illustrated film that happens to run at 60 fps. The approved paintings are in [`concepts/`](concepts); compare every visual change with them, side by side.

## Two worlds

**Hanging Postlands** ([day](concepts/postlands-day.jpg), [night](concepts/postlands-night.jpg)) is a postal town built on floating stone. A pale marble viaduct with brass rails runs above a sea of cloud. Stacked houses, wisteria, umbrella pines and cherry trees grow on islands joined by red footbridges. The feeling is height, air and light.

**Lantern Circuit** ([day](concepts/lantern-day.jpg), [night](concepts/lantern-night.jpg)) is a market street under an orbital ring. Stone arcades, trams, striped stalls and paper lanterns crowd wet cobbles that mirror every light. The feeling is warmth, crowds and shelter.

They must never read as one city with two palettes. Postlands is open below and beside the road; Lantern encloses it.

## Three ships

Each ship is recognisable from behind, at 50 pixels wide, at night.

| Ship | Painting | Reads as | Signature |
| --- | --- | --- | --- |
| Swallowtail | [port](concepts/postlands-ship.jpg) | pearl gull wings, forked tail, cyan turbines | Swallow Dash: barrel roll |
| Kestrel Express | [port](concepts/lantern-ship.jpg) | coral cargo shell, amber thrusters, tail feathers | Mail Call: feathers fan, letters fly in |
| Manta | [port](concepts/manta-ship.jpg) | indigo hull, scalloped copper wings, one violet ring | Tidal Wave: light runs to the wingtips |

## Rules

- Colour has jobs. Amber lamps are targets, cyan and coral gems are upgrades, the cyan road line is the route, and neon pink in the interface is the one thing to press.
- Neon is an accent: shop signs, the route line, engines. It earns its brightness by sitting in a painted world.
- Large shapes first. Vary silhouettes and construction before adding small props, and leave stretches of open sky or plain wall so the busy places matter.
- Arrange a designed kit. Random variation and repeated blocks are not a finish.
- Obstacles share the town's architecture but keep simple, honest silhouettes that match their collision boxes. They never fade or vanish.
- Judge the result in motion: through boost and turns, on portrait and desktop, by day and night.

## Interface

The world is the menu. The chosen ship hovers at the real start line of the chosen world; the words float over a dusk gradient, and launching only moves the camera. No cards or panels over the scene, except settings and pause, which use night-sky ink glass.

White lettering, the cyan route line for what is selected, and one neon shop sign per screen: the thing to press, pink tube on plum. Settings are plain text with the same cyan line, never dropdowns. The mark is the original bow-tie, bent from a pink and a cyan tube. RocknRoll One for names and numbers, Zen Maru Gothic for everything else, sentence case throughout. In flight the centre of the screen belongs to the world.

## Light

The sky follows the device's local clock (dawn at 06:00, dusk at 18:00) or a chosen preset. One directional light casts shadows. Windows, lanterns and wet reflections are painted into materials, never separate lights.

## Frame budget

Whole frame: at most 110 draw calls and 170k triangles on desktop, 75 and 90k on phones. Every shader is compiled and every prop pooled before the Fly button appears; nothing is built, compiled or allocated during flight. The [module contract](world-contract.md) has the details, and `scripts/benchmark-flight.mjs` measures a full lap.

Earlier art direction (Afterlight Skyway, November 2026) and its measurements remain in git history and [graphics-validation.md](graphics-validation.md).

## Motion

Even frames matter more than many frames. `createFramePacer` in `quality.js` draws on an exact fraction of the screen's refresh (60 fps at 60, 120 and 240 Hz). Judge smoothness by the spread between drawn frames, not by the average.

On phones the whole lower left steers and the ring comes to the thumb; it never asks the thumb to find it. Under boost the camera keeps pace, so speed never shrinks the ship.
