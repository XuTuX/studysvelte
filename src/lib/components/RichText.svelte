<script>
  let { text = '', className = '' } = $props();

  let parts = $derived(
    String(text)
      .split(/(`[^`]+`)/g)
      .filter(Boolean)
      .map((part) => {
        const isCode = part.startsWith('`') && part.endsWith('`') && part.length > 1;
        return { isCode, value: isCode ? part.slice(1, -1) : part };
      }),
  );
</script>

<span class="rich-text {className}">
  {#each parts as part, index (index)}
    {#if part.isCode}<code>{part.value}</code>{:else}{part.value}{/if}
  {/each}
</span>

<style>
  .rich-text {
    display: inline;
  }

  .rich-text code {
    padding: 0.1em 0.36em;
    border: 1px solid rgba(29, 28, 25, 0.055);
    border-radius: 6px;
    background: rgba(29, 28, 25, 0.06);
    color: #9e3f29;
    font-family: var(--font-mono);
    font-size: 0.86em;
    font-weight: 500;
    line-height: inherit;
    overflow-wrap: break-word;
    word-break: normal;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
</style>
