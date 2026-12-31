<script>
  let { type } = $props();
</script>

{#if type === 'anatomy'}
  <div class="diagram anatomy" role="img" aria-label="CSS 규칙의 구조: 선택자와 속성, 값으로 이루어진 선언">
    <div class="anatomy-row">
      <div class="anatomy-part select">
        <span class="anatomy-label">선택자</span>
        <code>.badge</code>
      </div>
      <span class="anatomy-brace">&#123;</span>
    </div>
    <div class="anatomy-row decl">
      <div class="anatomy-part prop">
        <span class="anatomy-label">속성</span>
        <code>color</code>
      </div>
      <span class="anatomy-colon">:</span>
      <div class="anatomy-part value">
        <span class="anatomy-label">값</span>
        <code>#ffffff</code>
      </div>
      <span class="anatomy-semi">;</span>
    </div>
    <div class="anatomy-row">
      <span class="anatomy-brace">&#125;</span>
    </div>
  </div>
{:else if type === 'box-model'}
  <div class="diagram" role="img" aria-label="박스 모델: content, padding, border, margin 순서로 겹쳐진 상자">
    <div class="box-margin">
      <span class="box-name">margin</span>
      <div class="box-border">
        <span class="box-name">border</span>
        <div class="box-padding">
          <span class="box-name">padding</span>
          <div class="box-content">content</div>
        </div>
      </div>
    </div>
  </div>
{:else if type === 'flex'}
  <div class="diagram flex-dia" role="img" aria-label="Flexbox의 주축과 교차축 정렬 다이어그램">
    <div class="flex-axis">
      <span><b>↕</b> align-items: center</span>
      <span><b>→</b> justify-content</span>
    </div>
    <div class="flex-container">
      <span class="flex-item item-a">1</span>
      <span class="flex-item item-b">2</span>
      <span class="flex-item item-c">3</span>
    </div>
    <p class="flex-note">주축은 가로, 교차축은 세로. <code>gap</code>은 사이의 간격만큼만 벌려요.</p>
  </div>
{:else if type === 'grid'}
  <div class="diagram grid-dia" role="img" aria-label="3개의 같은 너비 열로 나뉜 6칸 그리드 다이어그램">
    <div class="grid-meta">
      <code>repeat(3, 1fr)</code>
      <span>gap: 12px</span>
    </div>
    <div class="grid-board">
      {#each [1, 2, 3, 4, 5, 6] as cell}
        <span class="grid-cell cell-{cell}">{cell}</span>
      {/each}
    </div>
  </div>
{:else if type === 'position'}
  <div class="diagram pos-dia" role="img" aria-label="relative 부모를 기준으로 absolute 배지가 띄워진 모습">
    <div class="pos-parent">
      <span class="pos-parent-label">position: relative</span>
      <span class="pos-badge">BEST</span>
      <span class="pos-caption">기준점이 되는 부모 박스</span>
    </div>
    <div class="pos-note">
      <span><b>↗</b> position: absolute</span>
      <small>top: 14px · right: 14px</small>
    </div>
  </div>
{:else if type === 'svelte-anatomy'}
  <div class="diagram sv-anatomy" role="img" aria-label="Svelte 컴포넌트는 script, 마크업, style 세 부분으로 이루어집니다">
    <div class="sv-part sv-script">
      <span class="sv-tag">script</span>
      <div>
        <strong>로직</strong>
        <small>변수 · 함수 · state</small>
      </div>
    </div>
    <span class="sv-connector" aria-hidden="true"></span>
    <div class="sv-part sv-markup">
      <span class="sv-tag">markup</span>
      <div>
        <strong>화면</strong>
        <small>&#123;name&#125;처럼 값이 들어가요</small>
      </div>
    </div>
    <span class="sv-connector" aria-hidden="true"></span>
    <div class="sv-part sv-style">
      <span class="sv-tag">style</span>
      <div>
        <strong>디자인</strong>
        <small>이 컴포넌트에만 적용</small>
      </div>
    </div>
  </div>
{:else if type === 'state-flow'}
  <div class="diagram sv-flow" role="img" aria-label="$state 값이 바뀌면 Svelte가 화면을 다시 그리는 흐름">
    <div class="flow-row">
      <div class="flow-box flow-state">
        <span class="sv-tag">$state</span>
        <strong>count</strong>
        <small>바뀌는 값</small>
      </div>
      <div class="flow-arrow" aria-hidden="true">
        <span>→</span>
        <small>자동으로</small>
      </div>
      <div class="flow-box flow-screen">
        <span class="sv-tag">화면</span>
        <strong>&#123;count&#125;</strong>
        <small>바뀐 부분만 다시</small>
      </div>
    </div>
    <div class="flow-loop">
      <span class="loop-pill">버튼 클릭</span>
      <span class="loop-line" aria-hidden="true">→</span>
      <code>count += 1</code>
      <span class="loop-back" aria-hidden="true">↺</span>
    </div>
  </div>
{/if}

<style>
  .diagram {
    width: 100%;
    height: 100%;
    min-height: 148px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  /* ---------- anatomy ---------- */
  .anatomy {
    gap: 2px;
    align-items: flex-start;
    padding: 16px 4px;
    font-family: var(--font-mono);
  }

  .anatomy-row {
    display: flex;
    align-items: flex-end;
    gap: 7px;
    padding-left: 4px;
  }

  .anatomy-row.decl {
    padding-left: 28px;
  }

  .anatomy-part {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 5px 9px 6px;
    border-radius: 9px;
    line-height: 1.2;
  }

  .anatomy-part code {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
  }

  .anatomy-label {
    font-family: var(--font-sans);
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: var(--muted);
  }

  .anatomy-part.select {
    background: #ffd9cc;
  }

  .anatomy-part.prop {
    background: #fbe8b8;
  }

  .anatomy-part.value {
    background: #d9eadf;
  }

  .anatomy-brace,
  .anatomy-colon,
  .anatomy-semi {
    padding-bottom: 5px;
    font-family: var(--font-mono);
    font-size: 18.5px;
    font-weight: 700;
    color: var(--ink-3);
  }

  /* ---------- box model ---------- */
  .box-margin {
    position: relative;
    padding: 24px 24px 18px;
    border: 1px dashed #bd925d;
    border-radius: 15px;
    background: #f4e3c9;
  }

  .box-border {
    position: relative;
    padding: 20px 22px 16px;
    border: 1.5px solid #bc4f36;
    border-radius: 12px;
    background: #ff9d81;
  }

  .box-padding {
    position: relative;
    padding: 22px 24px 16px;
    border: 1px dashed #b08521;
    border-radius: 10px;
    background: #ffe18a;
  }

  .box-name {
    position: absolute;
    top: 4px;
    left: 9px;
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: 0.02em;
    color: rgba(29, 28, 25, 0.68);
  }

  .box-content {
    padding: 9px 10px;
    border-radius: 9px;
    background: var(--white);
    box-shadow: inset 0 0 0 1px rgba(29, 28, 25, 0.08);
    text-align: center;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    color: var(--ink);
  }

  /* ---------- flex ---------- */
  .flex-dia {
    gap: 10px;
    padding: 4px 2px;
  }

  .flex-axis {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 500;
    color: var(--ink-3);
    white-space: nowrap;
  }

  .flex-axis b {
    color: var(--accent-strong);
    font-weight: 800;
  }

  .flex-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 84px;
    padding: 0 14px;
    border: 1px dashed rgba(45, 116, 87, 0.5);
    border-radius: 13px;
    background: rgba(226, 240, 232, 0.52);
  }

  .flex-item {
    display: grid;
    place-items: center;
    border-radius: 10px;
    border: 1.5px solid var(--ink);
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 800;
    color: var(--ink);
  }

  .item-a {
    width: 42px;
    height: 32px;
    background: var(--accent);
  }

  .item-b {
    width: 42px;
    height: 50px;
    background: var(--yellow);
  }

  .item-c {
    width: 42px;
    height: 40px;
    background: #a9c9b4;
  }

  .flex-note {
    color: var(--muted);
    font-family: var(--font-sans);
    font-size: 11.5px;
    line-height: 1.5;
  }

  .flex-note code {
    font-family: var(--font-mono);
    font-size: 0.95em;
    color: var(--ink-3);
  }

  /* ---------- grid ---------- */
  .grid-dia {
    gap: 9px;
    padding: 4px 2px;
  }

  .grid-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--ink-3);
  }

  .grid-meta code {
    padding: 3px 7px;
    border-radius: 6px;
    background: #dfe8f7;
    color: #365888;
    font-family: var(--font-mono);
    font-weight: 600;
  }

  .grid-board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }

  .grid-cell {
    display: grid;
    place-items: center;
    aspect-ratio: 16 / 10;
    border-radius: 9px;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    color: var(--ink);
  }

  .cell-1,
  .cell-5 {
    background: #ffd66b;
  }

  .cell-2,
  .cell-6 {
    background: #ffb199;
  }

  .cell-3 {
    background: #b9d8c5;
  }

  .cell-4 {
    background: #a9bfe8;
  }

  /* ---------- position ---------- */
  .pos-dia {
    gap: 10px;
    padding: 4px 2px;
  }

  .pos-parent {
    position: relative;
    height: 112px;
    border: 1.5px dashed rgba(29, 28, 25, 0.48);
    border-radius: 13px;
    background:
      linear-gradient(rgba(255, 101, 66, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 101, 66, 0.08) 1px, transparent 1px),
      #fff9ef;
    background-size: 18px 18px;
    overflow: hidden;
  }

  .pos-parent-label {
    position: absolute;
    top: 10px;
    left: 12px;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    color: var(--ink-3);
  }

  .pos-caption {
    position: absolute;
    left: 12px;
    bottom: 12px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 600;
  }

  .pos-badge {
    position: absolute;
    top: 11px;
    right: 11px;
    padding: 3px 8px;
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    background: var(--accent);
    box-shadow: 2px 2px 0 var(--ink);
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: var(--ink);
    transform: rotate(3deg);
  }

  .pos-note {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--ink-3);
  }

  .pos-note b {
    color: var(--accent-strong);
  }

  .pos-note small {
    font-family: var(--font-mono);
    font-size: 9.5px;
    color: var(--muted);
    white-space: nowrap;
  }

  /* ---------- svelte component anatomy ---------- */
  .sv-anatomy {
    gap: 3px;
    padding: 4px 2px;
  }

  .sv-part {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border: 1px solid rgba(29, 28, 25, 0.08);
    border-left-width: 4px;
    border-radius: 10px;
    background: rgba(255, 253, 248, 0.75);
  }

  .sv-part strong {
    display: block;
    color: var(--ink);
    font-size: 12.5px;
    font-weight: 800;
    line-height: 1.3;
  }

  .sv-part small {
    display: block;
    margin-top: 1px;
    color: var(--muted);
    font-size: 10.5px;
    line-height: 1.4;
  }

  .sv-tag {
    display: inline-flex;
    flex: none;
    align-items: center;
    min-height: 21px;
    padding: 0 7px;
    border-radius: 6px;
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1.2;
  }

  .sv-script {
    border-left-color: #d9532e;
  }

  .sv-script .sv-tag {
    background: #ffe4db;
    color: #ad3e24;
  }

  .sv-markup {
    border-left-color: #2d7457;
  }

  .sv-markup .sv-tag {
    background: #e2f0e8;
    color: #246146;
  }

  .sv-style {
    border-left-color: #b27a22;
  }

  .sv-style .sv-tag {
    background: #f8ecd5;
    color: #8a5c14;
  }

  .sv-connector {
    width: 1px;
    height: 7px;
    margin-left: 22px;
    background: rgba(29, 28, 25, 0.22);
  }

  /* ---------- state → derived → UI flow ---------- */
  .sv-flow {
    gap: 11px;
    padding: 4px 2px;
  }

  .flow-row {
    display: flex;
    align-items: stretch;
    gap: 7px;
  }

  .flow-box {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    gap: 1px;
    min-width: 0;
    padding: 10px 10px 9px;
    border: 1px solid rgba(45, 116, 87, 0.22);
    border-radius: 12px;
    background: #fffdf8;
  }

  .flow-box strong {
    margin-top: 5px;
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 15px;
    font-weight: 700;
    line-height: 1.3;
  }

  .flow-box small {
    color: var(--muted);
    font-size: 10.5px;
    line-height: 1.4;
  }

  .flow-state .sv-tag {
    background: #ffe4db;
    color: #ad3e24;
  }

  .flow-screen .sv-tag {
    background: #e2f0e8;
    color: #246146;
  }

  .flow-arrow {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1px;
    color: var(--accent-strong);
  }

  .flow-arrow span {
    font-size: 19.5px;
    font-weight: 700;
    line-height: 1;
  }

  .flow-arrow small {
    color: var(--muted);
    font-size: 9px;
    white-space: nowrap;
  }

  .flow-loop {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 9px;
    border: 1px dashed rgba(29, 28, 25, 0.16);
    border-radius: 10px;
    background: rgba(255, 253, 248, 0.55);
    color: var(--muted);
    font-size: 10.5px;
    line-height: 1.3;
  }

  .loop-pill {
    padding: 2px 6px;
    border-radius: 5px;
    background: #f3c74f;
    color: #46360f;
    font-weight: 800;
  }

  .flow-loop code {
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: 10.5px;
  }

  .loop-back {
    margin-left: auto;
    color: var(--accent-strong);
    font-size: 16px;
    font-weight: 700;
  }
</style>
