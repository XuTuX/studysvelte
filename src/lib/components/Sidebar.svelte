<script>
  import {
    House,
    BookOpen,
    FileText,
    ChartNoAxesColumnIncreasing,
    CircleCheck,
    BookMarked,
    Workflow,
    X,
    Sparkles,
    Braces,
  } from 'lucide-svelte';
  import TrackTabs from './TrackTabs.svelte';

  let {
    completed = {},
    tracks = [],
    activeTrackId = '',
    activeView = 'home',
    activeLessonId = null,
    mobileOpen = false,
    onTrackChange = () => {},
    onClose = () => {},
  } = $props();

  const navItems = [
    { key: 'home', label: '학습 홈', href: '#/', icon: House },
    { key: 'lesson', label: '이어서 학습', href: '#/', icon: BookOpen },
    { key: 'html', label: 'HTML 사전', href: '#/html', icon: BookMarked },
    { key: 'build', label: '정적 빌드', href: '#/build', icon: Workflow },
    { key: 'cheatsheet', label: '치트시트', href: '#/cheatsheet', icon: FileText },
    { key: 'progress', label: '학습 기록', href: '#/progress', icon: ChartNoAxesColumnIncreasing },
  ];

  let activeTrack = $derived(tracks.find((track) => track.id === activeTrackId) ?? tracks[0]);
  let totalLessons = $derived(activeTrack?.totalLessons ?? 0);
  let unit = $derived(activeTrack?.unit ?? '레슨');
  let unitEn = $derived(activeTrack?.unitEn ?? 'LESSONS');
  let completedCount = $derived(
    activeTrack?.lessons.filter((lesson) => completed[lesson.id]).length ?? 0,
  );
  let remaining = $derived(totalLessons - completedCount);
  let percent = $derived(totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0);
  let nextLesson = $derived(
    activeTrack?.lessons.find((lesson) => !completed[lesson.id]) ?? activeTrack?.lessons[0],
  );
  let lessonHref = $derived(
    activeView === 'lesson' && activeLessonId
      ? `#/lesson/${activeLessonId}`
      : nextLesson
        ? `#/lesson/${nextLesson.id}`
        : '#/',
  );
  let progressMessage = $derived(
    completedCount === 0
      ? unit === '단계'
        ? '첫 단계를 기다리고 있어요'
        : '첫 조각을 기다리고 있어요'
      : remaining === 0
        ? unit === '단계'
          ? '모든 단계를 마쳤어요!'
          : '모든 조각을 모았어요!'
        : unit === '단계'
          ? `${remaining}단계만 더 이어가면 돼요`
          : `${remaining}조각만 더 모으면 돼요`,
  );
</script>

