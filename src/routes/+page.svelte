<script>
  import { onMount, tick } from 'svelte';
  import { SHIP_COLORS, DIFFICULTIES, WORLDS, flightSettings } from '$lib/game/settings.js';
  import { SHIPS } from '$lib/game/ships.js';
  import Hangar from '$lib/ui/Hangar.svelte';
  import { base } from '$app/paths';
  import Choice from '$lib/ui/Choice.svelte';
  import Mark from '$lib/ui/Mark.svelte';
  import { LIGHTING_PRESET_OPTIONS, LIGHTING_PRESET_STORAGE_KEY, normalizeLightingPreset } from '$lib/game/atmosphere.js';
  import { FLIGHT_SPEED } from '$lib/game/course.js';
  import { TiltInput } from '$lib/game/TiltInput.js';
  import { readThumb } from '$lib/game/touchSteer.js';
  import { MusicController } from '$lib/audio/MusicController.js';
  import { DeliveryAudio } from '$lib/audio/DeliveryAudio.js';
  let canvas, engine, network, Engine, PeerSession;
  let screen = 'menu', code = '', room = '', status = '', error = '', busy = false, ready = false, graphicsLost = false, solo = false, host = true;
  const skies = LIGHTING_PRESET_OPTIONS.map(({ value, label }) => ({ value, label: value === 'golden' ? 'Sunset' : label }));
  let routeMode='delivery', difficulty='normal', shipColor='cyan', ship='swallowtail', world='postlands', warming=false, launching=false, optionsOpen=false, controlMode='drag', sensitivity=1, tilt, controlMessage='', boostHeld=false, liftHeld=false, stick={x:0,z:0}, thumb=null;
  let flags = [false, false], hud = null, copied = false, telemetry = { fps: 0, packetLoss: null }, replayPending = false;
  let damageNotice = '', damageFlash = false, damageNoticeTimer;
  let steeringBoost = false, steeringPointer = null;
  let deliveryAudio, lastDelivery = null;
  let postcardBook = [];
  try { if (typeof window !== 'undefined') postcardBook = JSON.parse(localStorage.getItem('afterlight-postcards') || '[]'); if (!Array.isArray(postcardBook)) postcardBook = []; } catch { postcardBook = []; }
  let paints = {}; // each ship keeps the last colour chosen for it
  try { const saved = JSON.parse((typeof localStorage !== 'undefined' && localStorage.getItem('neon-wing.hangar')) || 'null'); if (saved) { const safe = flightSettings({ world: saved.world, ships: [saved.ship], colors: [saved.color] }); world = safe.world; ship = safe.ships[0]; shipColor = safe.colors[0]; if (saved.paints && typeof saved.paints === 'object') paints = saved.paints; } } catch { /* a private window simply starts with the defaults */ }
  let music, musicMuted = false, musicBlocked = false;
  let recovering = false, tiltEnabled = false, tiltBusy = false, tiltAttempt = 0;
  let lightingPreset = 'auto';
  $: paused = recovering || flags.some(Boolean);
  $: me = host ? 0 : 1;
  $: playing = screen === 'game';
  $: delivery = hud?.delivery;
  $: pilot = hud?.players?.[me];
  $: flown = SHIPS[pilot?.ship] ?? SHIPS[ship];
  $: charge = pilot?.charge ?? 1;
  $: place = WORLDS[hud?.settings?.world ?? world];
  const fleet = () => ({ mode: routeMode, difficulty, world, ships: [ship, 'kestrel'], colors: [shipColor, 'coral'] });
  $: deliveryHint = delivery?.endless ? delivery.destination && !delivery.restored && delivery.destination.failedAt === null && delivery.rack.some(rack => rack.letters > 0) && (hud?.players?.[me]?.z ?? 0) - delivery.destination.z < 160 ? 'Fly through the post hoop to deliver your mail' : delivery.event : !delivery ? '' : delivery.restored ? 'Nightjar is on the air again.' : 'Hit glowing targets, collect mail, fly through the post hoop';
  const time = seconds => `${String(Math.floor((seconds || 0) / 60)).padStart(2, '0')}:${String(Math.floor((seconds || 0) % 60)).padStart(2, '0')}`;

  onMount(() => {
    let disposed = false;
    lightingPreset = readLightingPreset();
    const preventGameSelection = e => {
      const target=e.target;
      if(target?.closest?.('input, textarea, [contenteditable], .room-code'))return;
      if(target?.closest?.('.game-canvas, .shell'))e.preventDefault();
    };
    document.addEventListener('contextmenu',preventGameSelection);
    document.addEventListener('selectstart',preventGameSelection);
    music = new MusicController(); deliveryAudio = new DeliveryAudio();
    musicMuted = music.muted;
    Promise.all([import('$lib/game/Engine.js'), import('$lib/net/PeerSession.js')]).then(([game, net]) => {
      if (disposed) return; Engine = game.Engine; PeerSession = net.PeerSession; initEngine();
    }).catch(e => { error = `Unable to initialize graphics: ${e.message}`; });
    tilt=new TiltInput((value,message)=>{if(message){controlMessage=message;tiltEnabled=false;releaseFlightControls();controlMode='drag';}if(value&&playing&&!paused&&controlMode==='tilt'&&engine)engine.touch={x:value.x*sensitivity,z:value.z*sensitivity};});
    return () => { disposed = true; tiltAttempt++; document.removeEventListener('contextmenu',preventGameSelection); document.removeEventListener('selectstart',preventGameSelection); clearTimeout(damageNoticeTimer); tilt?.disable(); music?.destroy(); deliveryAudio?.destroy(); engine?.destroy(); network?.destroy(); };

  });
  function tryPlayMusic() {
    if (!music || musicMuted || recovering || document.hidden) return;
    deliveryAudio?.unlock();
    void music.play().then(ok => { musicBlocked = !ok && music.blocked; });
  }
  function unlockMusic() {
    if (!musicMuted) deliveryAudio?.unlock();
    if (!music || musicMuted) return;
    void music.unlock().then(ok => { musicBlocked = !ok && music.blocked; });
  }
  function toggleMusic() {
    if (!music) return;
    musicMuted = music.toggleMuted();
    if (musicMuted) deliveryAudio?.stop(); else deliveryAudio?.unlock();
    musicBlocked = false;
    if (!musicMuted && playing && !paused && !hud?.over && !error) tryPlayMusic();
  }
  function clearDamageFeedback() {
    clearTimeout(damageNoticeTimer);
    damageNotice = '';
    damageFlash = false;
  }
  function updateHud(next) {
    const previousHp = hud?.players?.[me]?.hp;
    const currentHp = next?.players?.[me]?.hp;
    const mail = next?.delivery;
    if (mail?.postcards?.some(card => !postcardBook.includes(card))) {
      postcardBook = [...new Set([...postcardBook, ...mail.postcards])];
      try { localStorage.setItem('afterlight-postcards', JSON.stringify(postcardBook)); } catch {}
    }
    if (mail && lastDelivery && !musicMuted && !paused && !error && !document.hidden) {
      if (mail.restored && !lastDelivery.restored) deliveryAudio?.play('delivery');
      else if (mail.recovered + mail.bulbs > lastDelivery.recovered + lastDelivery.bulbs) deliveryAudio?.play('collect', mail.recovered);
      else if (mail.targets?.some(target => target.completedAt != null && !lastDelivery.completedIds.has(target.id))) deliveryAudio?.play('release', mail.recovered);
    }
    lastDelivery = mail ? { recovered: mail.recovered, bulbs: mail.bulbs, restored: mail.restored, completedIds: new Set(mail.targets?.filter(target => target.completedAt != null).map(target => target.id)) } : null;
    hud = next;
    if (Number.isFinite(previousHp) && Number.isFinite(currentHp) && currentHp < previousHp && !next?.over && !paused && !error) {
      damageNotice = `Hull hit, ${currentHp}/5 left`;
      damageFlash = true;
      clearTimeout(damageNoticeTimer);
      damageNoticeTimer = setTimeout(() => { damageNotice = ''; damageFlash = false; }, 1800);
    }
    if (next?.over) { clearDamageFeedback(); releaseFlightControls(); music?.pause(); deliveryAudio?.stop(); }
  }
  function initEngine() {
    try { engine = new Engine(canvas, { onHud: updateHud, onStats: stats => { telemetry = stats; }, onPause: togglePause, onError: fail, onGraphics: graphicsChanged, lightingPreset, settings: fleet(), paints }); veil = true; hold(); void unveil(); deliveryAudio?.prepare(); ready = true; frameShip(); }
    catch (e) { ready = false; error = `WebGL could not start. Enable hardware acceleration and reload. ${e.message}`; }
  }
  // Launch waits for shaders and textures, so the first seconds stay smooth.
  function hold() { const waiting = engine.ready; warming = true; void waiting.then(() => { if (engine?.ready === waiting) warming = false; }); }
  // Building a city blocks the main thread briefly. The veil fades on the
  // compositor, so the swap reads as a cut between places, never as a freeze.
  let veil = true, swap = 0;
  async function enterWorld(direction) {
    const turn = ++swap; veil = true;
    await new Promise(resolve => setTimeout(resolve, 170));
    if (turn !== swap) return;
    if (!playing && engine) { engine.preview(fleet(), direction); hold(); await readyToFly(); }
    if (turn === swap) veil = false;
  }
  function changeHangar(next) {
    const travels = next.world !== world;
    if (next.ship !== ship) next.color = Object.hasOwn(SHIP_COLORS, paints[next.ship]) ? paints[next.ship] : SHIPS[next.ship].accent;
    else if (next.color !== shipColor) paints = { ...paints, [next.ship]: next.color };
    ({ ship, world, color: shipColor } = next);
    try { localStorage.setItem('neon-wing.hangar', JSON.stringify({ ship, world, color: shipColor, paints })); } catch { /* storage is optional */ }
    if (playing && solo && !hud?.over) engine?.swapShip(fleet());
    else if (travels && !playing) void enterWorld(next.direction || 1);
    else if (!playing && engine) engine.preview(fleet(), next.direction || 1);
  }
  // Tell the renderer which part of the screen the panels leave free.
  function frameShip() {
    const box = !playing && document.querySelector('.hangar-stage')?.getBoundingClientRect(); if (!box?.width || !engine) return;
    engine.hangar.stage = { x: (box.x + box.width / 2) / innerWidth, y: (box.y + box.height / 2 + scrollY) / innerHeight, w: box.width / innerWidth, h: box.height / innerHeight };
  }
  // The first frames of a new world draw behind the veil, then it lifts.
  async function unveil() {
    const turn = ++swap; await readyToFly();
    for (let i = 0; i < 3; i++) await new Promise(resolve => requestAnimationFrame(resolve));
    if (turn === swap) veil = false;
  }
  async function readyToFly() { const now = engine; await Promise.race([now.ready, new Promise(resolve => setTimeout(resolve, 7000))]); return now === engine && !!now; }
  function readLightingPreset() {
    try {
      const storage = globalThis.localStorage;
      return normalizeLightingPreset(storage?.getItem(LIGHTING_PRESET_STORAGE_KEY));
    } catch { return 'auto'; }
  }
  function setLightingPreset(value) {
    const next = normalizeLightingPreset(value);
    lightingPreset = next;
    try { globalThis.localStorage?.setItem(LIGHTING_PRESET_STORAGE_KEY, next); } catch { /* private browsing/storage denial is harmless */ }
    engine?.setLightingPreset?.(next);
  }
  // The run survives a dropped graphics context: it waits in the pause panel.
  function graphicsChanged(ok) { if (!ok && playing) togglePause(true); graphicsLost = !ok; if (!playing) ready = ok; }
  function fail(message) { error = message; busy = false; status = ''; replayPending = false; clearDamageFeedback(); music?.pause(); deliveryAudio?.stop(); if (playing) { flags = [true, true]; engine?.setPaused(true); releaseFlightControls(); } }
  function start(settings = fleet()) {
    busy = false; screen = 'game'; hud = null; lastDelivery = null; flags = [false, false]; replayPending = false; telemetry = { fps: 0, packetLoss: null }; clearDamageFeedback();
    if (settings.mode) routeMode = settings.mode;
    if (settings.difficulty) difficulty = settings.difficulty;
    if (settings.colors?.[host ? 0 : 1]) shipColor = settings.colors[host ? 0 : 1];
    if (settings.ships?.[host ? 0 : 1]) ship = settings.ships[host ? 0 : 1];
    if (settings.world) world = settings.world;
    releaseFlightControls();
    const travels = settings.world && settings.world !== engine.world.worldId; if (travels) veil = true;
    engine.start({ host, solo, network, settings }); if (travels) { hold(); void unveil(); } tryPlayMusic(); tilt?.calibrate(); if (document.hidden) togglePause(true);
  }
  async function connect(create) {
    if (busy || !ready) return;
    error = ''; busy = true; host = create; solo = false; status = create ? 'Opening a frequency…' : 'Finding your wingmate…';
    unlockMusic();
    network?.destroy();
    const session = new PeerSession({
      room: value => { room = value; screen = 'lobby'; busy = false; status = 'Waiting for a wingmate'; },
      connected: () => { status = 'Wingmate connected. Launching…'; if (!create) session.ready(); },
      start,
      input: input => engine.receiveInput(input), snapshot: state => engine.receiveSnapshot(state),
      telemetry: stats => { telemetry = { ...telemetry, packetLoss: stats.packetLoss, rtt: stats.rtt }; },
      replay: settings => start(settings),
      replayRequest: guestShip => { if (hud?.over && host) replayHost(guestShip); },
      pause: value => {
        flags = value;
        const stopped = recovering || flags.some(Boolean) || Boolean(hud?.over) || Boolean(error);
        if (stopped) { clearDamageFeedback(); releaseFlightControls(); music?.pause(); deliveryAudio?.stop(); }
        else if (playing) tryPlayMusic();
        engine.setPaused(stopped);
      },
      recovery: value => {
        recovering = value;
        const stopped = value || flags.some(Boolean) || Boolean(hud?.over) || Boolean(error);
        engine.setPaused(stopped); if (!value && host) engine.resendResult();
        if (stopped) { releaseFlightControls(); music?.pause(); deliveryAudio?.stop(); }
        else tryPlayMusic();
      },
      error: fail, status: value => status=value
    }, fleet());
    network = session;
    try { if (create) await session.create(); else { room = code.toUpperCase(); await session.join(room); } }
    catch (e) { if (network === session) { fail(e.message); session.destroy(); } }
  }
  async function practice() {
    if (!ready || busy || launching || screen !== 'menu') return;
    launching = true; error = ''; unlockMusic();
    const go = await readyToFly(); launching = false;
    if (!go || screen !== 'menu') return;
    network?.destroy(); network = null; solo = true; host = true; room = 'SOLO'; start();
  }
  function togglePause(force = false) {
    if (!playing || hud?.over || error || recovering) return;
    const next = force === true ? true : !flags[me];
    flags = flags.map((v, i) => i === me ? next : v);
    // Freeze immediately on the requesting peer; host acknowledgement reconciles it.
    engine.setPaused(flags.some(Boolean)); if (flags.some(Boolean)) { clearDamageFeedback(); music?.pause(); deliveryAudio?.stop(); } else tryPlayMusic(); releaseFlightControls();
    if (!solo) network.setPaused(next);
  }
  function menu() {
    const broken = Boolean(error) || !engine;
    recovering = false; launching = false;
    network?.destroy(); network = null; music?.stop(); deliveryAudio?.stop(); musicBlocked = false; releaseFlightControls();
    screen = 'menu'; flags = [false, false]; hud = null; error = ''; busy = false; status = ''; replayPending = false; telemetry = { fps: 0, packetLoss: null }; clearDamageFeedback();
    // Keep the painted world alive; only a failed renderer is rebuilt.
    if (broken) { engine?.destroy(); engine = null; initEngine(); } else { veil = true; engine.attract(fleet()); hold(); void unveil(); }
    void tick().then(frameShip);
  }
  async function copy() { try { await navigator.clipboard.writeText(room); copied = true; setTimeout(() => copied = false, 1500); } catch { status = 'Select and copy the room code below.'; } }
  function changeControls(value) {
    tiltAttempt++; releaseFlightControls(); tilt?.disable(); tiltEnabled=false; tiltBusy=false; controlMode=value;
    controlMessage=value==='tilt' ? 'Hold the phone comfortably, then tap Enable tilt and allow motion access.' : '';
  }
  async function enableTilt() {
    if(tiltBusy || !tilt)return;
    const attempt=++tiltAttempt;
    tiltBusy=true; controlMessage='Waiting for motion permission…';
    try {
      const enabled=await tilt.enable();
      if(attempt===tiltAttempt && enabled && controlMode==='tilt') { tiltEnabled=true; controlMessage='Tilt to steer; hold CLIMB to rise. CALIBRATE sets your current hold as neutral.'; }
    } catch(e) {
      if(attempt===tiltAttempt && controlMode==='tilt') { tiltEnabled=false; controlMessage=e.message; }
    } finally { if(attempt===tiltAttempt)tiltBusy=false; }
  }
  function releaseFlightControls(){steeringPointer=null;thumb=null;boostHeld=false;liftHeld=false;steeringBoost=false;stick={x:0,z:0};if(engine){engine.touch={x:0,z:0};engine.actions={boost:false,lift:false};}}
  function holdAction(e,action){if(paused)return;e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);engine.actions[action]=true;if(action==='lift')liftHeld=true;}
  function releaseAction(action){if(engine)engine.actions[action]=false;if(action==='lift')liftHeld=false;}
  function releaseSteering(e){if(e&&e.pointerId!==steeringPointer)return;steeringPointer=null;stick={x:0,z:0};thumb=null;steeringBoost=false;boostHeld=false;if(engine&&controlMode==='drag'){engine.touch={x:0,z:0};engine.actions.boost=false;}}
  // The pad glides to the thumb: wherever it lands in the zone is neutral.
  function touchStart(e) {
    if (paused || controlMode === 'tilt' || steeringPointer !== null) return;
    e.preventDefault(); steeringPointer = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId);
    const zone = e.currentTarget.getBoundingClientRect(), x = e.clientX - zone.left, y = e.clientY - zone.top;
    thumb = { x, y, room: { left: e.clientX - 12, down: innerHeight - e.clientY - 12 } };
    touchMove(e);
  }
  function touchMove(e) {
    if (paused || !thumb || steeringPointer !== e.pointerId) return;
    e.preventDefault();
    const zone = e.currentTarget.getBoundingClientRect();
    const read = readThumb(e.clientX - zone.left - thumb.x, e.clientY - zone.top - thumb.y, { room: thumb.room, boosting: steeringBoost });
    if (read.boost && !steeringBoost) navigator.vibrate?.(9);
    steeringBoost = boostHeld = read.boost; stick = { x: read.knob.x, z: read.knob.y };
    engine.touch = { x: read.x * sensitivity, z: read.z * sensitivity }; engine.actions.boost = boostHeld;
  }
  function replayHost(guestShip) {
    const last = hud?.settings ?? fleet();
    const settings = flightSettings({ ...last, world, ships: [ship, guestShip ?? last.ships?.[1]], colors: [shipColor, last.colors?.[1]] });
    if (solo) { void relaunch(settings); return; }
    if (!network?.connection?.open) { error = 'Your wingmate is unavailable. Return to the hangar to reconnect.'; return; }
    network.replay(settings);
  }
  // Solo replays fade out before another world is built, so the cut is clean.
  async function relaunch(settings) {
    if (settings.world !== engine.world.worldId) { veil = true; await new Promise(resolve => setTimeout(resolve, 190)); if (!playing || !hud?.over) return; }
    start(settings);
  }
  function playAgain() {
    if (replayPending) return;
    if (solo || host) { replayHost(); return; }
    if (!network?.connection?.open) { error = 'Your wingmate is unavailable. Return to the hangar to reconnect.'; return; }
    replayPending = true; status = 'Waiting for the host to relaunch…'; network.requestReplay(ship);
  }
  function focusModal(node) {
    node.focus();
    const trap = e => {
      if (e.key !== 'Tab') return;
      const buttons = [...node.querySelectorAll('button:not(:disabled), select:not(:disabled), input:not(:disabled), summary')];
      const first = buttons[0], last = buttons.at(-1);
      if (e.shiftKey && (document.activeElement === first || document.activeElement === node)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || document.activeElement === node)) { e.preventDefault(); first?.focus(); }
    };
    node.addEventListener('keydown', trap);
    return { destroy() { node.removeEventListener('keydown', trap); } };
  }
