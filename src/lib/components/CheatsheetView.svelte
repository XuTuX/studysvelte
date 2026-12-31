<script>
  import { onDestroy } from 'svelte';
  import { ArrowRight, Check, Copy, Search, X } from 'lucide-svelte';
  import { cssCheatsheet } from '../data/cheatsheet.js';
  import { svelteCheatsheet } from '../data/svelteCheatsheet.js';
  import { chinaCheatsheet } from '../data/chinaCheatsheet.js';
  import TrackTabs from './TrackTabs.svelte';

  let {
    completed = {},
    tracks = [],
    activeTrackId = 'china',
    onTrackChange = () => {},
  } = $props();

  let dataset = $derived(
    activeTrackId === 'china'
      ? chinaCheatsheet
      : activeTrackId === 'svelte'
        ? svelteCheatsheet
        : cssCheatsheet,
  );
  let searchPlaceholder = $derived(
    activeTrackId === 'china'
      ? '명령·파일 검색 (예: adapter)'
      : activeTrackId === 'svelte'
        ? '개념 검색 (예: $state, each)'
        : '속성이나 개념 검색 (예: flex, gap)',
  );
  let allCategories = $derived([
    { id: 'all', label: '전체', color: '#1d1c19', soft: '#eee9df' },
    ...dataset.categories,
  ]);

  let query = $state('');
  let activeCategory = $state('all');
  let copiedId = $state(null);
  let copyTimer;

  let filteredItems = $derived.by(() => {
    const needle = query.trim().toLowerCase();
    return dataset.items.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!needle) return true;
      const haystack = `${item.title} ${item.description} ${item.syntax} ${item.keywords}`.toLowerCase();
      return haystack.includes(needle);
    });
  });

  let hasFilter = $derived(Boolean(query.trim()) || activeCategory !== 'all');

  function resetFilters() {
    query = '';
    activeCategory = 'all';
  }

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(area);
    if (!succeeded) throw new Error('Clipboard copy failed');
  }

  async function copySyntax(item) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(item.syntax);
      } else {
        fallbackCopy(item.syntax);
      }
      copiedId = item.id;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copiedId = null;
      }, 1600);
    } catch {
      try {
        fallbackCopy(item.syntax);
        copiedId = item.id;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copiedId = null;
        }, 1600);
      } catch {
        copiedId = null;
      }
    }
  }

  onDestroy(() => {
    clearTimeout(copyTimer);
  });
</script>