<aside id="course-rail" class={['rail', mobileOpen && 'open']} aria-label="학습 메뉴">
  <div class="rail-top">
    <a class="brand" href="#/" onclick={onClose} aria-label="웹 한 조각, 학습 홈으로">
      <span class="brand-mark" aria-hidden="true"><Braces size={20} strokeWidth={2.3} /></span>
      <span class="brand-copy">
        <strong>웹 한 조각</strong>
        <small>learn by building</small>
      </span>
    </a>
    <button class="rail-close" type="button" onclick={onClose} aria-label="학습 메뉴 닫기">
      <X size={20} strokeWidth={2} aria-hidden="true" />
    </button>
  </div>

  <div class="rail-body">
    <div class="rail-progress">
      <div class="rp-top">
        <span>{activeTrack?.label ?? '학습 여정'}</span>
        <strong>{completedCount}<small>/{totalLessons}</small></strong>
      </div>
      <div
        class="rp-bar"
        role="progressbar"
        aria-label={`${unit} 완료 진행률`}
        aria-valuemin="0"
        aria-valuemax={totalLessons}
        aria-valuenow={completedCount}
      >
        <span style={`width: ${percent}%`}></span>
      </div>
      <p>{progressMessage}</p>
    </div>

    <nav class="rail-nav" aria-label="주요 메뉴">
      {#each navItems as item}
        {const href = $derived(item.key === 'lesson' ? lessonHref : item.href)}
        {const active = $derived(activeView === item.key)}
        {const Icon = $derived(item.icon)}
        <a {href} class={{ active }} aria-current={active ? 'page' : undefined} onclick={onClose}>
          <Icon size={17} strokeWidth={2} aria-hidden="true" />
          <span>{item.label}</span>
        </a>
      {/each}
    </nav>

    <div class="rail-curriculum">
      <div class="rail-section-head">
        <span>커리큘럼</span>
        <span class="rsh-count">{totalLessons} {unitEn}</span>
      </div>

      <div class="rail-track-tabs">
        <TrackTabs
          {tracks}
          {activeTrackId}
          variant="dark"
          ariaLabel="학습 트랙 선택"
          onChange={onTrackChange}
        />
      </div>

      {#each activeTrack?.chapters ?? [] as chapter (chapter.id)}
        <div class="rail-chapter">
          <div class="rail-chapter-head">
            <span class="rc-dot" style={`background: ${chapter.color}`} aria-hidden="true"></span>
            <span class="rc-num">{chapter.number}</span>
            <span class="rc-title">{chapter.title}</span>
          </div>
          <ul>
            {#each chapter.lessons as lesson (lesson.id)}
              {const isDone = $derived(Boolean(completed[lesson.id]))}
              {const isActive = $derived(activeView === 'lesson' && activeLessonId === lesson.id)}
              <li>
                <a
                  class={['rail-lesson', isActive && 'active', isDone && 'done']}
                  href={`#/lesson/${lesson.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onclick={onClose}
                >
                  <span class="rl-status" aria-hidden="true">
                    {#if isDone}
                      <CircleCheck size={16} strokeWidth={2.2} />
                    {:else}
                      <span class="rl-num">{String(lesson.number).padStart(2, '0')}</span>
                    {/if}
                  </span>
                  <span class="rl-title">{lesson.title}</span>
                  {#if isDone}
                    <span class="sr-only">완료</span>
                  {/if}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <div class="rail-tip">
      <Sparkles size={16} strokeWidth={1.9} aria-hidden="true" />
      <p><strong>작은 팁</strong> 정답을 외우기보다, 왜 그렇게 되는지 한 번 더 생각해 보세요.</p>
    </div>
  </div>
</aside>

<style>
  .rail {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: 70;
    display: flex;
    flex-direction: column;
    width: min(302px, 88vw);
    padding: 22px 15px 16px;
    color: var(--rail-text);
    background-color: var(--rail);
    background-image: radial-gradient(rgba(255, 253, 248, 0.07) 0.7px, transparent 0.7px);
    background-size: 16px 16px;
    visibility: hidden;
    transform: translateX(-105%);
    transition:
      transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1),
      visibility 0.28s;
  }

  .rail.open {
    visibility: visible;
    transform: translateX(0);
    box-shadow: 22px 0 70px rgba(0, 0, 0, 0.35);
  }

  .rail :focus-visible {
    outline-color: var(--accent);
  }

  .rail-top {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 0 5px 0 7px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
    border-radius: 12px;
  }

  .brand-mark {
    display: grid;
    flex: none;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: var(--accent);
    color: var(--ink);
    box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.35);
    transform: rotate(-3deg);
  }

  .brand-copy {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.25;
  }

  .brand-copy strong {
    font-family: var(--font-serif);
    font-size: 19.5px;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: #fffaf1;
  }

  .brand-copy small {
    margin-top: 2px;
    color: var(--rail-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
    letter-spacing: 0.03em;
  }

  .rail-close {
    display: grid;
    flex: none;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: rgba(255, 253, 248, 0.07);
    color: var(--rail-text);
    transition: background-color 0.18s ease;
  }

  .rail-close:hover {
    background: rgba(255, 253, 248, 0.14);
  }

  .rail-body {
    flex: 1;
    min-height: 0;
    margin-top: 20px;
    padding-right: 3px;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 253, 248, 0.18) transparent;
  }

  .rail-body::-webkit-scrollbar {
    width: 5px;
  }

  .rail-body::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.18);
  }

  .rail-progress {
    margin: 0 2px;
    padding: 13px 14px 12px;
    border: 1px solid var(--rail-line);
    border-radius: 16px;
    background: rgba(255, 253, 248, 0.045);
  }

  .rp-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    color: #d8d0c4;
    font-size: 12.5px;
    font-weight: 600;
  }

  .rp-top strong {
    color: #fffaf1;
    font-family: var(--font-serif);
    font-size: 24px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  .rp-top small {
    margin-left: 1px;
    color: var(--rail-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
  }

  .rp-bar {
    height: 6px;
    margin-top: 11px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.1);
  }

  .rp-bar span {
    display: block;
    height: 100%;
    min-width: 0;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--accent), #ff9376);
    transition: width 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  .rail-progress p {
    margin-top: 8px;
    color: var(--rail-muted);
    font-size: 11.5px;
    line-height: 1.45;
  }

  .rail-nav {
    display: grid;
    gap: 3px;
    margin: 15px 2px 18px;
    padding-bottom: 17px;
    border-bottom: 1px solid var(--rail-line);
  }

  .rail-nav a {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 40px;
    padding: 0 11px;
    border-radius: 11px;
    color: #c7c0b4;
    font-size: 14.5px;
    font-weight: 600;
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .rail-nav a :global(svg) {
    color: #8f887d;
    transition: color 0.18s ease;
  }

  .rail-nav a:hover {
    background: rgba(255, 253, 248, 0.055);
    color: #fffaf1;
  }

  .rail-nav a:hover :global(svg) {
    color: #d8d0c4;
  }

  .rail-nav a.active {
    background: rgba(255, 253, 248, 0.085);
    color: #fffaf1;
    box-shadow: inset 3px 0 0 var(--accent);
  }

  .rail-nav a.active :global(svg) {
    color: var(--accent);
  }

  .rail-section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 0 11px 9px;
    color: #d8d0c4;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .rsh-count {
    color: #7f786d;
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  .rail-chapter + .rail-chapter {
    margin-top: 12px;
  }

  .rail-track-tabs {
    padding: 0 4px 12px;
  }

  .rail-chapter-head {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 5px 12px 5px;
    color: #8f887d;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.01em;
  }

  .rc-dot {
    flex: none;
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }

  .rc-num {
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    color: #716b61;
  }

  .rail-lesson {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    padding: 7px 10px 7px 11px;
    border-radius: 10px;
    color: #c7c0b4;
    font-size: 13.5px;
    font-weight: 500;
    line-height: 1.45;
    transition:
      background-color 0.16s ease,
      color 0.16s ease;
  }

  .rail-lesson:hover {
    background: rgba(255, 253, 248, 0.055);
    color: #fffaf1;
  }

  .rl-status {
    display: grid;
    flex: none;
    place-items: center;
    width: 19px;
    height: 19px;
    margin-top: 1px;
    color: #8f887d;
  }

  .rl-num {
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 500;
    letter-spacing: -0.02em;
  }

  .rl-title {
    min-width: 0;
  }

  .rail-lesson.done .rl-status {
    color: #8ccbae;
  }

  .rail-lesson.active {
    background: rgba(255, 101, 66, 0.16);
    color: #fffaf1;
    box-shadow: inset 2px 0 0 var(--accent);
  }

  .rail-lesson.active .rl-status {
    color: #ffd9cc;
  }

  .rail-tip {
    display: flex;
    gap: 9px;
    margin: 19px 2px 4px;
    padding: 13px 14px;
    border: 1px dashed rgba(255, 253, 248, 0.16);
    border-radius: 15px;
    color: var(--rail-muted);
    font-size: 12px;
    line-height: 1.6;
    background: rgba(255, 253, 248, 0.025);
  }

  .rail-tip :global(svg) {
    flex: none;
    margin-top: 2px;
    color: var(--yellow);
  }

  .rail-tip strong {
    display: block;
    margin-bottom: 2px;
    color: #e9e2d6;
    font-size: 12px;
    font-weight: 700;
  }

  @media (min-width: 1260px) {
    .rail {
      width: var(--rail-width);
      padding: 24px 15px 16px;
      visibility: visible;
      transform: none;
      box-shadow: none;
    }

    .rail-close {
      display: none;
    }
  }
</style>
