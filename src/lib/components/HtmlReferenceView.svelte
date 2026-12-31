<script>
  import { marked } from 'marked';
  import { onMount, tick } from 'svelte';
  import referenceMarkdown from '../../../docs/html-svelte-basics.md?raw';

  function stripMarkdown(text) {
    return text.replace(/`/g, '').replace(/\*\*|__/g, '').trim();
  }

  const toc = [...referenceMarkdown.matchAll(/^##\s+(.+)$/gm)].map((match, index) => ({
    id: `ref-section-${index}`,
    label: stripMarkdown(match[1]),
  }));

  function buildHtml(markdown) {
    return marked
      .parse(markdown, { async: false, gfm: true })
      .replace(/<table>/g, '<div class="table-scroll"><table>')
      .replace(/<\/table>/g, '</table></div>');
  }

  const bodyHtml = buildHtml(referenceMarkdown);

  let articleEl;
  let activeSection = $state(0);
  let mobileTocOpen = $state(false);

  onMount(async () => {
    await tick();
    const headings = [...articleEl.querySelectorAll('h2')];
    headings.forEach((heading, index) => {
      heading.id = toc[index]?.id ?? `ref-section-${index}`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = headings.indexOf(entry.target);
          if (index !== -1) activeSection = index;
        }
      },
      { rootMargin: '-12% 0px -68% 0px', threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));

    return () => {
      observer.disconnect();
    };
  });

  async function scrollToSection(id) {
    if (mobileTocOpen) {
      mobileTocOpen = false;
      await tick();
    }
    const target = document.getElementById(id);
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
</script>

<div class="reference-view">
  <div class="reference-layout">
    <aside class="reference-toc" aria-label="이 문서의 목차">
      <span class="toc-kicker">ON THIS PAGE</span>
      <h2>목차</h2>
      <nav>
        {#each toc as item, index (item.id)}
          <button
            class={['toc-btn', activeSection === index && 'active']}
            type="button"
            onclick={() => scrollToSection(item.id)}
          >
            <span class="toc-dot" aria-hidden="true"></span>
            <span>{item.label}</span>
          </button>
        {/each}
      </nav>
      <div class="toc-note">
        <strong>찾아보는 팁</strong>
        <p>모르는 태그가 나오면 목차에서 해당 부분으로 바로 이동해 보세요.</p>
      </div>
    </aside>

    <details class="toc-mobile" bind:open={mobileTocOpen}>
      <summary>
        <span>이 문서의 목차</span>
        <small>{toc.length}개 섹션</small>
      </summary>
      <div class="toc-mobile-list">
        {#each toc as item, index (item.id)}
          <button type="button" onclick={() => scrollToSection(item.id)}>
            <span>{String(index).padStart(2, '0')}</span>
            {item.label}
          </button>
        {/each}
      </div>
    </details>

    <article class="reference-article" bind:this={articleEl}>
      <div class="markdown-body">{@html bodyHtml}</div>
    </article>
  </div>
</div>

<style>
  .reference-view {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: clamp(28px, 4vw, 48px) clamp(20px, 4vw, 46px) 68px;
  }

  .reference-layout {
    display: grid;
    grid-template-columns: 224px minmax(0, 1fr);
    align-items: start;
    gap: 24px;
  }

  .reference-toc {
    position: sticky;
    top: 24px;
    padding: 18px 15px 16px;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: rgba(255, 253, 248, 0.7);
    box-shadow: var(--shadow-sm);
  }

  .toc-kicker {
    display: block;
    color: var(--accent-strong);
    font-family: var(--font-mono);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.1em;
  }

  .reference-toc h2 {
    margin-top: 5px;
    color: var(--ink);
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.035em;
  }

  .reference-toc nav {
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 12px;
  }

  .toc-btn {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    padding: 8px 8px;
    border-radius: 10px;
    color: var(--muted);
    font-size: 13.5px;
    font-weight: 600;
    line-height: 1.55;
    text-align: left;
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .toc-btn:hover {
    background: var(--paper);
    color: var(--ink);
  }

  .toc-btn.active {
    background: var(--ink);
    color: #fffaf1;
  }

  .toc-dot {
    flex: none;
    width: 6px;
    height: 6px;
    margin-top: 7px;
    border-radius: 50%;
    background: var(--accent);
  }

  .toc-btn.active .toc-dot {
    background: var(--yellow);
  }

  .toc-note {
    margin-top: 16px;
    padding: 12px;
    border: 1px dashed rgba(255, 101, 66, 0.25);
    border-radius: 13px;
    background: rgba(255, 101, 66, 0.07);
    color: var(--muted);
    font-size: 12px;
    line-height: 1.7;
  }

  .toc-note strong {
    display: block;
    margin-bottom: 2px;
    color: var(--ink);
    font-size: 12px;
    font-weight: 800;
  }

  .toc-mobile {
    display: none;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .toc-mobile summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 14px 16px;
    color: var(--ink);
    font-size: 14px;
    font-weight: 800;
    cursor: pointer;
    list-style: none;
  }

  .toc-mobile summary::-webkit-details-marker {
    display: none;
  }

  .toc-mobile summary::after {
    content: '+';
    color: var(--accent-strong);
    font-family: var(--font-mono);
    font-size: 19.5px;
    line-height: 1;
  }

  .toc-mobile[open] summary::after {
    content: '−';
  }

  .toc-mobile summary small {
    margin-left: auto;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
  }

  .toc-mobile-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
    padding: 0 10px 12px;
  }

  .toc-mobile-list button {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    padding: 8px 8px;
    border-radius: 9px;
    color: var(--ink-3);
    font-size: 12.5px;
    font-weight: 600;
    line-height: 1.5;
    text-align: left;
  }

  .toc-mobile-list button:hover {
    background: var(--paper);
  }

  .toc-mobile-list button span {
    flex: none;
    color: var(--accent-strong);
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
  }

  .reference-article {
    min-width: 0;
    padding: clamp(22px, 3.5vw, 46px);
    border: 1px solid var(--line);
    border-radius: 26px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  /* ---------- rendered Markdown ---------- */
  .markdown-body {
    color: var(--ink-3);
    font-size: 16px;
    line-height: 1.85;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  .markdown-body :global(> :first-child) {
    margin-top: 0;
  }

  .markdown-body :global(h1) {
    margin: 0;
    color: var(--ink);
    font-family: var(--font-display);
    font-size: clamp(37px, 4.3vw, 53px);
    font-weight: 900;
    line-height: 1.2;
    letter-spacing: -0.055em;
    text-wrap: balance;
  }

  .markdown-body :global(h1 + p) {
    margin-top: 16px;
    color: var(--muted);
    font-size: 17.5px;
    line-height: 1.85;
  }

  .markdown-body :global(h2) {
    margin-top: 44px;
    padding-top: 28px;
    border-top: 1px solid var(--line);
    color: var(--ink);
    font-family: var(--font-display);
    font-size: clamp(26px, 2.7vw, 33px);
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.045em;
    text-wrap: balance;
    scroll-margin-top: 84px;
  }

  .markdown-body :global(h3) {
    margin-top: 30px;
    color: var(--ink);
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 800;
    line-height: 1.45;
    letter-spacing: -0.025em;
    scroll-margin-top: 84px;
  }

  .markdown-body :global(p) {
    margin-top: 13px;
  }

  .markdown-body :global(strong) {
    color: var(--ink);
    font-weight: 800;
  }

  .markdown-body :global(em) {
    color: inherit;
    font-weight: inherit;
    font-style: italic;
  }

  .markdown-body :global(a) {
    color: var(--accent-strong);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .markdown-body :global(ul),
  .markdown-body :global(ol) {
    margin-top: 12px;
    padding-left: 23px;
  }

  .markdown-body :global(ul) {
    list-style: disc;
  }

  .markdown-body :global(ol) {
    list-style: decimal;
  }

  .markdown-body :global(li) {
    margin-top: 6px;
    padding-left: 2px;
  }

  .markdown-body :global(li > p) {
    margin-top: 8px;
  }

  .markdown-body :global(li::marker) {
    color: var(--accent-strong);
    font-weight: 700;
  }

  .markdown-body :global(blockquote) {
    margin: 18px 0 0;
    padding: 16px 18px;
    border-left: 3px solid var(--accent);
    border-radius: 0 14px 14px 0;
    background: #fff8e8;
    color: var(--ink-3);
  }

  .markdown-body :global(blockquote > :first-child) {
    margin-top: 0;
  }

  .markdown-body :global(blockquote ul) {
    margin-top: 7px;
  }

  .markdown-body :global(:not(pre) > code) {
    padding: 0.12em 0.4em;
    border: 1px solid rgba(29, 28, 25, 0.06);
    border-radius: 6px;
    background: rgba(29, 28, 25, 0.065);
    color: #9e3f29;
    font-family: var(--font-mono);
    font-size: 0.86em;
    font-weight: 500;
    line-height: inherit;
    white-space: normal;
    overflow-wrap: anywhere;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }

  .markdown-body :global(pre) {
    margin: 14px 0 0;
    padding: 16px 17px;
    overflow-x: auto;
    border-radius: 16px;
    background: #1c1b18;
    color: #f3d994;
    font-family: var(--font-mono);
    font-size: 13.5px;
    line-height: 1.8;
    tab-size: 2;
    white-space: pre;
  }

  .markdown-body :global(pre code) {
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
    white-space: inherit;
    overflow-wrap: normal;
  }

  .markdown-body :global(.table-scroll) {
    margin-top: 16px;
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: 14px;
  }

  .markdown-body :global(table) {
    width: 100%;
    min-width: 560px;
    margin: 0;
    border-collapse: collapse;
    font-size: 14px;
    line-height: 1.65;
    text-align: left;
  }

  .markdown-body :global(th) {
    padding: 11px 13px;
    border-bottom: 1px solid var(--line);
    background: var(--paper);
    color: var(--ink);
    font-size: 13px;
    font-weight: 800;
    white-space: nowrap;
  }

  .markdown-body :global(td) {
    padding: 11px 13px;
    border-bottom: 1px solid var(--line);
    color: var(--ink-3);
    vertical-align: top;
  }

  .markdown-body :global(tbody tr:last-child td) {
    border-bottom: 0;
  }

  .markdown-body :global(tbody tr:nth-child(even)) {
    background: rgba(242, 238, 228, 0.35);
  }

  .markdown-body :global(td code) {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .markdown-body :global(.task-list-item) {
    list-style: none;
    margin-left: -21px;
  }

  .markdown-body :global(input[type='checkbox']) {
    width: 15px;
    height: 15px;
    margin: 0 7px 0 0;
    accent-color: var(--accent-strong);
    vertical-align: -2px;
  }

  .markdown-body :global(hr) {
    margin: 28px 0;
    border: 0;
    border-top: 1px solid var(--line);
  }

  @media (min-width: 1260px) {
    .markdown-body :global(h2),
    .markdown-body :global(h3) {
      scroll-margin-top: 28px;
    }
  }

  @media (max-width: 1080px) {
    .reference-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
    }

    .reference-toc {
      display: none;
    }

    .toc-mobile {
      display: block;
    }

    .reference-article {
      border-radius: 22px;
    }
  }

  @media (max-width: 560px) {
    .reference-view {
      padding-top: 20px;
      padding-bottom: 48px;
    }

    .reference-article {
      padding: 20px 17px 24px;
    }

    .markdown-body {
      font-size: 15.5px;
      line-height: 1.82;
    }

    .markdown-body :global(h1) {
      font-size: clamp(33px, 10.3vw, 41px);
    }

    .markdown-body :global(h2) {
      margin-top: 36px;
      padding-top: 22px;
      font-size: 26px;
    }

    .markdown-body :global(h3) {
      font-size: 20px;
    }

    .markdown-body :global(pre) {
      padding: 14px;
      font-size: 12.5px;
    }

    .toc-mobile-list {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
