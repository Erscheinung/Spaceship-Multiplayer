<script>
  import { SHIPS, SHIP_IDS } from '$lib/game/ships.js';
  import { SHIP_COLORS, WORLDS } from '$lib/game/settings.js';
  // One picker, two sizes. `full` leaves its stage empty because the live 3D
  // ship flies behind it; `compact` (between rounds) shows a portrait.
  export let ship = 'swallowtail';
  export let world = 'postlands';
  export let color = 'cyan';
  export let compact = false;
  export let worldLocked = false;
  export let worlds = true;
  export let disabled = false;
  export let onchange = () => {};
  export let onability = () => {};
  let origin = null, drag = 0;
  $: index = SHIP_IDS.indexOf(ship);
  $: spec = SHIPS[ship];
  function choose(step) {
    if (disabled) return;
    ship = SHIP_IDS[(index + step + SHIP_IDS.length) % SHIP_IDS.length];
    onchange({ ship, world, color, direction: step });
  }
  function pick(id) { const step = Math.sign(SHIP_IDS.indexOf(id) - index); if (step && !disabled) { ship = id; onchange({ ship, world, color, direction: step }); } }
  function setWorld(id) { if (!worldLocked && !disabled && id !== world) { world = id; onchange({ ship, world, color, direction: 0 }); } }
  function setColor(id) { if (!disabled) { color = id; onchange({ ship, world, color, direction: 0 }); } }
  function down(e) { if (disabled || e.button > 0) return; origin = { x: e.clientX, y: e.clientY }; drag = 0; e.currentTarget.setPointerCapture?.(e.pointerId); }
  function move(e) { if (origin) drag = e.clientX - origin.x; }
  function up(e) {
    if (!origin) return;
    const dx = e.clientX - origin.x, dy = e.clientY - origin.y; origin = null; drag = 0;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) choose(dx < 0 ? 1 : -1);
    else if (!compact && Math.hypot(dx, dy) < 8) onability();
  }
  function key(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); choose(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); choose(-1); }
  }
</script>

<section class="hangar" class:compact aria-roledescription="carousel" aria-label="Choose your ship">
  <!-- svelte-ignore a11y_no_noninteractive_tabindex a11y_no_noninteractive_element_interactions -->
  <div class="hangar-stage" role="group" aria-label={`${spec.name}. Swipe or use the arrow keys to change ship`} tabindex="0" onkeydown={key} onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={() => { origin = null; drag = 0; }}>
    {#if compact}{#key ship}<img src={`/ships/${ship}.webp`} alt="" draggable="false" style:transform={`translateX(${drag * .4}px)`} />{/key}{/if}
  </div>
  <button class="hangar-arrow previous" type="button" aria-label="Previous ship" onclick={() => choose(-1)} {disabled}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
  <button class="hangar-arrow next" type="button" aria-label="Next ship" onclick={() => choose(1)} {disabled}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
  <div class="hangar-dots">{#each SHIP_IDS as id}<button type="button" aria-label={SHIPS[id].name} aria-pressed={id === ship} onclick={() => pick(id)} {disabled}></button>{/each}</div>

  <div class="hangar-card" aria-live="polite">
    <h2>{spec.name}</h2>
    <p class="hangar-role">{spec.role}</p>
    <p class="hangar-ability">{#if compact}<b>{spec.ability}.</b>{:else}<button type="button" onclick={onability} {disabled}>{spec.ability}</button>{/if} {spec.hint}</p>
    {#if !compact}
      <dl class="hangar-traits">{#each Object.entries(spec.traits) as [name, value]}<div><dt>{name}</dt><dd aria-label={`${value} of 5`}>{#each Array(5) as _, i}<i class:on={i < value}></i>{/each}</dd></div>{/each}</dl>
      <div class="hangar-colors" role="group" aria-label="Trail colour">{#each Object.entries(SHIP_COLORS) as [id, hex]}<button type="button" aria-label={id} aria-pressed={id === color} style:--swatch={hex} onclick={() => setColor(id)} {disabled}></button>{/each}</div>
    {/if}
  </div>
  {#if worlds}<div class="hangar-worlds" role="group" aria-label="World">
    {#each Object.entries(WORLDS) as [id, place]}
      <button type="button" aria-pressed={id === world} onclick={() => setWorld(id)} disabled={disabled || (worldLocked && id !== world)}><img src={`/worlds/${id}.webp`} alt="" draggable="false" /><span>{compact ? place.short : place.name}</span></button>
    {/each}
  </div>{/if}
</section>
