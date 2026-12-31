<script>
  import { onMount, tick } from 'svelte';
  import { mount, unmount } from 'svelte';
  import { compileSvelteFiles } from '../svelte/compile.js';

  let { files = [], onstatus = () => {} } = $props();

  const BASE_CSS = `
    :host {
      display: block;
      height: 100%;
      color: var(--ink, #1d1c19);
      font-family: var(--font-sans, "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    *, *::before, *::after { box-sizing: border-box; }
    .preview-root {
      width: 100%;
      height: 100%;
      overflow: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background-color: #f8f4eb;
      background-image: radial-gradient(rgba(29, 28, 25, 0.055) 0.7px, transparent 0.7px);
      background-size: 16px 16px;
    }
    .preview-mount {
      width: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    h1, h2, h3, h4, p, figure, blockquote { margin: 0; }
    button { font: inherit; }
    img { max-width: 100%; display: block; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
    }
  `;

  let host;
  let mounted = $state(false);
  let compileError = $state(null);
  let hasRendered = $state(false);
  let isCompiling = $state(true);

  let shadowRoot = null;
  let mountTarget = null;
  let cssNode = null;
  let instance = null;
  let runId = 0;

  let fileSignature = $derived(
    files.map((file) => `${file.name}\u0000${file.content}`).join('\u0001'),
  );

  onMount(() => {
    shadowRoot = host.attachShadow({ mode: 'open' });
    const baseStyle = document.createElement('style');
    baseStyle.textContent = BASE_CSS;
    cssNode = document.createElement('style');
    cssNode.dataset.userStyles = 'true';
    const root = document.createElement('div');
    root.className = 'preview-root';
    mountTarget = document.createElement('div');
    mountTarget.className = 'preview-mount';
    root.append(mountTarget);
    shadowRoot.append(baseStyle, cssNode, root);
    mounted = true;

    return () => {
      runId += 1;
      destroyInstance();
      mounted = false;
      shadowRoot?.replaceChildren();
      shadowRoot = null;
      mountTarget = null;
      cssNode = null;
    };
  });

  $effect(() => {
    if (!mounted) return;

    // Read every file so content edits trigger a new compile.
    const snapshot = files.map((file) => ({ name: file.name, content: file.content }));
    // The signature makes this effect depend on the serialized files even if
    // the parent re-creates the array with identical contents.
    void fileSignature;

    const timer = setTimeout(() => {
      void runCompile(snapshot);
    }, 120);

    return () => clearTimeout(timer);
  });

  function destroyInstance() {
    if (instance) {
      try {
        unmount(instance);
      } catch {
        // The component may already be gone if a previous compile failed.
      }
      instance = null;
    }
    if (mountTarget) mountTarget.replaceChildren();
  }

  async function runCompile(snapshot) {
    const currentRun = ++runId;
    isCompiling = true;
    onstatus({ phase: 'compiling' });
    const result = await compileSvelteFiles(snapshot);

    if (currentRun !== runId) return;

    if (!result.ok) {
      destroyInstance();
      if (cssNode) cssNode.textContent = '';
      compileError = result.error;
      hasRendered = false;
      isCompiling = false;
      onstatus({ phase: 'error', error: result.error });
      return;
    }

    try {
      destroyInstance();
      if (cssNode) cssNode.textContent = result.css;

      await tick();
      if (currentRun !== runId) return;

      instance = mount(result.App, { target: mountTarget });
      compileError = null;
      hasRendered = true;
      onstatus({ phase: 'ok' });
    } catch (error) {
      destroyInstance();
      compileError = {
        file: null,
        message: String(error?.message ?? error),
        line: null,
        column: null,
        frame: '',
        code: 'runtime_mount_error',
      };
      hasRendered = false;
      onstatus({ phase: 'error', error: compileError });
    } finally {
      isCompiling = false;
    }
  }
</script>

<div class="preview-shell">
  <div
    class={['svelte-preview-host', compileError && 'is-hidden']}
    bind:this={host}
    role="group"
    aria-label="Svelte 실행 결과"
  ></div>

  {#if compileError}
    <div class="preview-error" role="alert">
      <div class="pe-head">
        <span class="pe-badge">컴파일 오류</span>
        {#if compileError.file}<code class="pe-file">{compileError.file}</code>{/if}
      </div>
      <p class="pe-message">{compileError.message}</p>
      {#if compileError.line}
        <p class="pe-location">
          {compileError.line}번째 줄{compileError.column ? `, ${compileError.column}번째 칸` : ''}
        </p>
      {/if}
      {#if compileError.frame}
        <pre class="pe-frame"><code>{compileError.frame}</code></pre>
      {/if}
      <p class="pe-help">오류가 난 줄을 고치면 미리보기가 다시 나타나요.</p>
    </div>
  {:else if isCompiling && !hasRendered}
    <div class="preview-loading" aria-live="polite">
      <span class="loading-dot"></span>
      Svelte 코드를 컴파일하고 있어요…
    </div>
  {/if}
</div>

<style>
  .preview-shell {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 0;
    background: #f8f4eb;
  }

  .svelte-preview-host {
    display: block;
    width: 100%;
    height: 100%;
  }

  .svelte-preview-host.is-hidden {
    visibility: hidden;
  }

  .preview-error {
    position: absolute;
    inset: 0;
    overflow: auto;
    padding: 22px 22px 24px;
    background: #fff4ed;
    color: var(--ink);
  }

  .pe-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .pe-badge {
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    padding: 0 9px;
    border-radius: 999px;
    background: var(--red-soft);
    color: var(--red);
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.02em;
  }

  .pe-file {
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11.5px;
  }

  .pe-message {
    margin-top: 12px;
    color: #7d2e21;
    font-size: 14.5px;
    font-weight: 700;
    line-height: 1.65;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  .pe-location {
    margin-top: 4px;
    color: var(--red);
    font-family: var(--font-mono);
    font-size: 11.5px;
  }

  .pe-frame {
    margin: 13px 0 0;
    padding: 12px 13px;
    overflow-x: auto;
    border: 1px solid rgba(185, 58, 44, 0.16);
    border-radius: 12px;
    background: rgba(255, 253, 248, 0.72);
    color: #47352d;
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.7;
    white-space: pre;
  }

  .pe-frame code {
    font-family: inherit;
  }

  .pe-help {
    margin-top: 12px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.6;
  }

  .preview-loading {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    background: #f8f4eb;
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
  }

  .loading-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    animation: loading-pulse 0.9s ease-in-out infinite alternate;
  }

  @keyframes loading-pulse {
    from {
      opacity: 0.35;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
</style>
