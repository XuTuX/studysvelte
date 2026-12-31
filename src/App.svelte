<script>
  import { onMount, untrack } from 'svelte';
  import { Braces, Menu } from 'lucide-svelte';
  import {
    tracks,
    findLesson,
    getTrack,
    countCompleted,
    defaultTrackId,
  } from './lib/data/courses.js';
  import Sidebar from './lib/components/Sidebar.svelte';
  import HomeView from './lib/components/HomeView.svelte';
  import LessonView from './lib/components/LessonView.svelte';
  import SvelteLessonView from './lib/components/SvelteLessonView.svelte';
  import GuideLessonView from './lib/components/GuideLessonView.svelte';
  import CheatsheetView from './lib/components/CheatsheetView.svelte';
  import ProgressView from './lib/components/ProgressView.svelte';
  import HtmlReferenceView from './lib/components/HtmlReferenceView.svelte';
  import StaticBuildView from './lib/components/StaticBuildView.svelte';

  const DRAFTS_KEY = 'css-han-jogak:drafts:v1';
  const COMPLETED_KEY = 'css-han-jogak:completed:v1';
  const TRACK_KEY = 'css-han-jogak:track:v2';

  function readStoredObject(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function readStoredTrack() {
    try {
      const raw = localStorage.getItem(TRACK_KEY);
      return tracks.some((track) => track.id === raw) ? raw : defaultTrackId;
    } catch {
      return defaultTrackId;
    }
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');

    if (raw.startsWith('lesson/')) {
      const id = decodeURIComponent(raw.slice('lesson/'.length));
      if (findLesson(id)) {
        return { view: 'lesson', lessonId: id };
      }
    }

    if (raw === 'cheatsheet' || raw === 'progress' || raw === 'html' || raw === 'build') {
      return { view: raw };
    }
    return { view: 'home' };
  }

  let route = $state(parseRoute());
  let activeTrackId = $state(
    untrack(() =>
      route.view === 'lesson'
        ? (findLesson(route.lessonId)?.track ?? readStoredTrack())
        : readStoredTrack(),
    ),
  );
  let drafts = $state(readStoredObject(DRAFTS_KEY));
  let completed = $state(readStoredObject(COMPLETED_KEY));
  let mobileOpen = $state(false);

  let activeTrack = $derived(getTrack(activeTrackId));
  let currentLesson = $derived(
    route.view === 'lesson'
      ? (findLesson(route.lessonId) ?? tracks[0].lessons[0])
      : null,
  );
  let currentTrack = $derived(currentLesson ? getTrack(currentLesson.track) : activeTrack);
  let currentDraft = $derived(
    currentLesson?.kind === 'css'
      ? (drafts[currentLesson.id] ?? currentLesson.starterCss)
      : '',
  );
  let currentObjectDrafts = $derived.by(() => {
    if (!currentLesson) return {};
    const stored = drafts[currentLesson.id];
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  });
  let currentIndex = $derived(
    currentLesson
      ? currentTrack.lessons.findIndex((lesson) => lesson.id === currentLesson.id)
      : -1,
  );
  let previousLesson = $derived(
    currentIndex > 0 ? currentTrack.lessons[currentIndex - 1] : null,
  );
  let nextLesson = $derived(
    currentIndex >= 0 && currentIndex < currentTrack.lessons.length - 1
      ? currentTrack.lessons[currentIndex + 1]
      : null,
  );
  let activeCompletedCount = $derived(countCompleted(activeTrack, completed));
  let activeProgressPercent = $derived(
    activeTrack.totalLessons
      ? Math.round((activeCompletedCount / activeTrack.totalLessons) * 100)
      : 0,
  );
  let currentTrackCompletedCount = $derived(countCompleted(currentTrack, completed));
  let currentTrackTotal = $derived(currentTrack.totalLessons);
  let activeLessonId = $derived(route.view === 'lesson' ? (currentLesson?.id ?? null) : null);

  $effect(() => {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // Local storage can be unavailable in private mode; the app still works in memory.
    }
  });

  $effect(() => {
    try {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage failures.
    }
  });

  $effect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  });

  onMount(() => {
    // Directly opening a lesson should remember that lesson's track, just like
    // arriving through an in-app track switch does.
    const initialRoute = untrack(() => route);
    if (initialRoute.view === 'lesson') {
      const lesson = findLesson(initialRoute.lessonId);
      if (lesson) setPreferredTrack(lesson.track);
    }

    const handleHashChange = () => {
      route = parseRoute();
      if (route.view === 'lesson') {
        const lesson = findLesson(route.lessonId);
        if (lesson) setPreferredTrack(lesson.track);
      }
      mobileOpen = false;
      window.scrollTo(0, 0);
    };

    const handleKeydown = (event) => {
      if (event.key === 'Escape') mobileOpen = false;
    };

    const desktopQuery = window.matchMedia('(min-width: 1260px)');
    const handleDesktopChange = (event) => {
      if (event.matches) mobileOpen = false;
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeydown);
    desktopQuery.addEventListener('change', handleDesktopChange);

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeydown);
      desktopQuery.removeEventListener('change', handleDesktopChange);
    };
  });

  function updateDraft(lessonId, value) {
    if (drafts[lessonId] === value) return;
    drafts = { ...drafts, [lessonId]: value };
  }

  function updateObjectDraft(lessonId, key, value) {
    const stored = drafts[lessonId];
    const valueMap =
      stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
    if (valueMap[key] === value) return;
    drafts = { ...drafts, [lessonId]: { ...valueMap, [key]: value } };
  }

  function setPreferredTrack(trackId) {
    if (!tracks.some((track) => track.id === trackId)) return;
    activeTrackId = trackId;
    try {
      localStorage.setItem(TRACK_KEY, trackId);
    } catch {
      // The chosen tab still works in memory when storage is unavailable.
    }
  }

  function handleTrackChange(trackId) {
    if (!tracks.some((track) => track.id === trackId)) return;
    setPreferredTrack(trackId);

    if (route.view === 'lesson' && currentLesson && currentLesson.track !== trackId) {
      const nextTrack = getTrack(trackId);
      const target =
        nextTrack.lessons.find((lesson) => !completed[lesson.id]) ?? nextTrack.lessons[0];
      window.location.hash = `#/lesson/${target.id}`;
    }
  }

  function markComplete(lessonId) {
    if (completed[lessonId]) return;
    completed = { ...completed, [lessonId]: new Date().toISOString() };
  }

  function resetProgress() {
    drafts = {};
    completed = {};
  }
