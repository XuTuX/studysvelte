<script>
  import {
    ArrowRight,
    BookOpen,
    ChevronRight,
    CircleCheck,
    Sparkles,
    Trash2,
  } from 'lucide-svelte';
  import ConfirmDialog from './ConfirmDialog.svelte';
  import TrackTabs from './TrackTabs.svelte';

  let {
    completed = {},
    tracks = [],
    activeTrack,
    activeTrackId = '',
    onTrackChange = () => {},
    onReset = () => {},
  } = $props();

  let confirmOpen = $state(false);

  let track = $derived(
    activeTrack ?? tracks.find((item) => item.id === activeTrackId) ?? tracks[0],
  );
  let lessons = $derived(track?.lessons ?? []);
  let curriculum = $derived(track?.chapters ?? []);
  let totalLessons = $derived(track?.totalLessons ?? 0);
  let unit = $derived(track?.unit ?? '레슨');
  let isGuide = $derived(track?.id === 'china');
  let completedCount = $derived(
    lessons.reduce((count, lesson) => count + (completed[lesson.id] ? 1 : 0), 0),
  );
  let progressPercent = $derived(
    totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0,
  );
  let remaining = $derived(totalLessons - completedCount);
  let resumeLesson = $derived(lessons.find((lesson) => !completed[lesson.id]) ?? lessons[0]);
  let chapterProgress = $derived(
    curriculum.map((chapter) => {
      const done = chapter.lessons.filter((lesson) => completed[lesson.id]).length;
      return {
        ...chapter,
        done,
        total: chapter.lessons.length,
        percent: Math.round((done / chapter.lessons.length) * 100),
      };
    }),
  );
  let completedChapters = $derived(
    chapterProgress.filter((chapter) => chapter.done === chapter.total).length,
  );
  let recentLessons = $derived(
    lessons
      .filter((lesson) => completed[lesson.id])
      .sort((a, b) => new Date(completed[b.id]).getTime() - new Date(completed[a.id]).getTime()),
  );

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }

  function handleReset() {
    onReset();
    confirmOpen = false;
  }
</script>

