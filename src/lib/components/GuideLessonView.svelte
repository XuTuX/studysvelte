<script>
  import { onDestroy, untrack } from 'svelte';
  import {
    ArrowLeft,
    ArrowRight,
    BookOpenCheck,
    Check,
    ChevronLeft,
    ChevronRight,
    CircleCheck,
    Clock,
    Copy,
    Lightbulb,
    ListChecks,
  } from 'lucide-svelte';
  import RichText from './RichText.svelte';

  let {
    lesson,
    initialTasks = {},
    isCompleted = false,
    completedCount = 0,
    total = 0,
    previousLesson = null,
    nextLesson = null,
    onTask = () => {},
    onComplete = () => {},
  } = $props();

  let taskState = $state(
    untrack(() =>
      Object.fromEntries(
        lesson.tasks.map((task) => [task.id, Boolean(initialTasks?.[task.id])]),
      ),
    ),
  );
  let copiedBlock = $state(null);
  let copyTimer;

  let doneTasks = $derived(lesson.tasks.filter((task) => taskState[task.id]).length);
  let allTasksDone = $derived(
    lesson.tasks.length > 0 && doneTasks === lesson.tasks.length,
  );
  let taskPercent = $derived(
    lesson.tasks.length ? Math.round((doneTasks / lesson.tasks.length) * 100) : 0,
  );
  let lessonNumber = $derived(String(lesson.number).padStart(2, '0'));

  function toggleTask(taskId) {
    const next = !taskState[taskId];
    taskState = { ...taskState, [taskId]: next };
    onTask(taskId, next);
  }

  function markComplete() {
    if (isCompleted || !allTasksDone) return;
    onComplete();
  }

  async function copyBlock(code, blockKey) {
    try {
      await navigator.clipboard.writeText(code);
      copiedBlock = blockKey;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copiedBlock = null;
      }, 1600);
    } catch {
      copiedBlock = null;
    }
  }

  onDestroy(() => {
    clearTimeout(copyTimer);
  });
</script>