</script>

<svelte:window onresize={frameShip} onpointerdown={e => { if (optionsOpen && !e.target?.closest?.('.options')) optionsOpen = false; }} onkeydown={e => {
  if (optionsOpen && e.code === 'Escape') { optionsOpen = false; document.querySelector('.options summary')?.focus(); return; }
  if (screen !== 'menu' || optionsOpen || e.repeat || e.target?.closest?.('input, textarea, select, button, a, summary, [contenteditable], .hangar-stage')) return;
  if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); void practice(); }
  else if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') { e.preventDefault(); document.querySelector(e.code === 'ArrowRight' ? '.hangar-arrow.next' : '.hangar-arrow.previous')?.click(); }
  else if (e.code === 'ArrowUp' || e.code === 'ArrowDown') { e.preventDefault(); changeHangar({ ship, color: shipColor, world: world === 'lantern' ? 'postlands' : 'lantern', direction: 1 }); }
  else if (e.code === 'KeyE') engine?.previewAbility();
}} />

<svelte:head><link rel="icon" href="favicon.svg" type="image/svg+xml" /><title>Neon Wing</title><meta name="description" content="Fly a courier ship through painted cities above the clouds. Pick a ship, pick a world, and bring the night mail home, alone or with a friend." /><meta name="theme-color" content="#1d1b45" /></svelte:head>