<div class="sheet-view">
  <header class="sheet-head">
    <p class="eyebrow">{dataset.eyebrow}</p>
    <h1>{dataset.title}</h1>
    <p class="sheet-lead">{dataset.lead}</p>
  </header>

  <div class="sheet-track-bar">
    <span class="sheet-track-label">학습 트랙</span>
    <TrackTabs
      {tracks}
      {activeTrackId}
      ariaLabel="치트시트 트랙 선택"
      onChange={onTrackChange}
    />
  </div>

  <div class="sheet-controls">
    <div class="search-box" role="search">
      <span class="search-icon" aria-hidden="true"><Search size={19} strokeWidth={2} /></span>
      <label class="sr-only" for="cheatsheet-search">치트시트 검색</label>
      <input
        id="cheatsheet-search"
        type="search"
        placeholder={searchPlaceholder}
        bind:value={query}
        autocomplete="off"
        spellcheck="false"
      />
      {#if query}
        <button
          class="search-clear"
          type="button"
          onclick={() => (query = '')}
          aria-label="검색어 지우기"
        >
          <X size={15} strokeWidth={2.2} aria-hidden="true" />
        </button>
      {/if}
    </div>

    <div class="category-row" role="group" aria-label="카테고리 필터">
      {#each allCategories as category (category.id)}
        <button
          class={['cat-chip', activeCategory === category.id && 'active']}
          type="button"
          aria-pressed={activeCategory === category.id}
          onclick={() => (activeCategory = category.id)}
          style={`--cat-color: ${category.color};`}
        >
          <span class="cat-dot" aria-hidden="true"></span>
          {category.label}
        </button>
      {/each}
    </div>
  </div>

  <div class="sheet-meta">
    <p aria-live="polite"><strong>{filteredItems.length}</strong>개의 조각을 보고 있어요</p>
    {#if hasFilter}
      <button class="reset-filter" type="button" onclick={resetFilters}>
        <X size={13} strokeWidth={2.2} aria-hidden="true" />
        필터 지우기
      </button>
    {/if}
  </div>

  {#if filteredItems.length > 0}
    <div class="sheet-grid">
      {#each filteredItems as item (item.id)}
        {const category = $derived(dataset.categories.find((entry) => entry.id === item.category))}
        <article
          class="cheat-card"
          style={`--cat-color: ${category.color}; --cat-soft: ${category.soft};`}
        >
          <div class="cheat-top">
            <span class="cheat-cat">
              <span class="cat-dot" aria-hidden="true"></span>
              {category.label}
            </span>
            <button
              class={['copy-btn', copiedId === item.id && 'copied']}
              type="button"
              aria-label={`${item.title} 코드 복사`}
              onclick={() => copySyntax(item)}
            >
              {#if copiedId === item.id}
                <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                복사됨
              {:else}
                <Copy size={13} strokeWidth={2} aria-hidden="true" />
                복사
              {/if}
            </button>
          </div>

          <h2>{item.title}</h2>
          <pre class="cheat-syntax"><code>{item.syntax}</code></pre>
          <p class="cheat-desc">{item.description}</p>

          {#if item.lessonId}
            <a class="cheat-link" href={`#/lesson/${item.lessonId}`}>
              {#if completed[item.lessonId]}
                완료한 레슨 다시 보기
              {:else}
                레슨에서 직접 연습하기
              {/if}
              <ArrowRight size={14} strokeWidth={2.1} aria-hidden="true" />
            </a>
          {/if}
        </article>
      {/each}
    </div>
  {:else}
    <div class="empty-state">
      <span class="empty-icon" aria-hidden="true"><Search size={25} strokeWidth={1.8} /></span>
      <h2>찾는 조각이 없어요</h2>
      <p>다른 검색어를 입력하거나, 카테고리를 ‘전체’로 바꿔 보세요.</p>
      <button class="btn btn-primary btn-sm" type="button" onclick={resetFilters}>
        필터 지우기
      </button>
    </div>
  {/if}
</div>

<style>
  .sheet-view {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(28px, 4vw, 52px) clamp(20px, 4vw, 46px) 64px;
  }

  .sheet-head h1 {
    margin-top: 14px;
    font-family: var(--font-serif);
    font-size: clamp(36px, 4.3vw, 54px);
    font-weight: 800;
    line-height: 1.22;
    letter-spacing: -0.055em;
  }

  .sheet-lead {
    max-width: 660px;
    margin-top: 13px;
    color: var(--muted);
    font-size: clamp(15px, 1.4vw, 16.5px);
    line-height: 1.8;
  }

  .sheet-controls {
    margin-top: 16px;
  }

  .sheet-track-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px 14px;
    margin-top: 22px;
  }

  .sheet-track-label {
    color: var(--ink);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  .search-box {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 620px;
    height: 54px;
    border: 1.5px solid rgba(29, 28, 25, 0.18);
    border-radius: 16px;
    background: var(--white);
    transition:
      border-color 0.18s ease,
      box-shadow 0.18s ease,
      background-color 0.18s ease;
  }

  .search-box:focus-within {
    border-color: var(--ink);
    background: #fff;
    box-shadow: 0 0 0 4px rgba(255, 101, 66, 0.14);
  }

  .search-icon {
    position: absolute;
    left: 16px;
    top: 50%;
    display: grid;
    place-items: center;
    color: var(--muted);
    pointer-events: none;
    transform: translateY(-50%);
  }

  .search-box input {
    width: 100%;
    height: 100%;
    padding: 0 48px 0 46px;
    border: 0;
    border-radius: inherit;
    outline: none;
    background: transparent;
    color: var(--ink);
    font-size: 15px;
    word-break: keep-all;
  }

  .search-box input::placeholder {
    color: var(--muted-2);
  }

  .search-box input::-webkit-search-cancel-button {
    display: none;
    -webkit-appearance: none;
  }

  .search-box input:focus-visible {
    outline: none;
  }

  .search-clear {
    position: absolute;
    right: 11px;
    top: 50%;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: transparent;
    color: var(--muted);
    transform: translateY(-50%);
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .search-clear:hover {
    background: rgba(29, 28, 25, 0.07);
    color: var(--ink);
  }

  .category-row {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 15px;
  }

  .cat-chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 36px;
    padding: 0 14px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.52);
    color: var(--ink-3);
    font-size: 13px;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    transition:
      background-color 0.18s ease,
      border-color 0.18s ease,
      color 0.18s ease;
  }

  .cat-chip:hover {
    border-color: var(--line-strong);
    background: var(--white);
  }

  .cat-dot {
    display: block;
    flex: none;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--cat-color);
  }

  .cat-chip.active {
    border-color: var(--ink);
    background: var(--ink);
    color: #fffaf2;
  }

  .sheet-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    margin-top: 25px;
    color: var(--muted);
    font-size: 12.5px;
    line-height: 1.5;
  }

  .sheet-meta strong {
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 12.5px;
    font-weight: 600;
  }

  .reset-filter {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 30px;
    padding: 0 8px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 600;
  }

  .reset-filter:hover {
    background: rgba(29, 28, 25, 0.06);
    color: var(--ink);
  }

  .sheet-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
    gap: 14px;
    margin-top: 13px;
  }

  .cheat-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 18px 18px 16px;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: var(--white);
    box-shadow: 0 1px 2px rgba(29, 28, 25, 0.025);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }

  .cheat-card:hover {
    border-color: var(--cat-color);
    box-shadow: 0 14px 30px rgba(29, 28, 25, 0.075);
    transform: translateY(-2px);
  }

  .cheat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .cheat-cat {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 25px;
    padding: 0 9px;
    border-radius: 999px;
    background: var(--cat-soft);
    color: var(--ink-3);
    font-size: 11px;
    font-weight: 800;
    line-height: 1.2;
    white-space: nowrap;
  }

  .copy-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 30px;
    padding: 0 9px;
    border: 1px solid transparent;
    border-radius: 9px;
    color: var(--muted);
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    transition:
      background-color 0.18s ease,
      color 0.18s ease,
      border-color 0.18s ease;
  }

  .copy-btn:hover {
    border-color: var(--line);
    background: var(--paper);
    color: var(--ink);
  }

  .copy-btn.copied {
    border-color: rgba(35, 116, 87, 0.18);
    background: var(--green-soft);
    color: var(--green);
  }

  .cheat-card h2 {
    margin-top: 12px;
    font-family: var(--font-serif);
    font-size: 22px;
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.035em;
    color: var(--ink);
  }

  .cheat-syntax {
    margin: 11px 0 0;
    padding: 11px 12px;
    overflow-x: auto;
    border-left: 3px solid var(--cat-color);
    border-radius: 4px 10px 10px 4px;
    background: var(--cat-soft);
    color: #2b2925;
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    tab-size: 2;
  }

  .cheat-syntax code {
    font-family: inherit;
  }

  .cheat-desc {
    flex: 1;
    margin-top: 11px;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.72;
  }

  .cheat-link {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    gap: 5px;
    margin-top: 13px;
    padding-bottom: 2px;
    border-bottom: 1.5px solid var(--cat-color);
    color: var(--ink);
    font-size: 11.5px;
    font-weight: 700;
    line-height: 1.4;
    transition: color 0.18s ease;
  }

  .cheat-link:hover {
    color: var(--cat-color);
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 13px;
    padding: 54px 22px 50px;
    border: 1px dashed var(--line-strong);
    border-radius: 24px;
    background: rgba(255, 253, 248, 0.42);
    text-align: center;
  }

  .empty-icon {
    display: grid;
    place-items: center;
    width: 56px;
    height: 56px;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: var(--white);
    color: var(--muted);
  }

  .empty-state h2 {
    margin-top: 15px;
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  .empty-state p {
    margin-top: 7px;
    color: var(--muted);
    font-size: 14px;
    line-height: 1.65;
  }

  .empty-state .btn {
    margin-top: 18px;
  }

  @media (max-width: 560px) {
    .sheet-view {
      padding-top: 26px;
      padding-bottom: 48px;
    }

    .sheet-head h1 {
      font-size: clamp(31px, 9.9vw, 41px);
    }

    .sheet-controls {
      margin-top: 22px;
    }

    .search-box {
      height: 50px;
    }

    .sheet-meta {
      margin-top: 20px;
    }

    .cheat-card {
      padding: 16px 15px 15px;
    }
  }
</style>