<div class="progress-view">
  <header class="progress-head">
    <div class="progress-head-copy">
      <p class="eyebrow">My progress</p>
      <h1>{isGuide ? '출시까지 얼마나 왔는지 확인해 보세요.' : '쌓인 조각을 확인해 보세요.'}</h1>
      <p class="progress-lead">
        {track?.name} 트랙에서 {isGuide ? '완료한 단계와' : '완료한 레슨과'} 최근 기록은 이 브라우저에 저장돼요. 아직 비어 있어도
        괜찮아요. {isGuide ? '첫 단계를 마치면' : '첫 조각을 얹으면'} 여기부터 차곡차곡 쌓이기
        시작해요.
      </p>
    </div>

    <div
      class="progress-ring"
      style={`--progress-angle: ${progressPercent * 3.6}deg;`}
      role="img"
      aria-label={`${track?.name ?? ''} 트랙 진행률 ${progressPercent}%, ${totalLessons}개 ${unit} 중 ${completedCount}개 완료`}
    >
      <div class="ring-center">
        <strong>{progressPercent}<small>%</small></strong>
        <span>{completedCount} / {totalLessons} 완료</span>
      </div>
    </div>
  </header>

  <div class="progress-track-bar">
    <span class="progress-track-label">학습 트랙</span>
    <TrackTabs
      {tracks}
      {activeTrackId}
      ariaLabel="학습 기록 트랙 선택"
      onChange={onTrackChange}
    />
  </div>

  <div class="stat-grid">
    <div class="stat-card">
      <span class="stat-label">완료한 {unit}</span>
      <strong>{completedCount}<small>개</small></strong>
      <p>전체 {totalLessons}개 중</p>
    </div>
    <div class="stat-card">
      <span class="stat-label">학습한 챕터</span>
      <strong>{completedChapters}<small>개</small></strong>
      <p>전체 {curriculum.length}개 중</p>
    </div>
    <div class="stat-card">
      <span class="stat-label">남은 {unit}</span>
      <strong>{remaining}<small>개</small></strong>
      <p>
        {remaining === 0
          ? isGuide
            ? '모든 단계를 마쳤어요'
            : '모든 레슨을 마쳤어요'
          : isGuide
            ? '한 단계씩 이어 가요'
            : '한 조각씩 이어 가요'}
      </p>
    </div>
  </div>

  <div class="progress-grid">
    <section class="panel journey-panel" aria-labelledby="journey-title">
      <div class="panel-heading">
        <span class="panel-eyebrow">JOURNEY</span>
        <h2 id="journey-title">챕터별 진행</h2>
      </div>

      <div class="journey-list">
        {#each chapterProgress as chapter (chapter.id)}
          <div class="cp-item">
            <div class="cp-head">
              <div class="cp-title">
                <span class="cp-num" style={`color: ${chapter.color};`}>{chapter.number}</span>
                <strong>{chapter.title}</strong>
              </div>
              <span class="cp-count">{chapter.done} / {chapter.total}</span>
            </div>

            <div
              class="cp-bar"
              role="progressbar"
              aria-label={`${chapter.title} 진행률`}
              aria-valuemin="0"
              aria-valuemax={chapter.total}
              aria-valuenow={chapter.done}
            >
              <span style={`width: ${chapter.percent}%; background: ${chapter.color};`}></span>
            </div>

            <div class="cp-lessons">
              {#each chapter.lessons as lesson (lesson.id)}
                {const isDone = $derived(Boolean(completed[lesson.id]))}
                <a
                  class={['cp-link', isDone && 'done']}
                  href={`#/lesson/${lesson.id}`}
                  aria-label={`${lesson.number}${isGuide ? '단계' : '번 레슨'} ${lesson.title}${isDone ? ', 완료' : ', 미완료'}`}
                >
                  {#if isDone}
                    <CircleCheck size={14} strokeWidth={2.3} aria-hidden="true" />
                  {:else}
                    <span class="cp-open-dot" aria-hidden="true"></span>
                  {/if}
                  <span>{lesson.title}</span>
                </a>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </section>

    <aside class="panel recent-panel" aria-labelledby="recent-title">
      <div class="panel-heading">
        <span class="panel-eyebrow">RECENT</span>
        <h2 id="recent-title">
          {recentLessons.length
            ? `최근 완료한 ${unit}`
            : isGuide
              ? '아직 완료한 단계가 없어요'
              : '아직 완료한 레슨이 없어요'}
        </h2>
      </div>

      {#if recentLessons.length > 0}
        <ol class="recent-list">
          {#each recentLessons.slice(0, 6) as lesson (lesson.id)}
            <li>
              <a class="recent-item" href={`#/lesson/${lesson.id}`}>
                <span
                  class="recent-num"
                  style={`background: ${lesson.chapterSoft}; color: ${lesson.chapterColor};`}
                  aria-hidden="true"
                >
                  {String(lesson.number).padStart(2, '0')}
                </span>
                <span class="recent-copy">
                  <strong>{lesson.title}</strong>
                  <small>{formatDate(completed[lesson.id])}</small>
                </span>
                <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
          {/each}
        </ol>

        {#if completedCount === totalLessons && totalLessons > 0}
          <div class="all-done">
            <Sparkles size={17} strokeWidth={1.9} aria-hidden="true" />
            <p>
              <strong>{track?.name} 트랙을 모두 완주했어요!</strong>
              {isGuide
                ? ' 이제 실제로 출국 전에 배포해 보세요.'
                : ' 이제 직접 작은 페이지를 만들어 보세요.'}
            </p>
          </div>
        {/if}
      {:else}
        <div class="recent-empty">
          <span class="empty-orbit" aria-hidden="true"><BookOpen size={25} strokeWidth={1.8} /></span>
          <h3>{isGuide ? '첫 단계를 기다리고 있어요' : '첫 조각을 기다리고 있어요'}</h3>
          <p>
            {isGuide ? '첫 단계를 마치면' : '첫 레슨을 마치면'} 완료한 날짜와 함께 이곳에
            기록돼요.
          </p>
          <a class="btn btn-primary btn-sm" href={`#/lesson/${resumeLesson.id}`}>
            첫 {unit} 시작하기
            <ArrowRight size={15} strokeWidth={2.1} aria-hidden="true" />
          </a>
        </div>
      {/if}
    </aside>
  </div>

  {#if completedCount > 0 && completedCount < totalLessons}
    <a class="next-up" href={`#/lesson/${resumeLesson.id}`}>
      <div class="next-up-copy">
        <span class="next-up-tag">NEXT UP</span>
        <h2>{String(resumeLesson.number).padStart(2, '0')} · {resumeLesson.title}</h2>
        <p>{resumeLesson.subtitle}</p>
      </div>
      <span class="btn btn-primary next-up-btn">
        {isGuide ? '이어서 만들기' : '이어서 연습하기'}
        <ArrowRight size={17} strokeWidth={2.1} aria-hidden="true" />
      </span>
    </a>
  {/if}

  <section class="reset-zone" aria-label="학습 기록 초기화">
    <div class="reset-copy">
      <strong>처음부터 다시 시작하고 싶나요?</strong>
      <p>모든 트랙의 완료 기록, 작성 중인 코드, 체크한 할 일을 이 브라우저에서 지울 수 있어요.</p>
    </div>
    <button class="btn btn-danger-ghost btn-sm" type="button" onclick={() => (confirmOpen = true)}>
      <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
      학습 기록 초기화
    </button>
  </section>
</div>

{#if confirmOpen}
  <ConfirmDialog
    title="학습 기록을 초기화할까요?"
    description="모든 트랙의 완료 기록, 최근 기록, 작성 중인 코드, 체크한 할 일이 이 브라우저에서 모두 삭제돼요. 되돌릴 수 없어요."
    confirmLabel="모두 삭제"
    cancelLabel="취소"
    onConfirm={handleReset}
    onCancel={() => (confirmOpen = false)}
  />
{/if}

<style>
  .progress-view {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(28px, 4vw, 52px) clamp(20px, 4vw, 46px) 64px;
  }

  .progress-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: clamp(24px, 4vw, 56px);
  }

  .progress-head-copy {
    min-width: 0;
    max-width: 690px;
  }

  .progress-head h1 {
    margin-top: 14px;
    font-family: var(--font-serif);
    font-size: clamp(36px, 4.3vw, 54px);
    font-weight: 800;
    line-height: 1.22;
    letter-spacing: -0.055em;
  }

  .progress-lead {
    margin-top: 13px;
    color: var(--muted);
    font-size: clamp(15px, 1.4vw, 16.5px);
    line-height: 1.8;
  }

  .progress-ring {
    display: grid;
    flex: none;
    place-items: center;
    width: 152px;
    height: 152px;
    border-radius: 50%;
    background: conic-gradient(var(--accent) var(--progress-angle), rgba(29, 28, 25, 0.1) 0);
    box-shadow: 0 14px 34px rgba(29, 28, 25, 0.08);
  }

  .progress-ring::before {
    content: '';
    position: absolute;
    width: 126px;
    height: 126px;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: var(--paper);
  }

  .progress-ring {
    position: relative;
  }

  .ring-center {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    text-align: center;
  }

  .ring-center strong {
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 40px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.05em;
  }

  .ring-center small {
    margin-left: 2px;
    color: var(--muted);
    font-family: var(--font-sans);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0;
  }

  .ring-center span {
    color: var(--muted);
    font-size: 11px;
    font-weight: 600;
  }

  .progress-track-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    margin-top: 22px;
  }

  .progress-track-label {
    color: var(--ink);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  .stat-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
    margin-top: 18px;
  }

  .stat-card {
    position: relative;
    min-width: 0;
    overflow: hidden;
    padding: 18px 19px 16px;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: var(--white);
    box-shadow: 0 1px 2px rgba(29, 28, 25, 0.025);
  }

  .stat-card::after {
    content: '';
    position: absolute;
    top: 16px;
    right: 16px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }

  .stat-card:nth-child(2)::after {
    background: var(--green);
  }

  .stat-card:nth-child(3)::after {
    background: #405f9b;
  }

  .stat-label {
    display: block;
    color: var(--muted);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .stat-card strong {
    display: block;
    margin-top: 8px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(32px, 3.2vw, 41px);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  .stat-card strong small {
    margin-left: 3px;
    color: var(--muted);
    font-family: var(--font-sans);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0;
  }

  .stat-card p {
    margin-top: 8px;
    color: var(--muted-2);
    font-size: 11.5px;
    line-height: 1.5;
  }

  .progress-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.16fr) minmax(0, 0.84fr);
    align-items: start;
    gap: 16px;
    margin-top: 16px;
  }

  .panel {
    min-width: 0;
    padding: 24px 23px 22px;
    border: 1px solid var(--line);
    border-radius: 24px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .panel-eyebrow {
    display: block;
    color: var(--accent-strong);
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .panel-heading h2 {
    margin-top: 6px;
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.04em;
  }

  .journey-list {
    margin-top: 10px;
  }

  .cp-item {
    padding: 15px 0 14px;
    border-top: 1px solid var(--line);
  }

  .cp-item:first-child {
    border-top: 0;
  }

  .cp-item:last-child {
    padding-bottom: 0;
  }

  .cp-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .cp-title {
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
  }

  .cp-num {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .cp-title strong {
    color: var(--ink);
    font-size: 15px;
    font-weight: 700;
    line-height: 1.4;
  }

  .cp-count {
    flex: none;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
  }

  .cp-bar {
    height: 5px;
    margin-top: 9px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(29, 28, 25, 0.08);
  }

  .cp-bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    transition: width 0.45s ease;
  }

  .cp-lessons {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 5px;
    margin-top: 11px;
  }

  .cp-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    padding: 4px 7px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.45;
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .cp-link:hover {
    background: var(--paper);
    color: var(--ink);
  }

  .cp-link.done {
    color: var(--ink-3);
  }

  .cp-link.done :global(svg) {
    flex: none;
    color: var(--green);
  }

  .cp-open-dot {
    flex: none;
    width: 7px;
    height: 7px;
    margin: 0 3px;
    border: 1.5px solid rgba(29, 28, 25, 0.25);
    border-radius: 50%;
  }

  .recent-list {
    display: flex;
    flex-direction: column;
    margin-top: 11px;
  }

  .recent-list li + li {
    border-top: 1px solid var(--line);
  }

  .recent-item {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 11px 4px;
    border-radius: 11px;
    transition: background-color 0.18s ease;
  }

  .recent-list li:first-child .recent-item {
    padding-top: 4px;
  }

  .recent-list li:last-child .recent-item {
    padding-bottom: 2px;
  }

  .recent-item:hover {
    background: rgba(29, 28, 25, 0.035);
  }

  .recent-item > :global(svg) {
    flex: none;
    color: var(--muted-2);
  }

  .recent-num {
    display: grid;
    flex: none;
    place-items: center;
    width: 35px;
    height: 35px;
    border-radius: 10px;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 700;
  }

  .recent-copy {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .recent-copy strong {
    color: var(--ink);
    font-size: 13.5px;
    font-weight: 700;
    line-height: 1.45;
  }

  .recent-copy small {
    color: var(--muted-2);
    font-size: 11px;
    line-height: 1.4;
  }

  .recent-empty {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 14px;
    padding: 4px 0 2px;
  }

  .empty-orbit {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border: 1px dashed var(--line-strong);
    border-radius: 50%;
    background: var(--paper);
    color: var(--muted);
  }

  .recent-empty h3 {
    margin-top: 15px;
    font-family: var(--font-serif);
    font-size: 22px;
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.035em;
  }

  .recent-empty p {
    margin-top: 6px;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.65;
  }

  .recent-empty .btn {
    margin-top: 15px;
  }

  .all-done {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    margin-top: 14px;
    padding: 12px 13px;
    border-radius: 13px;
    background: var(--green-soft);
    color: var(--green);
    font-size: 12.5px;
    line-height: 1.6;
  }

  .all-done :global(svg) {
    flex: none;
    margin-top: 2px;
  }

  .all-done strong {
    display: block;
    font-size: 12.5px;
  }

  .next-up {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    margin-top: 16px;
    padding: 20px 23px;
    border-radius: 22px;
    background: var(--ink);
    color: var(--rail-text);
    box-shadow: 0 18px 36px rgba(29, 28, 25, 0.11);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }

  .next-up:hover {
    transform: translateY(-2px);
    box-shadow: 0 22px 40px rgba(29, 28, 25, 0.16);
  }

  .next-up-tag {
    color: var(--yellow);
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .next-up-copy h2 {
    margin-top: 5px;
    color: #fffaf1;
    font-family: var(--font-serif);
    font-size: clamp(21px, 2.2vw, 25px);
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.035em;
  }

  .next-up-copy p {
    margin-top: 5px;
    color: var(--rail-muted);
    font-size: 13px;
    line-height: 1.6;
  }

  .next-up-btn {
    flex: none;
  }

  .reset-zone {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    margin-top: 20px;
    padding: 17px 20px;
    border: 1px dashed var(--line-strong);
    border-radius: 20px;
    background: rgba(255, 253, 248, 0.36);
  }

  .reset-copy strong {
    display: block;
    color: var(--ink);
    font-size: 13px;
    font-weight: 700;
  }

  .reset-copy p {
    margin-top: 3px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.5;
  }

  @media (max-width: 960px) {
    .progress-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 700px) {
    .progress-view {
      padding-top: 26px;
      padding-bottom: 48px;
    }

    .progress-head {
      align-items: flex-start;
      flex-direction: column;
      gap: 18px;
    }

    .progress-ring {
      width: 108px;
      height: 108px;
    }

    .progress-ring::before {
      width: 90px;
      height: 90px;
    }

    .ring-center strong {
      font-size: 29px;
    }

    .ring-center small {
      font-size: 12px;
    }

    .ring-center span {
      font-size: 9px;
    }

    .stat-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
      margin-top: 22px;
    }

    .stat-card {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      column-gap: 14px;
      padding: 14px 17px;
    }

    .stat-card::after {
      display: none;
    }

    .stat-label {
      grid-column: 1;
    }

    .stat-card strong {
      grid-column: 2;
      grid-row: 1 / span 2;
      margin-top: 0;
      font-size: 32px;
    }

    .stat-card p {
      grid-column: 1;
      margin-top: 2px;
    }

    .panel {
      padding: 21px 18px 20px;
    }

    .next-up {
      align-items: stretch;
      flex-direction: column;
      gap: 15px;
      padding: 19px 18px;
    }

    .next-up-btn {
      width: 100%;
    }

    .reset-zone {
      align-items: flex-start;
      flex-direction: column;
    }
  }

  @media (max-width: 480px) {
    .progress-head h1 {
      font-size: clamp(31px, 9.7vw, 41px);
    }

    .recent-empty .btn,
    .reset-zone .btn {
      width: 100%;
    }
  }
</style>