<div class="game-canvas" class:veiled={veil} bind:this={canvas}></div>
<div class:in-game={playing} class="shell">
  {#if !playing}
    <header>
      <a href="{base}/" class="brand" aria-label="Neon Wing home"><Mark />Neon Wing</a>
      <div class="corner">
      <button class="icon music-toggle" class:muted={musicMuted} type="button" aria-pressed={musicMuted} aria-label={musicMuted ? 'Unmute music' : 'Mute music'} onclick={toggleMusic}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" />{#if musicMuted}<path d="M17 10l4 4M21 10l-4 4" />{:else}<path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11" />{/if}</svg></button>
      {#if screen === 'menu'}
          <details class="options" bind:open={optionsOpen}><summary aria-label="Route, difficulty and controls"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg></summary>
            <div class="options-body">
              <Choice id="route-mode" label="Route" value={routeMode} disabled={busy} onchange={v => routeMode = v} options={[{ value: 'delivery', label: 'Courier' }, { value: 'survival', label: 'Endless' }]} note={routeMode === 'delivery' ? 'Recover lost mail and fly it through the post hoop.' : 'Dodge, shoot and upgrade for as long as you last.'} />
              <Choice id="difficulty" label="Difficulty" value={difficulty} disabled={busy} onchange={v => difficulty = v} options={Object.entries(DIFFICULTIES).map(([value, { label }]) => ({ value, label }))} note={difficulty==='brutal' ? 'No aim assist and double damage.' : difficulty==='easy' ? 'Gentler threats with aim assist.' : 'Faster threats with aim assist.'} />
              <Choice id="lighting-preset" label="Time of day" value={lightingPreset} onchange={setLightingPreset} options={skies} />
              <fieldset class="choice"><legend>Trail colour</legend>
                <div class="hangar-colors">{#each Object.entries(SHIP_COLORS) as [id, hex]}<button type="button" aria-label={id} aria-pressed={id === shipColor} style:--swatch={hex} onclick={() => changeHangar({ ship, world, color: id })}></button>{/each}</div>
              </fieldset>
              <div class="touch-only">
                <Choice id="steering" label="Steering" value={controlMode} onchange={changeControls} options={[{ value: 'drag', label: 'Drag pad' }, { value: 'tilt', label: 'Tilt phone' }]} />
                {#if controlMode==='tilt'}<button type="button" class="secondary" disabled={tiltBusy} onclick={tiltEnabled ? ()=>tilt.calibrate() : enableTilt}>{tiltBusy ? 'Allow motion access…' : tiltEnabled ? 'Calibrate tilt' : 'Enable tilt'}</button>{/if}
                <label for="sensitivity">Sensitivity</label><input id="sensitivity" type="range" min="0.5" max="1.8" step="0.1" bind:value={sensitivity} style:--fill={(sensitivity - .5) / 1.3} />
              </div>
              {#if controlMessage}<p class="setup-note" role="status">{controlMessage}</p>{/if}
            </div>
          </details>
      {/if}
      </div>
    </header>
    <main class="menu" class:busy={!ready || launching || veil}>
      <h1 class="visually-hidden">Neon Wing hangar</h1>
      <Hangar {ship} {world} color={shipColor} worldLocked={screen === 'join'} disabled={busy || screen === 'lobby' || launching} onchange={changeHangar} onability={() => engine?.previewAbility()} />
      <section class="launch" aria-label="Launch">
        {#if screen === 'lobby'}
          <h2>Send this code to your wingmate</h2>
          <button class="room-code" onclick={copy} title="Copy room code">{room}</button>
          <p class="waiting" role="status">{copied ? 'Code copied' : status}</p>
          <button class="secondary" onclick={menu}>Cancel</button>
        {:else if screen === 'join'}
          <h2>Join a friend</h2>
          <form onsubmit={e => { e.preventDefault(); connect(false); }}>
            <label for="room">Room passcode</label>
            <div class="join-row"><input id="room" maxlength="4" placeholder="A7K9" autocomplete="off" autocapitalize="characters" spellcheck="false" bind:value={code} oninput={() => code = code.toUpperCase().replace(/[^A-Z0-9]/g, '')} disabled={busy} />
            <button class="primary" disabled={busy || code.length !== 4 || !ready}>{busy ? 'Connecting…' : 'Connect and fly'}</button></div>
          </form>
          <p class="waiting">Your host picks the world and route.</p>
          <button class="secondary" onclick={menu}>Back</button>
        {:else}
          <button class="practice primary" onclick={practice} disabled={!ready || busy || launching}><Mark /><span>Fly solo</span></button>
          <button class="quiet create" onclick={() => connect(true)} disabled={busy || !ready}>{busy ? 'Opening room…' : 'Create a room'}</button><button class="quiet join" onclick={() => { screen = 'join'; error = ''; }} disabled={busy || !ready}>Join with code</button>
        {/if}
        {#if busy && !error}<p class="waiting" role="status">{status}</p>{/if}
        {#if error}<p class="error" role="alert">{error}</p>{/if}
      </section>
    </main>
  {:else}
    <section class="flight-dashboard" class:behind={paused || hud?.over || error} aria-label="Flight status">
      <div class="hud">
        <div class="pilot-card" class:damage-flash={damageFlash}>
          <div class="health" role="img" aria-label={solo ? 'Unlimited hull' : `Hull integrity: ${pilot?.hp ?? 5} of 5`}>{#if solo}<span class="unlimited" aria-hidden="true">♥ ∞</span>{:else}{#each Array(5) as _, i}<span class:empty={i >= (pilot?.hp ?? 5)} aria-hidden="true">♥</span>{/each}{/if}</div>
          {#if !paused && !hud?.over && !error}<div class="telemetry-strip" aria-label="Flight telemetry"><span>FPS <b>{telemetry.fps || '—'}</b></span>{#if !solo}<span>Loss <b>{telemetry.packetLoss == null ? '—' : `${Math.round(telemetry.packetLoss * 100)}%`}</b></span>{/if}</div>{/if}
          {#if damageNotice && !paused && !hud?.over && !error}<div class="damage-feedback" role="status" aria-live="polite" aria-atomic="true">{damageNotice}</div>{/if}
        </div>
        <div class="run-stats"><strong>{time(hud?.time)}</strong><small>{(hud?.score ?? 0).toLocaleString('en')}</small></div>
        <button class="pause-button" aria-label="Pause flight" onclick={() => togglePause()} disabled={!!hud?.over || !!error}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg></button>
      </div>
      {#if !solo}<div class="wingmate-status">Wingmate <span class:down={hud?.players[1-me]?.hp === 0}>{hud?.players[1-me]?.hp === 0 ? 'down, keep flying' : `${hud?.players[1-me]?.hp ?? 5}/5`}</span></div>{/if}
      {#if delivery}<aside class="delivery-status" aria-label="City encounter"><div class="mail-count"><span class="delivery-address">{place.districts[delivery.district ?? 0]}</span><strong>✉ {delivery.recovered ?? 0}</strong><strong>◇ {delivery.bulbs ?? 0}</strong></div><p aria-live="polite">{deliveryHint}</p></aside>{/if}
      {#if (hud?.time ?? 0) < 8 && !paused}<p class="keys"><kbd>W A S D</kbd> steer <kbd>Shift</kbd> boost <kbd>Space</kbd> climb <kbd>E</kbd> {flown.ability}</p>{/if}
      <div class="flight-instruments"><span><b data-testid="speed">{Math.round((FLIGHT_SPEED+(pilot?.boost ?? 0))*3.6)}</b> km/h</span><span><b data-testid="altitude">{Math.round((pilot?.y ?? 0)+4)}</b> m</span></div>
    </section>
    {#if !paused && !hud?.over && !error}{#if controlMode==='drag'}<div class="touch-controls" class:steering={thumb} role="group" aria-label="Steering area" onpointerdown={touchStart} onpointermove={touchMove} onpointerup={releaseSteering} onpointercancel={releaseSteering} onlostpointercapture={releaseSteering}>
      <button aria-label="Drag to steer" class="touch-pad" class:boost-active={steeringBoost} class:held={thumb} style:left={thumb ? `${thumb.x}px` : null} style:top={thumb ? `${thumb.y}px` : null}><span class="touch-stick" style:transform={`translate(${stick.x*37}px,${stick.z*37}px)`}></span><span class="touch-boost-badge" aria-live="polite">{steeringBoost ? 'BOOST' : ''}</span></button>
      {#if (hud?.time ?? 0) < 7 && !thumb}<span class="touch-label">Drag anywhere here to steer. Push past the ring to boost.</span>{/if}
    </div>{:else}<div class="touch-controls tilt"><button class="calibrate" disabled={tiltBusy} onclick={tiltEnabled ? ()=>tilt.calibrate() : enableTilt}>{tiltEnabled ? 'Calibrate tilt' : 'Enable tilt'}</button></div>{/if}<div class="flight-actions">
      <button class="ability-button" class:ready={charge >= 1} class:active={(pilot?.ability ?? 0) > 0} aria-label={`${flown.ability}${charge >= 1 ? ', ready' : ', charging'}`} style:--charge={(pilot?.ability ?? 0) > 0 ? pilot.ability / flown.duration : charge} onpointerdown={e => { e.preventDefault(); engine?.triggerAbility(); }}><span>{flown.ability}</span><kbd>E</kbd></button>
      <button class="climb-button" aria-label="Hold to climb" class:held={liftHeld} onpointerdown={e=>holdAction(e,'lift')} onpointerup={()=>releaseAction('lift')} onpointercancel={()=>releaseAction('lift')} onlostpointercapture={()=>releaseAction('lift')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg><span>Climb</span></button>
    </div>{/if}
    {#if paused || hud?.over || error}
      <div class="overlay"><div class="pause-panel" role="dialog" aria-modal="true" aria-label={hud?.over ? 'Run complete' : 'Flight paused'} tabindex="-1" use:focusModal>
        <h2>{error ? 'Signal lost.' : recovering ? 'Restoring your route.' : hud?.over ? delivery ? delivery.restored ? 'Back on the air.' : 'One more delivery?' : 'Good flight.' : 'Paused'}</h2>
        <p role="status">{error || (recovering ? `${status} Your flight is held while the link recovers.` : hud?.over ? delivery ? delivery.restored ? 'Your mail reached Nightjar. The neighborhood can hear us again.' : 'Recover a letter, then fly it through the post hoop.' : 'Pick a ship and go again.' : graphicsLost ? 'Your device paused the graphics. Bringing them back…' : solo ? 'Your run is paused.' : 'Both ships are paused. Each pilot must clear their own pause to resume.')}</p>
        {#if hud?.over && delivery?.restored}<figure class="delivery-postcard" aria-label="Postcard from Nightjar Radio"><div class="postcard-art" aria-hidden="true"><span class="postcard-moon">☾</span><span class="postcard-waves">)))</span><span class="postcard-aerial">╱│╲</span><span class="postcard-shop">NIGHTJAR<br/><b>RADIO</b></span><span class="postcard-stamp">✉<small>AFTERLIGHT<br/>DELIVERED</small></span></div><figcaption>“The neighborhood can hear us again.”<small>— Nightjar Radio · {delivery.grade ?? 'DELIVERED'} · {delivery.delivered ?? delivery.recovered} {(delivery.delivered ?? delivery.recovered) === 1 ? 'letter' : 'letters'}</small></figcaption></figure>{/if}
        <button class="music-toggle pause-music-toggle" class:muted={musicMuted} type="button" aria-pressed={musicMuted} aria-label={musicMuted ? 'Unmute music' : 'Mute music'} onclick={toggleMusic}>{musicMuted ? 'Music off' : 'Music on'}</button>
        {#if musicBlocked && !musicMuted}<p class="music-note" role="status">Music playback was blocked. Resume to try again.</p>{/if}
{#if !hud?.over && solo && !error}<Hangar compact worlds={false} {ship} {world} color={shipColor} onchange={changeHangar} />{/if}
        {#if !hud?.over}<div class="control-settings"><Choice id="pause-steering" label="Steering" value={controlMode} onchange={changeControls} options={[{ value: 'drag', label: 'Drag pad' }, { value: 'tilt', label: 'Tilt phone' }]} />{#if controlMode==='tilt'}<button type="button" class="tilt-enable" disabled={tiltBusy} onclick={tiltEnabled ? ()=>tilt.calibrate() : enableTilt}>{tiltBusy ? 'Allow motion access…' : tiltEnabled ? 'Calibrate tilt' : 'Enable tilt'}</button>{/if}{#if controlMode==='drag'}<p class="setup-note">Touch anywhere at the lower left. Push past the ring to boost.</p>{/if}<label for="pause-sensitivity">Steering sensitivity</label><input id="pause-sensitivity" type="range" min="0.5" max="1.8" step="0.1" bind:value={sensitivity} style:--fill={(sensitivity - .5) / 1.3} />{#if controlMessage}<p class="setup-note" role="status">{controlMessage}</p>{/if}</div>
        <div class="control-settings"><Choice id="pause-lighting-preset" label="Time of day" value={lightingPreset} onchange={setLightingPreset} options={skies} />{#if lightingPreset === 'auto'}<p class="setup-note">Auto follows your device’s local time.</p>{/if}</div>
        {/if}{#if postcardBook.length}<div class="postcard-book" aria-label="Collected postcards">{#each postcardBook as card}<figure class={card.split(' ')[0].toLowerCase()}><div aria-hidden="true"><svg viewBox="0 0 40 26" aria-hidden="true">{#if card === 'Nightjar Radio'}<path d="M20 24V11M15 24l5-13 5 13M13 9a8 8 0 010-7M27 9a8 8 0 000-7M9 12a13 13 0 010-12M31 12a13 13 0 000-12" />{:else if card === 'Comet Coffee'}<path d="M11 12h15v5a6 6 0 01-6 6h-3a6 6 0 01-6-6zM26 14h3a3 3 0 010 6h-3M15 8c-2-3 2-3 0-6M21 8c-2-3 2-3 0-6" />{:else}<path d="M20 24V12M20 18c-6 1-9-2-9-6 6-1 9 2 9 6zM20 15c5 1 8-2 8-6-5-1-8 2-8 6zM33 3a5 5 0 104 7 6 6 0 01-4-7z" />{/if}</svg></div><figcaption>{card}</figcaption></figure>{/each}</div>{/if}<div class="end-stats"><div><small>{delivery ? 'Route time' : 'Survived'}</small><strong>{time(hud?.time)}</strong></div><div><small>Score</small><strong>{hud?.score ?? 0}</strong></div></div>
        {#if hud?.over && !error}<Hangar compact {ship} {world} color={shipColor} worldLocked={!host} disabled={replayPending} onchange={changeHangar} />{/if}
        <div class="pause-actions">
        {#if !hud?.over && !error}<button class="primary full" onclick={() => togglePause()} disabled={recovering || graphicsLost || !flags[me]}>{recovering ? 'Restoring link…' : graphicsLost ? 'One moment…' : flags[me] ? 'Resume flight' : 'Waiting for wingmate'}</button>{/if}
        {#if hud?.over}<button class="primary full" onclick={playAgain} disabled={replayPending || (!solo && !network?.connection?.open)}>{replayPending ? 'Waiting for wingmate…' : 'Play again'}</button>{/if}
        <button class="secondary full" onclick={menu}>Return to hangar</button>
        </div>
      </div></div>
    {/if}
  {/if}
</div>
