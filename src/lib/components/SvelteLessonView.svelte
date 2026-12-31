<script>
  import { tick, untrack } from 'svelte';
  import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronLeft,
    ChevronRight,
    CircleAlert,
    CircleCheck,
    Clock,
    CodeXml,
    Eye,
    Lightbulb,
    Play,
    RotateCcw,
  } from 'lucide-svelte';
  import CodeEditor from './CodeEditor.svelte';
  import SveltePreview from './SveltePreview.svelte';
  import RichText from './RichText.svelte';
  import LessonDiagram from './LessonDiagram.svelte';
  import { evaluateSvelteLessonChecks } from '../utils/svelteValidation.js';
  import { verifySvelteFiles } from '../svelte/verify.js';

  let {
    lesson,
    initialDrafts = {},
    isCompleted = false,
    completedCount = 0,
    total = 0,
    previousLesson = null,
    nextLesson = null,
    onDraft = () => {},
    onComplete = () => {},
  } = $props();

  let files = $state(
    untrack(() =>
      lesson.files.map((file) => ({
        name: file.name,
        content: initialDrafts?.[file.name] ?? file.starter,
      })),
    ),
  );
  let activeFile = $state(untrack(() => lesson.files[0].name));
  let editorValue = $state(
    untrack(() => initialDrafts?.[lesson.files[0].name] ?? lesson.files[0].starter),
  );
  let previewPhase = $state('compiling');
  let attempt = $state(null);
  let hintCount = $state(0);
  let showSolution = $state(false);
  let checking = $state(false);

  let staticResults = $derived.by(() => evaluateSvelteLessonChecks(lesson, files));
  let compileCheck = $derived({
    id: 'svelte-compile',
    label: '코드가 오류 없이 컴파일되고 실행되는지',
    passed: previewPhase === 'ok',
  });
  let results = $derived([compileCheck, ...staticResults]);
  let passedCount = $derived(results.filter((result) => result.passed).length);
  let allPassed = $derived(results.length > 0 && passedCount === results.length);
  let goalPercent = $derived(results.length ? Math.round((passedCount / results.length) * 100) : 0);
  let failedAttempt = $derived(attempt ? attempt.checks.filter((result) => !result.passed) : []);
  let attemptPassed = $derived(Boolean(attempt) && failedAttempt.length === 0);
  let allCompleted = $derived(total > 0 && completedCount >= total);
  let hintsExhausted = $derived(hintCount >= lesson.hints.length);
  let lessonNumber = $derived(String(lesson.number).padStart(2, '0'));
  let previewStatusLabel = $derived(
    previewPhase === 'ok' ? '실행 중' : previewPhase === 'error' ? '오류' : '컴파일 중',
  );

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  async function revealElement(id) {
    await tick();
    const target = document.getElementById(id);
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (rect.top < 68 || rect.bottom > window.innerHeight - 8) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }

  function jumpToPractice() {
    const target = document.getElementById('practice');
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  function handlePreviewStatus(status) {
    if (status.phase) previewPhase = status.phase;
  }

  function handleEditorChange(nextValue) {
    editorValue = nextValue;
    const currentContent = files.find((file) => file.name === activeFile)?.content;
    // CodeMirror fires its update listener when we programmatically load a
    // solution or reset a file. In that case the file state is already up to
    // date and we must not trigger a second, redundant preview compile.
    if (nextValue === currentContent) return;
    files = files.map((file) =>
      file.name === activeFile ? { ...file, content: nextValue } : file,
    );
    attempt = null;
    previewPhase = 'compiling';
    onDraft(activeFile, nextValue);
  }

  function selectFile(name) {
    if (name === activeFile) return;
    activeFile = name;
    editorValue = files.find((file) => file.name === name)?.content ?? '';
  }

  function applyFiles(kind) {
    const nextFiles = lesson.files.map((file) => ({
      name: file.name,
      content: kind === 'solution' ? file.solution : file.starter,
    }));
    files = nextFiles;
    editorValue = nextFiles.find((file) => file.name === activeFile)?.content ?? nextFiles[0].content;
    attempt = null;
    previewPhase = 'compiling';
    for (const file of nextFiles) onDraft(file.name, file.content);
  }

  function resetCode() {
    applyFiles('starter');
    hintCount = 0;
    showSolution = false;
  }

  function showNextHint() {
    if (hintCount < lesson.hints.length) {
      hintCount += 1;
      void revealElement('hint-panel');
    }
  }

  function toggleSolution() {
    showSolution = !showSolution;
    if (showSolution) void revealElement('solution-panel');
  }

  function insertSolution() {
    applyFiles('solution');
    showSolution = false;
  }

  async function handleCheck() {
    if (checking) return;
    checking = true;

    const staticSnapshot = evaluateSvelteLessonChecks(lesson, files);
    const verified = await verifySvelteFiles(
      files.map((file) => ({ name: file.name, content: file.content })),
    );
    const checks = [
      {
        id: 'svelte-compile',
        label: '코드가 오류 없이 컴파일되고 실행되는지',
        passed: verified.ok,
      },
      ...staticSnapshot,
    ];

    attempt = { checks, compileError: verified.ok ? null : verified.error };
    if (checks.every((check) => check.passed)) onComplete();
    checking = false;
    void revealElement('attempt-result');
  }
</script>

<div class="lesson-view">
  <div class="lesson-top">
    <a class="back-home" href="#/">
      <ArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
      학습 홈
    </a>
    <span class="lesson-position">
      SVELTE LESSON <strong>{lessonNumber}</strong> <span>/ {String(total).padStart(2, '0')}</span>
    </span>
  </div>

  <header class="lesson-head">
    <div class="lesson-heading">
      <div class="lesson-kicker">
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
      <p class="lesson-subtitle">{lesson.subtitle}</p>
    </div>

    <div class="lesson-meta">
      <span class="meta-chip">
        <Clock size={14} strokeWidth={2} aria-hidden="true" />
        {lesson.duration}
      </span>
      <span class="meta-chip">
        <CodeXml size={14} strokeWidth={2} aria-hidden="true" />
        Svelte 5
      </span>
      {#if isCompleted}
        <span class="meta-chip meta-done">
          <CircleCheck size={14} strokeWidth={2.3} aria-hidden="true" />
          완료한 레슨
        </span>
      {/if}
    </div>
  </header>

  <div class="lesson-brief-grid">
    <article class="concept-card">
      <p class="card-kicker"><span class="kicker-bar" aria-hidden="true"></span>개념</p>
      <h2 class="idea-title">{lesson.idea.title}</h2>

      {#each lesson.idea.text as paragraph}
        <p class="concept-p"><RichText text={paragraph} /></p>
      {/each}

      <div class={['idea-visuals', !lesson.idea.diagram && 'single']}>
        <div class="snippet-panel">
          <div class="snippet-bar">
            <span class="snippet-lang">SVELTE</span>
            <span class="snippet-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          </div>
          <pre class="snippet-code"><code>{lesson.idea.snippet}</code></pre>
          <p class="snippet-caption"><RichText text={lesson.idea.caption} /></p>
        </div>

        {#if lesson.idea.diagram}
          <div class="diagram-panel">
            <LessonDiagram type={lesson.idea.diagram} />
          </div>
        {/if}
      </div>

      {#if lesson.tip}
        <div class="concept-tip">
          <span class="tip-icon" aria-hidden="true"><Lightbulb size={15} strokeWidth={2} /></span>
          <p>
            <strong>기억할 팁</strong>
            <RichText text={lesson.tip} />
          </p>
        </div>
      {/if}
    </article>

    <aside class="mission-card" aria-labelledby="mission-title">
      <p class="card-kicker card-kicker-mission">
        <span class="kicker-bar" aria-hidden="true"></span>이번 레슨의 목표
      </p>
      <h2 id="mission-title" class="mission-title">직접 만들고, 확인해요</h2>
      <p class="mission-p"><RichText text={lesson.mission} /></p>

      <div class="goal-progress">
        <div class="goal-progress-label">
          <span>{allPassed ? '모든 목표를 충족했어요!' : '실시간 체크'}</span>
          <strong>{passedCount} / {results.length}</strong>
        </div>
        <div
          class="goal-bar"
          role="progressbar"
          aria-label="이번 레슨 목표 달성률"
          aria-valuemin="0"
          aria-valuemax={results.length}
          aria-valuenow={passedCount}
        >
          <span class={{ complete: allPassed }} style={`width: ${goalPercent}%`}></span>
        </div>
      </div>

      <ul class="goal-list">
        {#each results as result (result.id)}
          <li class={{ passed: result.passed }}>
            <span class="goal-mark" aria-hidden="true">
              {#if result.passed}<Check size={13} strokeWidth={2.9} />{/if}
            </span>
            <span class="goal-label"><RichText text={result.label} /></span>
            <span class="sr-only">{result.passed ? '충족' : '미충족'}</span>
          </li>
        {/each}
      </ul>

      <button class="jump-btn" type="button" onclick={jumpToPractice}>
        직접 만들어 보러 가기
        <span class="jump-icon" aria-hidden="true"><ArrowRight size={16} strokeWidth={2.2} /></span>
      </button>
    </aside>
  </div>

  <section class="workbench" id="practice" aria-labelledby="practice-title">
    <div class="workbench-head">
      <div class="wb-kicker">
        <span class="step-chip">02</span>
        <span>PRACTICE</span>
      </div>
      <h2 id="practice-title">직접 만들어 보세요</h2>
      <p>왼쪽 에디터에서 코드를 고치면 오른쪽 실행 결과가 바로 바뀌어요.</p>
    </div>

    <div class="workbench-grid">
      <div class="editor-panel">
        <div class="editor-bar">
          <div class="file-tabs" role="group" aria-label="편집할 파일 선택">
            {#each files as file (file.name)}
              <button
                class={['file-tab', activeFile === file.name && 'active']}
                type="button"
                aria-pressed={activeFile === file.name}
                onclick={() => selectFile(file.name)}
              >
                <span class="file-dot" aria-hidden="true"></span>
                {file.name}
              </button>
            {/each}
          </div>
          <button class="reset-btn" type="button" onclick={resetCode} title="코드를 처음 상태로 되돌리기">
            <RotateCcw size={14} strokeWidth={2.1} aria-hidden="true" />
            초기화
          </button>
        </div>
        <div class="editor-body">
          {#key activeFile}
            <CodeEditor
              bind:value={editorValue}
              language="svelte"
              onchange={handleEditorChange}
              ariaLabel={`${activeFile} 코드 입력`}
            />
          {/key}
        </div>
      </div>

      <section class="svelte-preview-panel" aria-label="Svelte 실행 결과">
        <div class="preview-bar">
          <div class="preview-title">
            <span class="live-dot" aria-hidden="true"></span>
            <span>실행 결과</span>
            <span class="live-tag">SVELTE 5</span>
          </div>
          <span class={['preview-status', `is-${previewPhase}`]}>
            <span class="status-dot" aria-hidden="true"></span>
            {previewStatusLabel}
          </span>
        </div>
        <div class="preview-body">
          <SveltePreview {files} onstatus={handlePreviewStatus} />
        </div>
      </section>
    </div>

    <div class="workbench-actions">
      <div class="action-summary" aria-live="polite">
        <span class="action-dots" aria-hidden="true">
          {#each results as result (result.id)}
            <i class={{ on: result.passed }}></i>
          {/each}
        </span>
        <span>
          {#if allPassed}
            모든 목표를 충족했어요. 확인 버튼을 눌러 완료하세요.
          {:else}
            목표 {results.length}개 중 {passedCount}개 충족
          {/if}
        </span>
      </div>

      <div class="action-buttons">
        <button
          class="action-btn"
          type="button"
          onclick={showNextHint}
          disabled={hintsExhausted}
          title={hintsExhausted ? '모든 힌트를 확인했어요' : '힌트를 하나씩 확인해요'}
        >
          <Lightbulb size={15} strokeWidth={2} aria-hidden="true" />
          {#if hintCount === 0}
            힌트 보기
          {:else if hintsExhausted}
            힌트 모두 봤어요
          {:else}
            힌트 더 보기 ({hintCount}/{lesson.hints.length})
          {/if}
        </button>

        <button
          class={['action-btn', showSolution && 'active']}
          type="button"
          aria-expanded={showSolution}
          aria-controls="solution-panel"
          onclick={toggleSolution}
        >
          <Eye size={15} strokeWidth={2} aria-hidden="true" />
          {showSolution ? '정답 닫기' : '정답 보기'}
        </button>

        <button class="btn btn-accent check-btn" type="button" onclick={handleCheck} disabled={checking}>
          <Play size={15} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
          {checking ? '확인 중…' : '확인하기'}
        </button>
      </div>
    </div>

    {#if attempt}
      <div
        id="attempt-result"
        class={['attempt', attemptPassed ? 'success' : 'fail']}
        role="status"
        aria-live="polite"
      >
        <span class="attempt-icon" aria-hidden="true">
          {#if attemptPassed}
            <CircleCheck size={23} strokeWidth={2.2} />
          {:else}
            <CircleAlert size={22} strokeWidth={2.2} />
          {/if}
        </span>

        <div class="attempt-copy">
          {#if attemptPassed}
            <h3>
              {#if allCompleted}
                {total}개의 조각을 모두 모았어요!
              {:else}
                좋아요, 레슨 완료!
              {/if}
            </h3>
            <p>
              {#if allCompleted}
                Svelte 트랙을 모두 완주했어요. 이제 배운 조각을 모아 나만의 앱을 만들어 볼 차례예요.
              {:else if nextLesson}
                이제 다음 조각으로 넘어갈 준비가 됐어요. 궁금한 점이 있다면 정답 코드와 내 코드를 비교해 보세요.
              {:else}
                이 레슨을 완료했어요. 아직 연습하지 않은 레슨이 있다면 커리큘럼에서 이어서 골라 보세요.
              {/if}
            </p>
          {:else}
            <h3>아직 {failedAttempt.length}개의 목표가 남아 있어요.</h3>
            <p>에디터를 고치고 다시 확인해 보세요. 목표 체크는 입력하는 동안 실시간으로 업데이트돼요.</p>
            {#if attempt.compileError}
              <p class="compile-detail">
                {attempt.compileError.file ? `${attempt.compileError.file}: ` : ''}{attempt.compileError.message}
              </p>
            {/if}
            <ul class="failed-list">
              {#each failedAttempt as result (result.id)}
                <li><RichText text={result.label} /></li>
              {/each}
            </ul>
          {/if}
        </div>

        {#if attemptPassed}
          {#if allCompleted}
            <a class="btn btn-primary btn-sm attempt-link" href="#/progress">
              학습 기록 보기
              <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          {:else if nextLesson}
            <a class="btn btn-primary btn-sm attempt-link" href={`#/lesson/${nextLesson.id}`}>
              다음 레슨
              <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          {:else}
            <a class="btn btn-primary btn-sm attempt-link" href="#/">
              남은 레슨 보기
              <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          {/if}
        {/if}
      </div>
    {/if}

    {#if hintCount > 0}
      <div class="support-panel hint-panel" id="hint-panel">
        <div class="support-head">
          <span class="support-title">
            <Lightbulb size={15} strokeWidth={2} aria-hidden="true" />
            힌트
            <small>{hintCount} / {lesson.hints.length}</small>
          </span>
        </div>
        <ol class="hint-list">
          {#each lesson.hints.slice(0, hintCount) as hint, index}
            <li>
              <span class="hint-num">{index + 1}</span>
              <p><RichText text={hint} /></p>
            </li>
          {/each}
        </ol>
      </div>
    {/if}

    {#if showSolution}
      <div class="support-panel solution-panel" id="solution-panel">
        <div class="support-head solution-head">
          <div>
            <span class="solution-kicker">SOLUTION</span>
            <span class="support-title solution-title">정답 코드</span>
          </div>
          <button class="btn btn-accent btn-sm" type="button" onclick={insertSolution}>
            <CodeXml size={15} strokeWidth={2} aria-hidden="true" />
            에디터에 넣기
          </button>
        </div>
        <p class="solution-note">먼저 직접 만들어 본 뒤, 내 코드와 비교하며 읽어 보세요.</p>
        {#each lesson.files as file (file.name)}
          <div class="solution-file">
            <div class="solution-file-head">
              <CodeXml size={13} strokeWidth={2} aria-hidden="true" />
              {file.name}
            </div>
            <pre class="solution-code"><code>{file.solution}</code></pre>
          </div>
        {/each}
      </div>
    {/if}
  </section>

  <nav class="lesson-pager" aria-label="레슨 이동">
    {#if previousLesson}
      <a class="pager-link prev" href={`#/lesson/${previousLesson.id}`}>
        <span class="pager-dir">
          <ChevronLeft size={15} strokeWidth={2.2} aria-hidden="true" />
          이전 레슨
        </span>
        <span class="pager-title">{previousLesson.title}</span>
      </a>
    {:else}
      <span class="pager-spacer" aria-hidden="true"></span>
    {/if}

    {#if nextLesson}
      <a class="pager-link next" href={`#/lesson/${nextLesson.id}`}>
        <span class="pager-dir">
          다음 레슨
          <ChevronRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span class="pager-title">{nextLesson.title}</span>
      </a>
    {:else}
      <a class="pager-link next" href="#/progress">
        <span class="pager-dir">
          Svelte 트랙 완주하기
          <ChevronRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span class="pager-title">학습 기록 확인하기</span>
      </a>
    {/if}
  </nav>
</div>

<style>
  .lesson-view {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 28px clamp(20px, 4vw, 44px) 68px;
  }

  .lesson-top {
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

  .lesson-position {
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    white-space: nowrap;
  }

  .lesson-position strong {
    color: var(--ink);
    font-weight: 700;
  }

  .lesson-position span {
    color: var(--muted-2);
  }

  .lesson-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 22px;
    flex-wrap: wrap;
    margin-bottom: 26px;
  }

  .lesson-heading {
    min-width: 0;
    max-width: 840px;
  }

  .lesson-kicker {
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

  .lesson-head h1 {
    font-family: var(--font-serif);
    font-size: clamp(33px, 4.3vw, 53px);
    font-weight: 800;
    line-height: 1.22;
    letter-spacing: -0.055em;
    color: var(--ink);
  }

  .lesson-subtitle {
    max-width: 740px;
    margin-top: 11px;
    color: var(--muted);
    font-size: clamp(15px, 1.4vw, 17.5px);
    line-height: 1.65;
  }

  .lesson-meta {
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

  .lesson-brief-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 330px;
    align-items: start;
    gap: 16px;
  }

  .concept-card,
  .mission-card {
    min-width: 0;
    border-radius: 26px;
  }

  .concept-card {
    padding: clamp(21px, 2.7vw, 32px);
    border: 1px solid var(--line);
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .card-kicker {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--accent-strong);
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.1em;
    line-height: 1.2;
  }

  .card-kicker-mission {
    color: #916015;
  }

  .kicker-bar {
    flex: none;
    width: 16px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
  }

  .idea-title {
    margin-top: 10px;
    font-family: var(--font-serif);
    font-size: clamp(24px, 2.3vw, 30px);
    font-weight: 800;
    line-height: 1.38;
    letter-spacing: -0.04em;
    color: var(--ink);
  }

  .concept-p {
    margin-top: 12px;
    color: var(--ink-3);
    font-size: 14.5px;
    line-height: 1.82;
    word-break: keep-all;
  }

  .idea-visuals {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    align-items: stretch;
    gap: 12px;
    margin-top: 20px;
  }

  .idea-visuals.single {
    grid-template-columns: minmax(0, 1fr);
  }

  .snippet-panel {
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 12px 14px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    background: #1c1b18;
    color: #f8f2e8;
  }

  .snippet-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 9px;
  }

  .snippet-lang {
    padding: 2px 7px;
    border-radius: 6px;
    background: rgba(255, 101, 66, 0.18);
    color: #ffb39b;
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
  }

  .snippet-dots {
    display: flex;
    gap: 4px;
  }

  .snippet-dots i {
    display: block;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: rgba(255, 253, 248, 0.18);
  }

  .snippet-code {
    margin: 0;
    overflow-x: auto;
    color: #f3d994;
    font-family: var(--font-mono);
    font-size: 12.5px;
    line-height: 1.75;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    tab-size: 2;
  }

  .snippet-code code {
    font-family: inherit;
  }

  .snippet-caption {
    margin-top: auto;
    padding-top: 10px;
    color: rgba(255, 253, 248, 0.54);
    font-size: 11.5px;
    line-height: 1.55;
  }

  .snippet-caption :global(code) {
    border-color: rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.08);
    color: #f3d994;
  }

  .diagram-panel {
    display: flex;
    min-width: 0;
    padding: 8px 14px;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: #f8f3e8;
  }

  .concept-tip {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-top: 18px;
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--paper);
    color: var(--muted);
    font-size: 12.5px;
    line-height: 1.65;
  }

  .tip-icon {
    display: grid;
    flex: none;
    place-items: center;
    width: 26px;
    height: 26px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--white);
    color: var(--accent-strong);
  }

  .concept-tip strong {
    display: block;
    margin-bottom: 2px;
    color: var(--ink);
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .mission-card {
    padding: 23px 21px 20px;
    border: 1px solid rgba(179, 123, 35, 0.22);
    background: #fff8e8;
  }

  .mission-title {
    margin-top: 10px;
    font-family: var(--font-serif);
    font-size: 24px;
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.04em;
  }

  .mission-p {
    margin-top: 9px;
    color: #5d5344;
    font-size: 13.5px;
    line-height: 1.7;
  }

  .goal-progress {
    margin-top: 17px;
  }

  .goal-progress-label {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    color: var(--muted);
    font-size: 11.5px;
    font-weight: 700;
  }

  .goal-progress-label strong {
    color: #7e5518;
    font-family: var(--font-mono);
    font-size: 11.5px;
    font-weight: 600;
  }

  .goal-bar {
    height: 5px;
    margin-top: 7px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(29, 28, 25, 0.09);
  }

  .goal-bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: #d69837;
    transition: width 0.3s ease, background-color 0.3s ease;
  }

  .goal-bar span.complete {
    background: var(--green);
  }

  .goal-list {
    display: grid;
    gap: 9px;
    margin-top: 15px;
  }

  .goal-list li {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    color: var(--ink-3);
    font-size: 13px;
    line-height: 1.55;
    transition: color 0.18s ease;
  }

  .goal-mark {
    display: grid;
    flex: none;
    place-items: center;
    width: 18px;
    height: 18px;
    margin-top: 1px;
    border: 1.5px solid rgba(29, 28, 25, 0.22);
    border-radius: 50%;
    background: rgba(255, 253, 248, 0.7);
    color: #fffaf2;
    transition: background-color 0.18s ease, border-color 0.18s ease;
  }

  .goal-list li.passed {
    color: var(--ink);
  }

  .goal-list li.passed .goal-mark {
    border-color: var(--green);
    background: var(--green);
  }

  .goal-label {
    min-width: 0;
  }

  .jump-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 42px;
    margin-top: 16px;
    padding: 0 14px;
    border: 1.5px solid rgba(29, 28, 25, 0.16);
    border-radius: 12px;
    background: rgba(255, 253, 248, 0.62);
    color: var(--ink);
    font-size: 13px;
    font-weight: 700;
    transition: background-color 0.18s ease, border-color 0.18s ease;
  }

  .jump-btn:hover {
    border-color: var(--ink);
    background: var(--white);
  }

  .jump-icon {
    display: grid;
    place-items: center;
    transform: rotate(90deg);
  }

  .workbench {
    margin-top: 22px;
    padding: clamp(16px, 2.2vw, 24px);
    border: 1px solid var(--line);
    border-radius: 28px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
    scroll-margin-top: 76px;
  }

  .wb-kicker {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--accent-strong);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    line-height: 1.2;
  }

  .step-chip {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    background: var(--ink);
    color: var(--paper);
    font-family: var(--font-mono);
    font-size: 10.5px;
    letter-spacing: 0;
  }

  .workbench-head h2 {
    margin-top: 9px;
    font-family: var(--font-serif);
    font-size: clamp(26px, 2.6vw, 33px);
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.045em;
  }

  .workbench-head p {
    margin-top: 6px;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.65;
  }

  .workbench-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
    align-items: stretch;
    gap: 14px;
    margin-top: 19px;
  }

  .editor-panel,
  .svelte-preview-panel {
    display: flex;
    flex-direction: column;
    height: 540px;
    min-width: 0;
    overflow: hidden;
    border-radius: 18px;
  }

  .editor-panel {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #1c1b18;
  }

  .svelte-preview-panel {
    border: 1px solid var(--line);
    background: var(--white);
  }

  .editor-bar,
  .preview-bar {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 52px;
    padding: 0 10px 0 12px;
    border-bottom: 1px solid var(--line);
    background: var(--cream);
  }

  .file-tabs {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 4px;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .file-tabs::-webkit-scrollbar {
    display: none;
  }

  .file-tab {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    padding: 0 10px;
    border-radius: 9px;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .file-tab:hover {
    background: rgba(29, 28, 25, 0.06);
    color: var(--ink);
  }

  .file-dot {
    flex: none;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #c8bfb2;
  }

  .file-tab.active {
    background: var(--ink);
    color: #fff8eb;
  }

  .file-tab.active .file-dot {
    background: var(--accent);
  }

  .reset-btn {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 5px;
    min-height: 30px;
    padding: 0 9px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 700;
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .reset-btn:hover {
    background: rgba(29, 28, 25, 0.06);
    color: var(--ink);
  }

  .editor-body,
  .preview-body {
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  .preview-bar {
    padding: 0 14px 0 16px;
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

  .preview-status {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 0 9px;
    border-radius: 999px;
    background: rgba(29, 28, 25, 0.05);
    color: var(--muted);
    font-size: 11.5px;
    font-weight: 700;
    white-space: nowrap;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #b9b1a5;
  }

  .preview-status.is-ok {
    background: var(--green-soft);
    color: var(--green);
  }

  .preview-status.is-ok .status-dot {
    background: var(--green);
  }

  .preview-status.is-error {
    background: var(--red-soft);
    color: var(--red);
  }

  .preview-status.is-error .status-dot {
    background: var(--red);
  }

  .preview-status.is-compiling .status-dot {
    background: #c98924;
    animation: status-pulse 0.8s ease-in-out infinite alternate;
  }

  .workbench-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 18px;
    margin-top: 14px;
  }

  .action-summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    color: var(--muted);
    font-size: 12.5px;
    font-weight: 600;
    line-height: 1.5;
  }

  .action-dots {
    display: flex;
    flex: none;
    gap: 4px;
  }

  .action-dots i {
    display: block;
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: rgba(29, 28, 25, 0.14);
    transition: background-color 0.2s ease;
  }

  .action-dots i.on {
    background: var(--green);
  }

  .action-buttons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 7px;
    margin-left: auto;
  }

  .action-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 38px;
    padding: 0 13px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--white);
    color: var(--ink-3);
    font-size: 12.5px;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
  }

  .action-btn:hover:not(:disabled) {
    border-color: var(--ink);
    background: var(--paper);
    color: var(--ink);
  }

  .action-btn.active {
    border-color: rgba(255, 101, 66, 0.45);
    background: var(--accent-soft);
    color: #8f3c27;
  }

  .action-btn:disabled {
    opacity: 0.48;
  }

  .check-btn {
    min-height: 42px;
    padding: 0 22px;
    font-size: 14.5px;
  }

  .attempt {
    display: flex;
    align-items: flex-start;
    gap: 13px;
    margin-top: 14px;
    padding: 17px 18px;
    border: 1px solid;
    border-radius: 20px;
    scroll-margin-top: 80px;
    animation: panel-in 0.28s ease both;
  }

  .attempt.success {
    border-color: rgba(35, 116, 87, 0.24);
    background: #eef8f2;
  }

  .attempt.fail {
    border-color: rgba(185, 58, 44, 0.2);
    background: #fff4ed;
  }

  .attempt-icon {
    display: grid;
    flex: none;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1px solid currentColor;
    border-radius: 50%;
    background: rgba(255, 253, 248, 0.8);
  }

  .attempt.success .attempt-icon {
    color: var(--green);
  }

  .attempt.fail .attempt-icon {
    color: var(--red);
  }

  .attempt-copy {
    flex: 1;
    min-width: 0;
  }

  .attempt-copy h3 {
    font-family: var(--font-serif);
    font-size: 21px;
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.035em;
    color: var(--ink);
  }

  .attempt-copy p {
    margin-top: 4px;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.65;
  }

  .compile-detail {
    margin-top: 8px !important;
    padding: 9px 10px;
    border-radius: 9px;
    background: rgba(255, 253, 248, 0.72);
    color: #7d2e21 !important;
    font-family: var(--font-mono);
    font-size: 11.5px !important;
    overflow-wrap: anywhere;
  }

  .failed-list {
    display: grid;
    gap: 5px;
    margin-top: 10px;
  }

  .failed-list li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    color: var(--ink-3);
    font-size: 12.5px;
    line-height: 1.6;
  }

  .failed-list li::before {
    content: '';
    flex: none;
    width: 5px;
    height: 5px;
    margin-top: 7px;
    border-radius: 50%;
    background: var(--red);
  }

  .attempt-link {
    flex: none;
    align-self: center;
  }

  .support-panel {
    margin-top: 14px;
    padding: 15px 17px 16px;
    border: 1px dashed var(--line-strong);
    border-radius: 18px;
    background: var(--paper);
    scroll-margin-top: 80px;
    animation: panel-in 0.28s ease both;
  }

  .support-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .support-title {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--ink);
    font-size: 13px;
    font-weight: 800;
  }

  .support-title small {
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
  }

  .hint-panel {
    border-color: rgba(179, 123, 35, 0.28);
    background: #fbf5e7;
  }

  .hint-panel .support-title :global(svg) {
    color: #a66a16;
  }

  .hint-list {
    display: grid;
    gap: 10px;
    margin-top: 11px;
  }

  .hint-list li {
    display: flex;
    align-items: flex-start;
    gap: 9px;
  }

  .hint-num {
    display: grid;
    flex: none;
    place-items: center;
    width: 19px;
    height: 19px;
    margin-top: 1px;
    border-radius: 50%;
    background: #efdfb9;
    color: #7b551b;
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 700;
  }

  .hint-list p {
    min-width: 0;
    color: #5a4b32;
    font-size: 13px;
    line-height: 1.7;
    overflow-wrap: anywhere;
  }

  .solution-panel {
    border-style: solid;
    border-color: rgba(255, 255, 255, 0.08);
    background: #1c1b18;
    color: #f8f2e8;
  }

  .solution-head {
    align-items: flex-start;
  }

  .solution-kicker {
    display: block;
    margin-bottom: 3px;
    color: #ffb39b;
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.1em;
  }

  .solution-title {
    color: #fffaf1;
    font-family: var(--font-serif);
    font-size: 21px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }

  .solution-note {
    margin-top: 6px;
    color: rgba(255, 253, 248, 0.5);
    font-size: 12px;
    line-height: 1.6;
  }

  .solution-file {
    margin-top: 13px;
  }

  .solution-file-head {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #ffb39b;
    font-family: var(--font-mono);
    font-size: 11.5px;
    font-weight: 600;
  }

  .solution-code {
    margin: 7px 0 0;
    padding: 14px 15px;
    overflow-x: auto;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.04);
    color: #f3d994;
    font-family: var(--font-mono);
    font-size: 12.5px;
    line-height: 1.75;
    tab-size: 2;
  }

  .solution-code code {
    font-family: inherit;
  }

  .lesson-pager {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 14px;
    margin-top: 20px;
  }

  .pager-link {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    padding: 13px 14px;
    border: 1px solid transparent;
    border-radius: 16px;
    transition: background-color 0.18s ease, border-color 0.18s ease;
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

  @keyframes panel-in {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes status-pulse {
    from {
      opacity: 0.35;
    }
    to {
      opacity: 1;
    }
  }

  @media (max-width: 1000px) {
    .workbench-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .editor-panel {
      height: 500px;
    }

    .svelte-preview-panel {
      height: 460px;
    }
  }

  @media (max-width: 960px) {
    .lesson-brief-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .mission-card {
      padding: 22px;
    }

    .goal-list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 20px;
    }
  }

  @media (max-width: 700px) {
    .lesson-head {
      margin-bottom: 22px;
    }

    .lesson-view {
      padding-top: 22px;
      padding-bottom: 50px;
    }

    .idea-visuals {
      grid-template-columns: minmax(0, 1fr);
    }

    .diagram-panel {
      min-height: 160px;
    }

    .goal-list {
      grid-template-columns: minmax(0, 1fr);
    }

    .workbench {
      border-radius: 22px;
    }

    .workbench-actions {
      align-items: flex-start;
      flex-direction: column;
    }

    .action-buttons {
      width: 100%;
      justify-content: flex-start;
      margin-left: 0;
    }

    .check-btn {
      flex: 1 1 100%;
      order: 3;
      min-height: 46px;
    }

    .attempt {
      flex-wrap: wrap;
    }

    .attempt-copy {
      flex-basis: calc(100% - 55px);
    }

    .attempt-link {
      width: 100%;
      min-height: 44px;
    }

    .lesson-pager {
      grid-template-columns: minmax(0, 1fr);
      gap: 4px;
    }

    .pager-spacer {
      display: none;
    }

    .pager-link.next {
      align-items: flex-start;
      text-align: left;
    }

    .pager-title {
      white-space: normal;
    }
  }

  @media (max-width: 480px) {
    .lesson-top {
      margin-bottom: 18px;
    }

    .lesson-head h1 {
      font-size: clamp(30px, 9.5vw, 40px);
    }

    .lesson-meta {
      padding-bottom: 0;
    }

    .concept-card {
      border-radius: 22px;
      padding: 20px 17px;
    }

    .mission-card {
      border-radius: 22px;
      padding: 20px 18px;
    }

    .workbench {
      padding: 14px 12px 16px;
    }

    .editor-panel {
      height: 450px;
    }

    .svelte-preview-panel {
      height: 420px;
    }

    .editor-bar,
    .preview-bar {
      padding-left: 8px;
      padding-right: 8px;
    }

    .live-tag {
      display: none;
    }

    .action-buttons {
      gap: 6px;
    }

    .action-btn {
      flex: 1 1 auto;
    }

    .solution-head {
      align-items: flex-start;
      flex-direction: column;
    }

    .solution-head .btn {
      width: 100%;
    }

    .support-panel {
      padding: 14px;
    }
  }
</style>
