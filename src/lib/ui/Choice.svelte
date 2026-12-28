<script>
  // One setting, all options in view. The same cyan line marks the choice as
  // in the world tabs. Radios underneath, so keys and screen readers work.
  let { id, label, options, value, disabled = false, note = '', onchange } = $props();
</script>

<fieldset class="choice" {id} {disabled}>
  <legend>{label}</legend>
  <div class="choice-row">
    {#each options as option (option.value)}
      <label><input type="radio" name={id} value={option.value} checked={option.value === value} onchange={() => onchange(option.value)} /><span>{option.label}</span></label>
    {/each}
  </div>
  {#if note}<p class="setup-note">{note}</p>{/if}
</fieldset>
