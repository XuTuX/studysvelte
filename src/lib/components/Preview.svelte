<script>
  import { Monitor, Smartphone } from 'lucide-svelte';
  import { buildPreviewDocument } from '../preview.js';

  let { lesson, code } = $props();
  let mobileMode = $state(false);
  let previewDocument = $derived(buildPreviewDocument(lesson, code));
</script>

<section class="preview-panel" aria-label="실시간 미리보기">
  <div class="preview-bar">
    <div class="preview-title">
      <span class="live-dot" aria-hidden="true"></span>
      <span>미리보기</span>
      <span class="live-tag">LIVE</span>
    </div>
    <div class="device-switch" role="group" aria-label="미리보기 화면 너비">
      <button
        type="button"
        class={{ active: !mobileMode }}
        aria-pressed={!mobileMode}
        onclick={() => (mobileMode = false)}
        title="전체 너비로 보기"
      >
        <Monitor size={14} strokeWidth={2} aria-hidden="true" />
        <span>전체</span>
      </button>
      <button
        type="button"
        class={{ active: mobileMode }}
        aria-pressed={mobileMode}
        onclick={() => (mobileMode = true)}
        title="모바일 너비 360px로 보기"
      >
        <Smartphone size={14} strokeWidth={2} aria-hidden="true" />
        <span>모바일</span>
      </button>
    </div>
  </div>

  <div class={['preview-stage', mobileMode && 'mobile']}>
    {#if mobileMode}
      <span class="device-size">360px</span>
    {/if}
    <iframe
      class="preview-frame"
      title={`${lesson.title} CSS 결과 미리보기`}
      srcdoc={previewDocument}
      sandbox="allow-same-origin"
    ></iframe>
  </div>
</section>

<style>
  .preview-panel {
    display: flex;
    flex-direction: column;
    height: 510px;
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: var(--white);
  }

  .preview-bar {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    height: 46px;
    padding: 0 12px 0 16px;
    border-bottom: 1px solid var(--line);
    background: var(--cream);
  }

  .preview-title {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ink-2);
    font-size: 13.5px;
    font-weight: 700;
    white-space: nowrap;
  }

  .live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #37a07b;
    box-shadow: 0 0 0 3px rgba(55, 160, 123, 0.14);
  }

  .live-tag {
    padding: 1px 6px;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--muted-2);
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.07em;
  }

  .device-switch {
    display: flex;
    gap: 2px;
    padding: 3px;
    border-radius: 10px;
    background: rgba(29, 28, 25, 0.06);
  }

  .device-switch button {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 28px;
    padding: 0 9px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 700;
    transition:
      background-color 0.18s ease,
      color 0.18s ease,
      box-shadow 0.18s ease;
  }

  .device-switch button:hover {
    color: var(--ink);
  }

  .device-switch button.active {
    background: var(--white);
    color: var(--ink);
    box-shadow: 0 1px 3px rgba(29, 28, 25, 0.12);
  }

  .preview-stage {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow: hidden;
    background: #f8f4eb;
  }

  .preview-frame {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
    background: #f8f4eb;
    transition: width 0.25s ease;
  }

  .preview-stage.mobile {
    background: repeating-linear-gradient(135deg, #ede7dc 0 8px, #e5dfd3 8px 16px);
  }

  .preview-stage.mobile .preview-frame {
    width: min(360px, 100%);
    margin: 0 auto;
    border-right: 1px solid rgba(29, 28, 25, 0.14);
    border-left: 1px solid rgba(29, 28, 25, 0.14);
    box-shadow: 0 0 28px rgba(29, 28, 25, 0.12);
  }

  .device-size {
    position: absolute;
    top: 8px;
    left: 50%;
    z-index: 2;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(29, 28, 25, 0.76);
    color: #fffaf2;
    font-family: var(--font-mono);
    font-size: 9.5px;
    letter-spacing: 0.03em;
    pointer-events: none;
    transform: translateX(-50%);
  }

  @media (max-width: 1000px) {
    .preview-panel {
      height: 430px;
    }
  }

  @media (max-width: 480px) {
    .preview-bar {
      padding: 0 8px 0 12px;
    }

    .live-tag {
      display: none;
    }

    .device-switch button {
      padding: 0 8px;
    }

    .preview-panel {
      height: 400px;
    }
  }
</style>