</script>

<a class="skip-link" href="#main-content">본문으로 바로가기</a>

<Sidebar
  {completed}
  {tracks}
  {activeTrackId}
  activeView={route.view}
  {activeLessonId}
  {mobileOpen}
  onTrackChange={handleTrackChange}
  onClose={() => (mobileOpen = false)}
/>

{#if mobileOpen}
  <button
    class="rail-backdrop"
    type="button"
    tabindex="-1"
    aria-label="학습 메뉴 닫기"
    onclick={() => (mobileOpen = false)}
  ></button>
{/if}

<div class="app-main" inert={mobileOpen || undefined}>
  <header class="mobile-bar">
    <a class="mobile-brand" href="#/" aria-label="웹 한 조각, 학습 홈으로">
      <span class="mobile-brand-mark" aria-hidden="true"><Braces size={17} strokeWidth={2.4} /></span>
      <span>웹 한 조각</span>
    </a>
    <div class="mobile-bar-right">
      <span
        class="mobile-count"
        aria-label={`${activeTrack.name} 트랙 ${activeTrack.totalLessons}개 ${activeTrack.unit ?? '레슨'} 중 ${activeCompletedCount}개 완료`}
      >
        <strong>{activeCompletedCount}</strong>/{activeTrack.totalLessons}
      </span>
      <button
        class="menu-btn"
        type="button"
        onclick={() => (mobileOpen = true)}
        aria-label="학습 메뉴 열기"
        aria-expanded={mobileOpen}
        aria-controls="course-rail"
      >
        <Menu size={21} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  </header>

  <main id="main-content" class="main-content" tabindex="-1">
    {#if route.view === 'home'}
      <HomeView
        {tracks}
        {activeTrack}
        {activeTrackId}
        {completed}
        onTrackChange={handleTrackChange}
      />
    {:else if route.view === 'lesson' && currentLesson}
      {#key currentLesson.id}
        {#if currentLesson.kind === 'svelte'}
          <SvelteLessonView
            lesson={currentLesson}
            initialDrafts={currentObjectDrafts}
            isCompleted={Boolean(completed[currentLesson.id])}
            completedCount={currentTrackCompletedCount}
            total={currentTrackTotal}
            {previousLesson}
            {nextLesson}
            onDraft={(fileName, value) => updateObjectDraft(currentLesson.id, fileName, value)}
            onComplete={() => markComplete(currentLesson.id)}
          />
        {:else if currentLesson.kind === 'guide'}
          <GuideLessonView
            lesson={currentLesson}
            initialTasks={currentObjectDrafts}
            isCompleted={Boolean(completed[currentLesson.id])}
            completedCount={currentTrackCompletedCount}
            total={currentTrackTotal}
            {previousLesson}
            {nextLesson}
            onTask={(taskId, value) => updateObjectDraft(currentLesson.id, taskId, value)}
            onComplete={() => markComplete(currentLesson.id)}
          />
        {:else}
          <LessonView
            lesson={currentLesson}
            initialCode={currentDraft}
            isCompleted={Boolean(completed[currentLesson.id])}
            completedCount={currentTrackCompletedCount}
            total={currentTrackTotal}
            {previousLesson}
            {nextLesson}
            onDraft={(value) => updateDraft(currentLesson.id, value)}
            onComplete={() => markComplete(currentLesson.id)}
          />
        {/if}
      {/key}
    {:else if route.view === 'cheatsheet'}
      {#key activeTrackId}
        <CheatsheetView
          {completed}
          {tracks}
          {activeTrackId}
          onTrackChange={handleTrackChange}
        />
      {/key}
    {:else if route.view === 'html'}
      <HtmlReferenceView />
    {:else if route.view === 'build'}
      <StaticBuildView />
    {:else if route.view === 'progress'}
      {#key activeTrackId}
        <ProgressView
          {completed}
          {tracks}
          {activeTrack}
          {activeTrackId}
          onTrackChange={handleTrackChange}
          onReset={resetProgress}
        />
      {/key}
    {/if}
  </main>
</div>

<style>
  .app-main {
    min-height: 100vh;
    min-width: 0;
  }

  .mobile-bar {
    position: sticky;
    top: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    height: 60px;
    padding: 0 16px;
    border-bottom: 1px solid var(--line);
    background: rgba(242, 238, 228, 0.92);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  .mobile-brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    border-radius: 10px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 18.5px;
    font-weight: 800;
    letter-spacing: -0.035em;
  }

  .mobile-brand-mark {
    display: grid;
    place-items: center;
    width: 29px;
    height: 29px;
    border-radius: 9px;
    background: var(--accent);
    color: var(--ink);
    box-shadow: 2px 2px 0 var(--ink);
    transform: rotate(-3deg);
  }

  .mobile-bar-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mobile-count {
    padding: 5px 9px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.55);
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11px;
    line-height: 1.2;
  }

  .mobile-count strong {
    color: var(--ink);
    font-weight: 700;
  }

  .menu-btn {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 1px solid var(--line-strong);
    border-radius: 12px;
    background: var(--white);
    color: var(--ink);
  }

  .menu-btn:hover {
    background: #fff;
    border-color: var(--ink);
  }

  .rail-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    width: 100%;
    height: 100%;
    background: rgba(17, 16, 13, 0.58);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
    cursor: default;
  }

  .main-content {
    min-width: 0;
  }

  .main-content:focus {
    outline: none;
  }

  @media (min-width: 1260px) {
    .app-main {
      margin-left: var(--rail-width);
    }

    .mobile-bar {
      display: none;
    }

    .rail-backdrop {
      display: none;
    }
  }
</style>