<div class="guide-view">
  <div class="guide-top">
    <a class="back-home" href="#/">
      <ArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
      학습 홈
    </a>
    <span class="guide-position">
      STEP <strong>{lessonNumber}</strong> <span>/ {String(total).padStart(2, '0')}</span>
    </span>
  </div>

  <header class="guide-head">
    <div class="guide-heading">
      <div class="guide-kicker">
        <span
          class="chapter-pill"
          style={`background: ${lesson.chapterSoft}; color: ${lesson.chapterColor};`}
        >
          {lesson.chapterNumber} {lesson.chapterTitle}
        </span>
        <span class="kicker-sep" aria-hidden="true">/</span>
        <span>{lesson.level}</span>
      </div>
      <h1>{lesson.title}</h1>
      <p class="guide-subtitle">{lesson.subtitle}</p>
    </div>

    <div class="guide-meta">
      <span class="meta-chip">
        <Clock size={14} strokeWidth={2} aria-hidden="true" />
        {lesson.duration}
      </span>
      <span class="meta-chip">
        <ListChecks size={14} strokeWidth={2} aria-hidden="true" />
        {completedCount} / {total} 단계 완료
      </span>
      {#if isCompleted}
        <span class="meta-chip meta-done">
          <CircleCheck size={14} strokeWidth={2.3} aria-hidden="true" />
          완료한 단계
        </span>
      {/if}
    </div>
  </header>

  <div class="goal-strip">
    <span class="goal-icon" aria-hidden="true">
      <BookOpenCheck size={21} strokeWidth={1.9} />
    </span>
    <div>
      <p class="goal-label">이 단계를 마치면</p>
      <p class="goal-text"><RichText text={lesson.goal} /></p>
    </div>
  </div>

  <div class="guide-layout">
    <article class="guide-article" aria-label="단계 설명">
      <p class="guide-intro"><RichText text={lesson.intro} /></p>

      {#each lesson.sections as section, sectionIndex (section.title)}
        <section class="guide-section">
          <div class="section-heading">
            <span class="section-num" aria-hidden="true">
              {String(sectionIndex + 1).padStart(2, '0')}
            </span>
            <h2>{section.title}</h2>
          </div>

          {#each section.paragraphs as paragraph (paragraph)}
            <p class="guide-p"><RichText text={paragraph} /></p>
          {/each}

          {#if section.bullets?.length}
            <ul class="guide-bullets">
              {#each section.bullets as bullet (bullet)}
                <li><RichText text={bullet} /></li>
              {/each}
            </ul>
          {/if}

          {#each section.codeBlocks ?? [] as block, blockIndex (blockIndex)}
            <div class="code-block">
              <div class="code-head">
                <span class="code-label">{block.label}</span>
                <button
                  class={[
                    'copy-btn',
                    copiedBlock === `${sectionIndex}-${blockIndex}` && 'copied',
                  ]}
                  type="button"
                  aria-label={`${block.label} 코드 복사`}
                  onclick={() => copyBlock(block.code, `${sectionIndex}-${blockIndex}`)}
                >
                  {#if copiedBlock === `${sectionIndex}-${blockIndex}`}
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    복사됨
                  {:else}
                    <Copy size={13} strokeWidth={2} aria-hidden="true" />
                    복사
                  {/if}
                </button>
              </div>
              <!-- 키보드만으로도 가로로 긴 코드를 살펴볼 수 있게 포커스를 받게 해요. -->
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <pre tabindex="0" aria-label={`${block.label} 코드`}><code>{block.code}</code></pre>
            </div>
          {/each}

          {#if section.note}
            <aside class="guide-note">
              <span class="note-icon" aria-hidden="true">
                <Lightbulb size={17} strokeWidth={2} />
              </span>
              <div>
                <strong>{section.note.title}</strong>
                <p><RichText text={section.note.text} /></p>
              </div>
            </aside>
          {/if}
        </section>
      {/each}

      {#if lesson.references?.length}
        <section class="guide-refs" aria-labelledby="guide-refs-title">
          <p class="refs-label">참고 자료</p>
          <h2 id="guide-refs-title">같이 보면 좋아요</h2>
          <ul>
            {#each lesson.references as reference (reference.href)}
              <li>
                <a href={reference.href}>
                  <span>
                    <strong>{reference.label}</strong>
                    {#if reference.note}
                      <small><RichText text={reference.note} /></small>
                    {/if}
                  </span>
                  <ArrowRight size={17} strokeWidth={2.1} aria-hidden="true" />
                </a>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      <p class="guide-source">
        <span aria-hidden="true">⌞</span>
        참고: {lesson.source}
      </p>
    </article>

    <aside class="guide-side" aria-labelledby="guide-tasks-title">
      <section class="task-card">
        <div class="task-head">
          <span class="task-eyebrow">직접 해보기</span>
          <strong aria-live="polite">{doneTasks} / {lesson.tasks.length}</strong>
        </div>
        <h2 id="guide-tasks-title">이 단계에서 확인할 일</h2>
        <p class="task-lead">
          실제 프로젝트 폴더에서 하나씩 해 본 뒤 체크하세요. 이 브라우저에만 저장돼요.
        </p>

        <div
          class="task-bar"
          role="progressbar"
          aria-label="이번 단계 직접 해보기 진행률"
          aria-valuemin="0"
          aria-valuemax={lesson.tasks.length}
          aria-valuenow={doneTasks}
        >
          <span class={{ complete: allTasksDone }} style={`width: ${taskPercent}%`}></span>
        </div>

        <ul class="task-list">
          {#each lesson.tasks as task (task.id)}
            <li>
              <label class="task-label">
                <input
                  type="checkbox"
                  checked={Boolean(taskState[task.id])}
                  onchange={() => toggleTask(task.id)}
                />
                <span>{task.label}</span>
              </label>
            </li>
          {/each}
        </ul>

        {#if isCompleted}
          <div class="task-done" role="status">
            <CircleCheck size={21} strokeWidth={2.1} aria-hidden="true" />
            <div>
              <strong>이 단계를 마쳤어요.</strong>
              <p>
                {#if nextLesson}
                  이제 다음 단계로 이어가 볼까요?
                {:else}
                  마지막 단계까지 확인했어요. 실제 배포와 여행 후 업데이트를 이어가세요.
                {/if}
              </p>
            </div>
          </div>
          {#if nextLesson}
            <a class="btn btn-outline btn-sm done-link" href={`#/lesson/${nextLesson.id}`}>
              다음 단계 이어가기
              <ArrowRight size={15} strokeWidth={2.1} aria-hidden="true" />
            </a>
          {:else}
            <a class="btn btn-outline btn-sm done-link" href="#/progress">
              완료한 단계 돌아보기
              <ArrowRight size={15} strokeWidth={2.1} aria-hidden="true" />
            </a>
          {/if}
        {:else}
          <button
            class="btn btn-primary task-complete"
            type="button"
            disabled={!allTasksDone}
            onclick={markComplete}
          >
            <CircleCheck size={17} strokeWidth={2.2} aria-hidden="true" />
            이 단계 완료로 표시
          </button>
          <p class="task-hint">
            {#if allTasksDone}
              모든 할 일을 확인했어요. 이제 완료로 표시할 수 있어요.
            {:else}
              할 일을 모두 확인하면 완료 버튼이 열려요.
            {/if}
          </p>
        {/if}
      </section>

      <p class="side-note">
        <span aria-hidden="true">✎</span>
        막히면 이 단계의 코드 블록을 다시 복사해 비교해 보세요.
      </p>
    </aside>
  </div>

  <nav class="guide-pager" aria-label="다른 단계로 이동">
    {#if previousLesson}
      <a class="pager-link prev" href={`#/lesson/${previousLesson.id}`}>
        <span class="pager-dir">
          <ChevronLeft size={14} strokeWidth={2.1} aria-hidden="true" />
          이전 단계
        </span>
        <span class="pager-title">{previousLesson.title}</span>
      </a>
    {/if}
    {#if nextLesson}
      <a class="pager-link next" href={`#/lesson/${nextLesson.id}`}>
        <span class="pager-dir">
          다음 단계
          <ChevronRight size={14} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <span class="pager-title">{nextLesson.title}</span>
      </a>
    {:else}
      <a class="pager-link next" href="#/progress">
        <span class="pager-dir">
          학습 기록
          <ChevronRight size={14} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <span class="pager-title">완료한 단계 돌아보기</span>
      </a>
    {/if}
  </nav>
</div>

<style>
  .guide-view {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 28px clamp(20px, 4vw, 44px) 68px;
  }

  .guide-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 24px;
  }

  .back-home {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 9px 5px 5px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
    transition: color 0.18s ease;
  }

  .back-home:hover {
    color: var(--ink);
  }

  .guide-position {
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    white-space: nowrap;
  }

  .guide-position strong {
    color: var(--ink);
    font-weight: 700;
  }

  .guide-position span {
    color: var(--muted-2);
  }

  .guide-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 22px;
    flex-wrap: wrap;
    margin-bottom: 22px;
  }

  .guide-heading {
    min-width: 0;
    max-width: 820px;
  }

  .guide-kicker {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 13px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 700;
  }

  .chapter-pill {
    display: inline-flex;
    align-items: center;
    min-height: 25px;
    padding: 0 10px;
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.01em;
    line-height: 1.2;
  }

  .kicker-sep {
    color: var(--muted-2);
  }

  .guide-head h1 {
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(35px, 4.5vw, 55px);
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.055em;
  }

  .guide-subtitle {
    max-width: 720px;
    margin-top: 11px;
    color: var(--muted);
    font-size: clamp(15px, 1.4vw, 17.5px);
    line-height: 1.65;
  }

  .guide-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    padding-bottom: 5px;
  }

  .meta-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 34px;
    padding: 0 12px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.58);
    color: var(--ink-3);
    font-size: 12.5px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
  }

  .meta-chip :global(svg) {
    color: var(--muted);
  }

  .meta-done {
    border-color: rgba(35, 116, 87, 0.2);
    background: var(--green-soft);
    color: var(--green);
  }

  .meta-done :global(svg) {
    color: var(--green);
  }

  .goal-strip {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 18px;
    padding: 18px 21px;
    border: 1px solid rgba(180, 65, 47, 0.16);
    border-left: 4px solid #b4412f;
    border-radius: 19px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .goal-icon {
    display: grid;
    flex: none;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 13px;
    background: #f9e4de;
    color: #9c3827;
  }

  .goal-label {
    color: #9c3827;
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.06em;
  }

  .goal-text {
    margin-top: 4px;
    color: var(--ink);
    font-size: 16px;
    font-weight: 600;
    line-height: 1.65;
  }

  .guide-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 315px;
    align-items: start;
    gap: 20px;
  }

  .guide-article {
    min-width: 0;
    padding: clamp(22px, 3vw, 38px);
    border: 1px solid var(--line);
    border-radius: 26px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .guide-intro {
    color: var(--ink-2);
    font-size: 17.5px;
    line-height: 1.85;
  }

  .guide-section {
    margin-top: 34px;
    padding-top: 30px;
    border-top: 1px dashed var(--line-strong);
  }

  .section-heading {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    margin-bottom: 13px;
  }

  .section-num {
    flex: none;
    padding-top: 5px;
    color: #a5624f;
    font-family: var(--font-mono);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .section-heading h2 {
    min-width: 0;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(23px, 2.4vw, 29px);
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.035em;
  }

  .guide-p {
    margin-top: 11px;
    color: var(--ink-3);
    font-size: 16.5px;
    line-height: 1.85;
  }

  .guide-bullets {
    display: flex;
    flex-direction: column;
    gap: 9px;
    margin-top: 14px;
  }

  .guide-bullets li {
    position: relative;
    padding-left: 17px;
    color: var(--ink-3);
    font-size: 16px;
    line-height: 1.75;
  }

  .guide-bullets li::before {
    content: '';
    position: absolute;
    top: 0.68em;
    left: 2px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #a5624f;
  }

  .code-block {
    margin-top: 16px;
    overflow: hidden;
    border: 1px solid rgba(29, 28, 25, 0.72);
    border-radius: 17px;
    background: #1d1c19;
  }

  .code-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 40px;
    padding: 0 13px 0 16px;
    border-bottom: 1px solid rgba(255, 253, 248, 0.1);
    background: #26241f;
  }

  .code-label {
    min-width: 0;
    color: #d2c9ba;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  .copy-btn {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 4px;
    min-height: 28px;
    padding: 0 8px;
    border-radius: 8px;
    color: #ada394;
    font-size: 11.5px;
    font-weight: 600;
    transition:
      color 0.18s ease,
      background-color 0.18s ease;
  }

  .copy-btn:hover {
    background: rgba(255, 253, 248, 0.08);
    color: #fffaf1;
  }

  .copy-btn.copied {
    color: #a8d8c0;
  }

  .code-block pre {
    margin: 0;
    padding: 17px 18px 19px;
    overflow-x: auto;
    color: #f0eadf;
    font-family: var(--font-mono);
    font-size: 13px;
    line-height: 1.75;
    tab-size: 2;
    white-space: pre;
    scrollbar-color: #5e574c #1d1c19;
  }

  .code-block pre:focus-visible {
    outline-offset: -4px;
  }

  .guide-note {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    margin-top: 16px;
    padding: 14px 16px;
    border: 1px solid rgba(166, 106, 22, 0.16);
    border-radius: 16px;
    background: var(--yellow-soft);
  }

  .note-icon {
    flex: none;
    padding-top: 1px;
    color: #916015;
  }

  .guide-note strong {
    display: block;
    color: #6f4d14;
    font-size: 13.5px;
    font-weight: 800;
    line-height: 1.55;
  }

  .guide-note p {
    margin-top: 2px;
    color: #715b36;
    font-size: 14.5px;
    line-height: 1.7;
  }

  .guide-refs {
    margin-top: 38px;
    padding-top: 28px;
    border-top: 1px dashed var(--line-strong);
  }

  .refs-label {
    color: var(--accent-strong);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .guide-refs h2 {
    margin-top: 4px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 23px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }

  .guide-refs ul {
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 13px;
  }

  .guide-refs a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 12px 14px;
    border: 1px solid var(--line);
    border-radius: 14px;
    transition:
      border-color 0.18s ease,
      background-color 0.18s ease;
  }

  .guide-refs a:hover {
    border-color: var(--line-strong);
    background: var(--cream);
  }

  .guide-refs a > span {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .guide-refs strong {
    color: var(--ink);
    font-size: 14.5px;
    font-weight: 700;
    line-height: 1.5;
  }

  .guide-refs small {
    color: var(--muted);
    font-size: 12.5px;
    line-height: 1.55;
  }

  .guide-refs a > :global(svg) {
    flex: none;
    color: var(--muted);
  }

  .guide-source {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 26px;
    color: var(--muted-2);
    font-size: 11.5px;
    line-height: 1.6;
  }

  .guide-side {
    position: sticky;
    top: 20px;
    min-width: 0;
  }

  .task-card {
    padding: 21px 20px 19px;
    border: 1px solid var(--line);
    border-radius: 23px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .task-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .task-eyebrow {
    color: #916015;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.09em;
  }

  .task-head strong {
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
  }

  .task-card h2 {
    margin-top: 6px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 22px;
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.035em;
  }

  .task-lead {
    margin-top: 7px;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.65;
  }

  .task-bar {
    height: 6px;
    margin-top: 15px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(29, 28, 25, 0.09);
  }

  .task-bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--yellow);
    transition: width 0.25s ease;
  }

  .task-bar span.complete {
    background: var(--green);
  }

  .task-list {
    margin-top: 11px;
    border-top: 1px solid var(--line);
  }

  .task-label {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    min-height: 44px;
    padding: 9px 0;
    color: var(--ink-3);
    font-size: 14px;
    line-height: 1.65;
    cursor: pointer;
  }

  .task-label input {
    flex: none;
    width: 17px;
    height: 17px;
    margin: 2px 0 0;
    accent-color: var(--green);
    cursor: pointer;
  }

  .task-label:has(input:checked) span {
    color: var(--muted);
  }

  .task-complete {
    width: 100%;
    margin-top: 16px;
    min-height: 44px;
    font-size: 14px;
  }

  .task-hint {
    margin-top: 9px;
    color: var(--muted-2);
    font-size: 11.5px;
    line-height: 1.55;
    text-align: center;
  }

  .task-done {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    margin-top: 16px;
    padding: 13px;
    border: 1px solid rgba(35, 116, 87, 0.16);
    border-radius: 15px;
    background: var(--green-soft);
    color: var(--green);
  }

  .task-done :global(svg) {
    flex: none;
    margin-top: 1px;
  }

  .task-done strong {
    display: block;
    font-size: 13.5px;
    font-weight: 800;
    line-height: 1.5;
  }

  .task-done p {
    margin-top: 2px;
    color: #3f6e5b;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .done-link {
    width: 100%;
    margin-top: 10px;
  }

  .side-note {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin: 15px 8px 0;
    color: var(--muted-2);
    font-size: 11.5px;
    line-height: 1.6;
  }

  .guide-pager {
    display: flex;
    gap: 14px;
    margin-top: 20px;
  }

  .pager-link {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    padding: 13px 14px;
    border: 1px solid transparent;
    border-radius: 16px;
    transition:
      background-color 0.18s ease,
      border-color 0.18s ease;
  }

  .pager-link:hover {
    border-color: var(--line);
    background: rgba(255, 253, 248, 0.62);
  }

  .pager-link.next {
    align-items: flex-end;
    text-align: right;
  }

  .pager-dir {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--muted);
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .pager-title {
    max-width: 100%;
    overflow: hidden;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 17.5px;
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.03em;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 980px) {
    .guide-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .guide-side {
      position: static;
    }
  }

  @media (max-width: 700px) {
    .guide-view {
      padding-top: 22px;
      padding-bottom: 50px;
    }

    .guide-head {
      margin-bottom: 19px;
    }

    .goal-strip {
      padding: 15px 16px;
    }

    .guide-article {
      padding: 20px 17px 24px;
      border-radius: 22px;
    }

    .guide-section {
      margin-top: 28px;
      padding-top: 24px;
    }

    .code-block pre {
      padding: 15px 14px 17px;
      font-size: 12.5px;
    }

    .task-card {
      padding: 19px 17px 18px;
    }

    .guide-pager {
      flex-direction: column;
    }

    .pager-title {
      white-space: normal;
    }
  }
</style>
