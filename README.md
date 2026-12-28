# NEON WING

Fly a courier ship through painted cities above the clouds, alone or with a friend. Pick a ship, pick a world, break runaway lamps, rescue lost mail and deliver it. Built with **SvelteKit + Three.js + PeerJS**; it runs in the browser on desktop and phone.

| World | |
| --- | --- |
| **Hanging Postlands** | A marble viaduct between floating towns, wisteria and cherry trees over a sea of cloud |
| **Lantern Circuit** | A market street of trams, stalls and paper lanterns on wet cobbles, under an orbital ring |

| Ship | Ability (recharges by itself) |
| --- | --- |
| **Swallowtail**, agile courier | **Swallow Dash**: barrel-roll the way you steer; nothing can touch you mid-roll |
| **Kestrel Express**, mail hauler | **Mail Call**: letters and upgrades nearby fly to you |
| **Manta**, long glider | **Tidal Wave**: shots become wide waves that sweep through groups |

Swipe (or use the arrows) to change ship in the hangar and again on every results screen. All models are built in code; the painted texture sheets are original to this project.

## Live preview

[![Animated Neon Wing landing page preview](docs/screenshots/neon-wing-home.gif)](https://spaceship-multiplayer.vercel.app)

<p align="center"><a href="https://spaceship-multiplayer.vercel.app"><strong>▶ Play Neon Wing live</strong></a></p>

The preview is captured from the deployed home page, including the ships moving through the background. [Open the static screenshot fallback](docs/screenshots/neon-wing-home.png) if your Markdown viewer does not animate GIFs.

## Run locally

Use Node **22.12+** (Node 22 LTS recommended) and npm.

```sh
npm install
npm run dev
```

Open **http://localhost:5173**, pick a ship and world, and press **Fly solo**. Or choose **Create a room** and share the four-character code; the other pilot uses **Join with code**.

For two devices on the same Wi-Fi, open the Network URL printed by Vite on the second device. For routine co-op testing, use two windows side by side: hiding a game tab or changing window focus requests a synchronized pause, so both pilots may need to resume. Chromium, Firefox, and Safari with WebGL2 and WebRTC enabled are the intended targets; only Chromium is automated here.

## Controls and gameplay

The terminal defaults to **City encounters**, an endless solo courier route. Four shuffled encounters recur with quiet stretches: unfolding Static Moths, domino Parcel Trains, repairable Sign Crabs and a three-drawer Night Sorter. Each bag contains all four before repeating. Co-op retains the shared 90-second Lost Night Mail route. The host chooses the route and difficulty. **Endless skyway** keeps the original rocks, upgrades and scaling survival loop.

Static Moths open their broad wings to expose stolen bulbs; line up with the chest when it opens. The Runaway Parcel Train carries a chain of wax seals: release the leading seal to start the domino sequence. The Sign Crab opens a repair socket above the safe low line; climb toward it for an optional repair reward. Weapons remain forward-facing. Collected letters and bulbs fill a small mail rack behind the ship and the address slip shows the shared tally.

During the final approach, follow the chevrons and fly through Nightjar Radio’s generous mailbox bracket. Delivering recovered mail restores the named shop’s sign, opens its aerial and lights its windows; an original postcard marks a successful arrival. Missing the mail or destination offers a retry. Solo hull stays unlimited. Pause and connection recovery hold the route clock; replay begins with an empty rack. Solo deliveries rotate through Nightjar Radio, Comet Coffee and Moss & Moon, each with its own roof emblem and restored windows/sign. Three collectible postcards persist on this device and appear in the pause panel; storage failure never stops play. Deliveries do not end solo flight. The floating cargo rack has been removed, and phone encounter guidance sits above the flight view. Full new district street kits and two-socket cooperative puzzles remain future work. Road towers, poles and gates keep their deterministic positions throughout encounters. Placement checks the curved world view and a short projected approach; blocked encounters wait and retry rather than removing buildings. Continuous forward lasers and frequent amber orbs run alongside courier events, including finite co-op routes. Assisted fire prioritizes a visible open courier target, then a visible orb; otherwise it fires straight. Brutal remains unassisted. Orb kills award score and can drop upgrades; repaired Sign Crabs now release a collectible bulb. Both pilots must reload for protocol `neon-wing-city-v9`.

The music mute switch also silences the original synthesized release, collection and delivery motifs. Reduced motion keeps interaction cues while reducing decorative movement.

| Action | Control |
| --- | --- |
| Change ship | Swipe, arrow buttons or ← → in the hangar and on the results screen |
| Ability | E, or the round ability button |
| Steer | WASD or arrow keys; A/D bank into turns |
| Boost | Hold Shift; release to coast back to cruise |
| Climb | Hold Space; release for a smooth descent |
| Shoot | Automatic; assisted in Scenic/Survival, straight ahead in Brutal |
| Pause / resume | Escape or the pause button |
| Touch movement | Drag pad, or optional calibrated tilt in Control settings |
| Touch boost | Pull beyond the drag pad’s outer ring; release to coast |
| Touch climb | Hold the CLIMB button while steering |
| Upgrade | Fly near cores to attract and collect them |

- In endless survival, cyan cores increase fire rate (eight levels); magenta cores add spread (up to five projectiles). Assisted fire selects exposed targets ahead within 110 forward units and a 30° 3D cone, launching from ahead of the nose. It ignores threats behind, far outside the flight direction, or out of range; Brutal fires straight forward.
- Select Scenic, Survival, or Brutal before launch. The host sets the shared difficulty; each pilot independently chooses cyan, coral, gold, violet, or mint. Brutal has faster spawns, double damage, and no assisted aim: align horizontally and vertically.
- Each pilot cruises at approximately 140 km/h and can pull beyond the drag-pad ring for a substantially faster boost (up to approximately 260 km/h); release the outer drag to coast back to cruise. Desktop pilots hold Shift for the same boost. Altitude ranges from 4 to 32 metres above the street. Hold climb to clear rooftops; release to descend. Enemies, shots, drops, and building collisions all account for altitude.
- The route rises above the city, banks through hairpins and doubles back in world space. Steering and altitude are relative to its banked surface. Curves push the ship outward, especially under boost: countersteer to stay inside the guard fields. Boundary crashes damage hull and reduce boost. Solid towers, striped poles and overhead gates share their rendered geometry with host collision volumes; gates require flying above or below. Collisions push the ship clear and slow it down. Scenic/Survival hits cost one hull point; Brutal hits cost two. The floor retains a hover assist.
- Both ships have five hull points. Hits briefly grant invulnerability.
- One downed pilot can spectate while the other survives; the run ends when both are down. Choose Play Again on the end screen to restart the same solo/co-op session when the wingmate is still connected, or return to the terminal to reconnect.
- Endless survival’s enemy arrival rate increases continuously; speed increases each 25-second sector. Lost Night Mail uses authored encounter phrases and quiet recovery stretches. Spawns and projectile lifetimes are capped to bound resource use.
- Either player can pause. Each pilot clears their own pause flag; both must be clear before the shared run resumes. Backgrounding a tab also pauses it.

## Verify

```sh
npm run check
npm test
npm run build
npm run preview
```

Automated browser tests exercise actual WebGL rendering, solo pause/resume, mobile layout, two real PeerJS peers, pause ownership and disconnect handling:

```sh
npx playwright install chromium
npm run test:e2e
```

The delivery checks include a full route using ordinary flight inputs, a successful postcard/replay, and real two-peer mail state across pause, transport recovery and replay. To capture complete desktop/day and portrait/night delivery flights against a running **Vite development server**, use:

```sh
GRAPHICS_URL=http://127.0.0.1:5185 node scripts/validate-delivery.mjs
```

The capture tool uses native Metal on macOS; `--software` selects the portable software path. It writes `docs/screenshots/mail-*.png` and the ignored `test-results/delivery-visual-report.json`. Its engine access is injected by the test's request interception; production has no debug hook. Run timing captures separately from other browser/GPU tests. See [delivery observations and renderer measurements](docs/graphics-validation.md).

For cloud-synced Documents folders, ensure dependency files are fully downloaded. If the dev watcher reloads unchanged source/generated files mid-test, use a fully local checkout outside that synced folder; see the [validation environment notes](docs/graphics-validation.md).

The test runner starts a **development-only** local PeerJS signaling server on port 9000 and Vite on port 5173. Keep those ports free, or select another Vite port with `E2E_PORT=5174 npm run test:e2e`. This server is never used by the deployed app. Headless tests use software WebGL; browser downloads require internet, but the tests do not rely on PeerJS cloud. Screenshots are written to `test-results/` (git-ignored).

## Deploy to Vercel

```sh
npm install
npm run check
npm test
npm run build
npx vercel login
npx vercel
# After checking the preview deployment:
npx vercel --prod
```

Select the **SvelteKit** framework if prompted. Build command: `npm run build`. Leave the output-directory override unset; `@sveltejs/adapter-vercel` generates `.vercel/output`. The adapter explicitly targets `nodejs22.x`; select Node 22 in Vercel project settings. HTTPS is provided by Vercel. No database or application socket server is required. Set private `METERED_DOMAIN` and `METERED_API_KEY` in Vercel to enable the configured relay in deployments; the git-ignored local `.env` is not uploaded by git. Use the same domain and key as your local `.env`, then redeploy.

Production is connected to the GitHub repository: pushing `main` triggers Vercel automatically. The CLI commands above are available for manual preview or production deployments. Deployment credentials are not stored in this repository.

## How synchronization works

```text
Vercel ── serves Svelte UI + Three.js + PeerJS to both browsers
PeerJS signaling service ── introduces host and guest
Host browser ←──── direct WebRTC data channel ────→ Guest browser
  60 Hz authoritative simulation                    30 Hz movement input
  20 Hz snapshots ────────────────────────────────→ predicted guest movement
```

The four-character uppercase alphanumeric room code **is the host's Peer ID**. Code collisions retry up to eight times. A host accepts one guest with the matching protocol version (`neon-wing-city-v9`, incompatible with earlier builds) and rejects additional connections. Four characters are intended for casual invitations, not private authenticated sessions.

`Simulation` owns movement limits, spawns, auto-fire, collision detection, damage, drops, upgrades, score and run completion. Guests send only normalized movement intent and their pause state. Input is validated for finite coordinates and normalized by the host; stale input expires after 300 ms. Guests never submit health changes, hits, or enemies. The guest predicts its own movement using the same pure movement function and replays recent input frames over incoming authoritative positions. Prediction is capped at 200 ms without snapshots; hull changes immediately correct it. The local pilot remains immediately predicted while the remote pilot uses a short authoritative interpolation buffer to absorb snapshot jitter. The host still owns all combat, collisions and health. There is no host migration. An interrupted transport can be rebuilt for the same original peer within a bounded recovery window; reloading a tab creates a new session and requires a new run.

Pause, launch, replay and final state use PeerJS’s chunked reliable binary channel. Routine input and snapshots use a separate unordered WebRTC channel with no retransmissions when available, so obsolete state can expire in transit. The reliable channel remains the fallback. Sequence numbers reject reordered updates, and run IDs prevent packets from a previous replay affecting a new run. Above 16 KB of buffered channel data, updates coalesce to the latest state. Remote presentation advances on a smoothly adjusted clock with a 100 ms buffer and up to 200 ms of extrapolation; guest reconciliation also compensates for changes in the route clock.

Heartbeat timers continue during pause. A transient ICE disconnect gets 20 seconds to recover, and a closed/failed route begins a bounded 45-second reconnection window. The game holds during rebuilding, retains pause ownership, and accepts only the original peer. Connection failure after the grace window ends the session. These bounds cannot make an offline peer or a firewall that blocks WebRTC reachable.

## Signaling and restrictive networks

Vercel does **not** host a persistent WebSocket server for this game. PeerJS uses an external signaling broker to introduce browsers; game state travels over WebRTC. Public signaling is a third-party availability dependency. Some corporate networks, mobile carriers, and symmetric NATs require a TURN relay.

Copy `.env.example` to `.env` if you want a custom signaling service or TURN relay:

| Variable | Purpose |
| --- | --- |
| `PUBLIC_PEER_HOST` | Optional signaling hostname; blank uses PeerJS cloud |
| `PUBLIC_PEER_PORT` | Custom signaling port, default `443` |
| `PUBLIC_PEER_PATH` | Custom signaling path, default `/` |
| `PUBLIC_PEER_SECURE` | `true` in production; `false` only for local HTTP tests |
| `METERED_DOMAIN` | Server-only Metered domain: `spaceship-multiplayer.metered.live` |
| `METERED_API_KEY` | Server-only credential API key; keep in ignored `.env` locally and private Vercel environment settings |
| `PUBLIC_TURN_URL` | Relay URL, e.g. `turns:relay.example.com:5349` |
| `PUBLIC_TURN_USERNAME` | TURN username |
| `PUBLIC_TURN_CREDENTIAL` | TURN credential |

The supplied Metered account is configured in the local ignored `.env`. `/api/ice` fetches its ICE server list on the server, caches it for one minute and sends only connection credentials to browsers. The API key stays server-side and is not committed. Metered takes priority over coturn. Upstream failures return a clear unavailable response; clients can still try direct ICE. Production relay configuration and relay-only data transfer were verified on September 17; that historical check does not establish compatibility with every VPN or corporate firewall.

All `PUBLIC_*` values are visible to browsers. Use short-lived TURN credentials for a production service; do not embed a long-lived private secret. For coturn REST authentication, configure server-only `TURN_URLS` (comma-separated relay URLs) and `TURN_SECRET` (matching coturn’s `static-auth-secret`). `/api/ice` issues 10-minute HMAC credentials without exposing the shared secret. Set these as private Vercel environment variables. The endpoint does not provision a TURN server. Existing `PUBLIC_TURN_*` credentials remain supported for other providers. Put custom values in Vercel project environment settings and redeploy. Failure to connect is shown in the terminal with a retry path. Losing the host ends the run.

Connection attempts retry up to three times before launch; the third forces relay-only routing when credentials are available. Recovery attempts prefer relay from the second attempt. Both sides time out abandoned handshakes. Guest joining has an overall 85-second deadline after opening signaling; an open data channel must synchronize launch within ten seconds. Configure UDP, TCP and TLS relay URLs from your provider, including a TLS route on port 443 where supported. The server preserves configured TCP/TLS URLs without inventing relay hosts. See [Metered’s transport documentation](https://www.metered.ca/docs/turn-server-service/overview/). Actual corporate VPN/firewall compatibility requires testing on that network.

On September 17, the production `/api/ice` returned an empty server list while the local Metered credentials successfully returned five ICE servers, including TURN. This was resolved by configuring the existing private `METERED_DOMAIN` and `METERED_API_KEY` in Vercel's Production environment and redeploying. Live `/api/ice` now returns `provider: "metered"` and five servers. Chromium verification confirmed an echoed payload through two relay candidates; a live two-player test forced relay-only connections and verified launch, guest state reception, and guest-initiated pause reaching the host. Separate physical devices/carrier networks remain untested. For future deployments, configure these private variables and verify TURN data transfer; never publish the API key.

For phone tilt, choose **Tilt device** in Control settings, hold the phone comfortably, then tap **ENABLE TILT** and allow motion access. Permission is requested directly from the tap for Safari; choosing the dropdown alone does not request permission. Tilt requires HTTPS and device sensor support. If access was denied, allow Motion and Orientation access in browser settings and reload before retrying. Drag steering remains available when sensors are unavailable. Screen rotation recalibrates the neutral position; **CALIBRATE TILT** resets it manually. Sensitivity is adjustable from the terminal or pause menu. Long presses on the game screen and controls suppress text highlighting and browser callouts; room-code editing and copying remain available. See [WebKit’s motion permission gesture requirement](https://bugs.webkit.org/show_bug.cgi?id=195731) and [Apple’s Safari CSS reference](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariCSSRef/Articles/StandardCSSProperties.html).

## Repository map

```text
src/
  app.html                     HTML document shell
  app.css                      Illustrated terminal and compact responsive HUD
  routes/
    +layout.svelte             Global styles
    +page.svelte               Menu, join, lobby, HUD, touch and synced pause UI
  lib/
    net/PeerSession.js         PeerJS lifecycle, room IDs and protocol
    game/
      settings.js              Validated difficulty and ship colors
      TiltInput.js             Permission-aware mobile tilt and calibration
      course.js                Shared deterministic route and tower geometry
      simulation.js            Pure host-authoritative fixed-step game rules
      ships.js                 Ship handling and abilities, as plain data
      delivery.js              Encounters, mail and delivery landmarks
      worlds/                  One module per world, plus the shared kit
      ships/                   One animated model per ship
      procedural.js            Lamps, gems and impact sparks
      projectiles.js           Instanced bolts and waves
      quality.js               Desktop/phone tiers and resolution governor
      scene.js                 Renderer, chase and hangar cameras, obstacle pool
      atmosphere.js            Device-local clock sky, sun and moon
      Engine.js                Game loop, input, snapshots and interpolation
    ui/Hangar.svelte           Ship and world picker
tests/
  simulation.test.js           Deterministic game-rule tests
  browser/game.spec.js         Chromium and two-peer integration tests
scripts/test-signaling.js      Test-only local signaling broker
playwright.config.js          Browser runner and isolated test services
svelte.config.js              Vercel adapter, explicit Node 22 runtime
agents.md                     Objective, progress and next-session handoff
```

Worlds and ships follow [one contract](docs/world-contract.md): each world supplies scenery, sky colours and six obstacle models, and swaps in without a reload. Shaders are compiled and props pooled before **Fly solo** appears, so nothing is built mid-flight. Phones use a lighter tier with no post-processing; add `?quality=phone` or `?quality=high` to force one. See [the visual direction](docs/art-direction.md).

Measure a full lap against a production build:

```sh
npm run build && npm run preview
node scripts/benchmark-flight.mjs --url http://127.0.0.1:4173 --world lantern --profile phone
```

The phone profile slows the CPU four times. It cannot imitate a phone's GPU, so check on a real device too.

References: [PeerJS connection API](https://peerjs.com/client/api/peer), [SvelteKit on Vercel](https://vercel.com/docs/frameworks/full-stack/sveltekit).

## Music credits

**“in search of something more” — Elektrobear, _80 Songs Pack_.** Used from the purchased royalty-free music pack supplied by the project owner.

The track loops during flight at a restrained default volume. Use the music button in the terminal header or pause card to mute/unmute; the preference is saved on the device. Music pauses with either pilot’s pause, on game over, and when the page is hidden. Returning to the terminal resets playback. The original Ogg and an AAC compatibility copy are served locally; playback starts after a user gesture.

## September 22–23 city and stability update

The route now runs through original old-town, market, terrace, highline, canal and garden details: windows, shop signs, awnings, balconies, vending machines, air conditioning, rooftop tanks, cables and greenery. Lower curbs expose the streets while banked turns and crests retain the ride. Solid route obstacles leave readable gaps; decorative large structures stay outside the flight lane. Static districts merge into one vertex-colored mesh plus outlines per block to limit draw calls.

Scenic repairs one hull point after 14 damage-free seconds; Survival after 24. Brutal has no automatic repair. Neither repair revives a downed pilot.

Road towers, poles and gates keep their deterministic positions throughout encounters. Placement checks the curved world view and a short projected approach; blocked encounters wait and retry rather than removing buildings. Continuous forward lasers and frequent amber orbs run alongside courier events, including finite co-op routes. Assisted fire prioritizes a visible open courier target, then a visible orb; otherwise it fires straight. Brutal remains unassisted. Orb kills award score and can drop upgrades; repaired Sign Crabs now release a collectible bulb. Both pilots must reload for protocol `neon-wing-city-v9`. Historical validation sections above refer to earlier versions; see the latest entry in `agents.md` for this update’s verification and limitations.

### Dense city and endless solo — September 23, 2026

Solo practice has unlimited hull in every difficulty (♥ ∞); collisions still deflect and slow the ship. Co-op retains five hearts and normal damage. The city now surrounds banked turns and high flight with a 31×31 pool of pastel buildings, varied heights, roof caps and facade bands in three instanced draw calls. Background buildings leave clearance around the flight route. Nearby districts have a broader plaster palette and detailed end facades; placement updates at block boundaries instead of every frame.

Road towers carry original canvas-generated space travel posters on both approach faces, cycling through 24 sayings: short Cowboy Bebop, Star Trek and Star Wars references alongside original flight/travel lines. No external image assets are used.

Focused validation: three collision/unlimited-hull tests, Svelte check, production build, and a Chromium render smoke check covering poster approaches and high banked flight. Physical-device performance has not been benchmarked.

## Safari boost and phone controls — October 2, 2026

Replaced full road/skyline rebuilds with incremental rolling updates and reused per-frame transform objects to reduce allocation. Added an explicit tap for Safari tilt permission, canceled stale permission requests, normalized calibration angle seams, and made sensor smoothing independent of event frequency. Suppressed long-press selection and callouts across the game UI while retaining room-code editing/copying.

No tests, checks, builds or browser runs performed, preserving the earlier no-testing constraint. Physical Safari/iOS performance and tilt operation remain unverified.
