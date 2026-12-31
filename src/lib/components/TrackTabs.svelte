<script>
  let {
    tracks = [],
    activeTrackId = '',
    onChange = () => {},
    variant = 'light',
    ariaLabel = '학습 트랙 선택',
  } = $props();
</script>

<div class={['track-tabs', `is-${variant}`]} role="group" aria-label={ariaLabel}>
  {#each tracks as track (track.id)}
    {const active = $derived(activeTrackId === track.id)}
    <button
      class={['track-tab', active && 'active']}
      type="button"
      aria-pressed={active}
      onclick={() => onChange(track.id)}
      style={`--track-color: ${track.color};`}
    >
      <span class="track-dot" aria-hidden="true"></span>
      <span class="track-name">{track.name}</span>
      <span class="track-meta">{track.lessons.length}</span>
    </button>
  {/each}
</div>

<style>
  .track-tabs {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 4px;
    border-radius: 14px;
    background: rgba(29, 28, 25, 0.065);
  }

  .track-tab {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 34px;
    padding: 0 11px;
    border: 1px solid transparent;
    border-radius: 10px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    transition:
      background-color 0.18s ease,
      box-shadow 0.18s ease,
      color 0.18s ease;
  }

  .track-tab:hover {
    color: var(--ink);
  }

  .track-dot {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--track-color);
  }

  .track-meta {
    color: var(--muted-2);
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 500;
  }

  .track-tab.active {
    background: var(--white);
    color: var(--ink);
    box-shadow: 0 2px 7px rgba(29, 28, 25, 0.13);
  }

  .track-tab.active .track-meta {
    color: var(--muted);
  }

  .track-tabs.is-dark {
    display: flex;
    width: 100%;
    background: rgba(255, 253, 248, 0.055);
    border: 1px solid var(--rail-line);
    border-radius: 13px;
  }

  .track-tabs.is-dark .track-tab {
    flex: 1;
    justify-content: center;
    gap: 4px;
    min-height: 31px;
    padding: 0 5px;
    color: var(--rail-muted);
    font-size: 12px;
  }

  .track-tabs.is-dark .track-tab:hover {
    color: #fffaf1;
  }

  .track-tabs.is-dark .track-tab.active {
    background: #fffaf1;
    color: var(--ink);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
  }

  .track-tabs.is-dark .track-tab.active .track-meta {
    color: var(--muted);
  }

  .track-tabs.is-dark .track-meta {
    display: none;
  }
</style>
