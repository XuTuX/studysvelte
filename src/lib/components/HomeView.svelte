<script>
  import {
    ArrowRight,
    ArrowUpRight,
    Clock,
    CircleCheck,
    BookOpen,
    LockKeyhole,
    Sparkles,
    Play,
  } from 'lucide-svelte';
  import TrackTabs from './TrackTabs.svelte';

  let {
    tracks = [],
    activeTrack,
    activeTrackId = '',
    completed = {},
    onTrackChange = () => {},
  } = $props();

  let track = $derived(activeTrack ?? tracks[0]);
  let lessons = $derived(track?.lessons ?? []);
  let chapters = $derived(track?.chapters ?? []);
  let totalLessons = $derived(track?.totalLessons ?? 0);
  let totalMinutes = $derived(track?.totalMinutes ?? 0);
  let isChina = $derived(track?.id === 'china');
  let isSvelte = $derived(track?.id === 'svelte');
  let unit = $derived(track?.unit ?? '레슨');
  let unitEn = $derived(track?.unitEn ?? 'LESSONS');
  let completedCount = $derived(
    lessons.reduce((count, lesson) => count + (completed[lesson.id] ? 1 : 0), 0),
  );
  let progressPercent = $derived(
    totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0,
  );
  let resumeLesson = $derived(lessons.find((lesson) => !completed[lesson.id]) ?? lessons[0]);
  let allDone = $derived(completedCount === totalLessons);
  let notStarted = $derived(completedCount === 0);
  let resumeLabel = $derived(
    isChina
      ? notStarted
        ? '첫 단계 시작하기'
        : allDone
          ? '처음부터 다시 보기'
          : '이어서 만들기'
      : notStarted
        ? '첫 레슨 시작하기'
        : allDone
          ? '처음부터 복습하기'
          : '이어서 연습하기',
  );
  let resumeTag = $derived(notStarted ? 'START HERE' : allDone ? 'ALL DONE' : 'CONTINUE');
  let resumeTitle = $derived.by(() => {
    if (isChina) {
      if (notStarted) return '첫 번째 단계부터 시작해 볼까요?';
      if (allDone) return `${totalLessons}단계를 모두 마쳤어요.`;
      return '다음 단계로 이어서 만들어 볼까요?';
    }
    return notStarted
      ? '첫 번째 조각부터 시작해 볼까요?'
      : allDone
        ? `${totalLessons}개의 조각을 모두 모았어요.`
        : '오늘의 한 조각을 이어서 볼까요?';
  });
  let resumeText = $derived.by(() => {
    if (isChina) {
      if (notStarted) {
        return `${resumeLesson.title}부터 시작해요. 실제 출국 전에 배포할 사이트를 ${totalLessons}단계로 직접 만들어 봐요.`;
      }
      if (allDone) {
        return `${totalLessons}단계를 모두 마쳤어요. 이제 여행 중 확인한 내용으로 기준일과 업데이트 로그를 갱신할 차례예요.`;
      }
      return `다음은 ${resumeLesson.number}단계, “${resumeLesson.title}”이에요. 이어서 만들어 볼까요?`;
    }
    if (notStarted) {
      return isSvelte
        ? 'Svelte가 뭐예요? 첫 컴포넌트부터 시작해요. 코드를 직접 고치고 실행 결과를 바로 확인하며 Svelte의 감각을 쌓아 보세요.'
        : '선택자와 선언부터 시작해요. 코드를 직접 입력하고 결과를 바로 확인하며 CSS의 감각을 쌓아 보세요.';
    }
    if (allDone) {
      return isSvelte
        ? '이 트랙의 모든 레슨을 완주했어요. 이제 배운 조각을 모아 나만의 앱을 만들어 볼 차례예요.'
        : '이 트랙의 모든 레슨을 완주했어요. 마음에 드는 레슨을 다시 골라 복습해도 좋아요.';
    }
    return `${resumeLesson.number}번 레슨, ${resumeLesson.title}이 기다리고 있어요. 이어서 연습해 볼까요?`;
  });

  function scrollToCurriculum() {
    const target = document.getElementById('curriculum');
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
</script>

<div class="home">
  <div class="home-track-bar">
    <div class="track-bar-copy">
      <span class="track-bar-label">학습 트랙</span>
      <p>{track?.shortDescription}</p>
    </div>
    <TrackTabs
      {tracks}
      {activeTrackId}
      ariaLabel="학습 트랙 선택"
      onChange={onTrackChange}
    />
  </div>

  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      {#if isChina}
        <p class="eyebrow">China project · build to launch</p>
        <h1 id="hero-title">
          중국갈때,<br /><span class="hero-highlight">직접 만드는</span>
          <span class="hero-keep">첫 사이트.</span>
        </h1>
        <p class="hero-lead">
          SvelteKit과 TypeScript로 결제·앱·교통·준비물을 정리하는 정적 사이트를 만들어요. 실제
          프로젝트 폴더에서 {totalLessons}단계를 하나씩 따라 하며 배웁니다.
        </p>
      {:else if isSvelte}
        <p class="eyebrow">Learn Svelte by building</p>
        <h1 id="hero-title">Svelte로,<br /><span class="hero-highlight">직접 만드는</span> 웹.</h1>
        <p class="hero-lead">
          설치부터 컴포넌트, state, 이벤트, 저장까지. 작은 할 일 앱을 완성하면서 Svelte로 웹 앱을
          만드는 전체 흐름을 익혀요. 코딩이 처음이어도 괜찮아요.
        </p>
      {:else}
        <p class="eyebrow">Learn CSS by typing</p>
        <h1 id="hero-title">읽는 CSS에서,<br /><span class="hero-highlight">직접 쓰는</span> CSS로.</h1>
        <p class="hero-lead">
          짧은 레슨을 읽고, 코드를 손으로 따라 쓰고, 결과를 바로 확인하세요. CSS가 처음이어도 괜찮아요.
          한 조각씩 쌓이면 어느새 내 것이 됩니다.
        </p>
      {/if}
      <div class="hero-actions">
        <a class="btn btn-primary hero-cta" href={`#/lesson/${resumeLesson.id}`}>
          <Play size={16} strokeWidth={2.2} fill="currentColor" aria-hidden="true" />
          {resumeLabel}
          <ArrowRight size={17} strokeWidth={2.1} aria-hidden="true" />
        </a>
        <button class="btn btn-outline" type="button" onclick={scrollToCurriculum}>
          <BookOpen size={17} strokeWidth={2} aria-hidden="true" />
          커리큘럼 보기
        </button>
      </div>
      <dl class="hero-stats" aria-label="코스 요약">
        <div>
          <dt>{unit}</dt>
          <dd>{totalLessons}<small>개</small></dd>
        </div>
        <div>
          <dt>챕터</dt>
          <dd>{chapters.length}<small>개</small></dd>
        </div>
        <div>
          <dt>예상 시간</dt>
          <dd>{totalMinutes}<small>분</small></dd>
        </div>
      </dl>
    </div>

    <div class="hero-art" aria-hidden="true">
      {#if isChina}
        <div class="ha-ring"></div>
        <div class="ha-blob"></div>

        <div class="ha-sticker">확인한 것만<br />순서대로</div>

        <div class="ha-code">
          <div class="ha-window">
            <div class="ha-dots"><i></i><i></i><i></i></div>
            <span class="ha-file">content.ts</span>
          </div>
          <pre class="ha-code-block"><code><span class="tok-key">badge</span>: <span class="tok-val">'checking'</span>,
<span class="tok-key">title</span>: <span class="tok-val">'소액 결제 테스트'</span></code></pre>
        </div>

        <div class="ha-preview">
          <div class="ha-preview-head">
            <span class="ha-mini-dot"></span>
            <span>중국갈때</span>
            <span class="ha-size">MVP</span>
          </div>
          <div class="ha-china-body">
            <span class="ha-china-label">D-7 · 결제</span>
            <strong class="ha-china-title">소액 결제 테스트</strong>
            <span class="ha-china-check">
              <span class="ha-china-mark">✓</span>
              출국 전에 확인
            </span>
            <span class="ha-mini-caption">확인 중인 내용은 배지로 구분해요.</span>
          </div>
        </div>

        <span class="ha-spark spark-one"><Sparkles size={28} strokeWidth={1.7} /></span>
        <span class="ha-spark spark-two"><Sparkles size={19} strokeWidth={1.7} /></span>
      {:else if isSvelte}
        <div class="ha-ring"></div>
        <div class="ha-blob"></div>

        <div class="ha-sticker">직접 만들어야<br />내 것이 된다</div>

        <div class="ha-code">
          <div class="ha-window">
            <div class="ha-dots"><i></i><i></i><i></i></div>
            <span class="ha-file">App.svelte</span>
          </div>
          <pre class="ha-code-block"><code><span class="tok-key">let</span> count = <span class="tok-fn">$state</span>(<span class="tok-num">0</span>);

&lt;<span class="tok-sel">button</span> <span class="tok-prop">onclick</span>=&#123;() =&gt; count += <span class="tok-num">1</span>&#125;&gt;
  클릭 &#123;count&#125;
&lt;/<span class="tok-sel">button</span>&gt;</code></pre>
        </div>

        <div class="ha-preview">
          <div class="ha-preview-head">
            <span class="ha-mini-dot"></span>
            <span>실행 결과</span>
            <span class="ha-size">App.svelte</span>
          </div>
          <div class="ha-preview-body">
            <span class="ha-mini-counter">
              <span class="ha-mini-label">클릭</span>
              <strong>1</strong>
            </span>
            <span class="ha-mini-caption">Svelte가 화면을 바꿔 줬어요.</span>
          </div>
        </div>

        <span class="ha-spark spark-one"><Sparkles size={28} strokeWidth={1.7} /></span>
        <span class="ha-spark spark-two"><Sparkles size={19} strokeWidth={1.7} /></span>
      {:else}
        <div class="ha-ring"></div>
        <div class="ha-blob"></div>

        <div class="ha-sticker">직접 쳐야<br />내 것이 된다</div>

        <div class="ha-code">
          <div class="ha-window">
            <div class="ha-dots"><i></i><i></i><i></i></div>
            <span class="ha-file">practice.css</span>
          </div>
          <pre class="ha-code-block"><code><span class="tok-sel">.button</span> &#123;
  <span class="tok-prop">display</span>: <span class="tok-val">inline-block</span>;
  <span class="tok-prop">padding</span>: <span class="tok-val">12px 24px</span>;
  <span class="tok-prop">background</span>: <span class="tok-val">#ff6542</span>;
  <span class="tok-prop">border-radius</span>: <span class="tok-val">999px</span>;
&#125;</code></pre>
        </div>

        <div class="ha-preview">
          <div class="ha-preview-head">
            <span class="ha-mini-dot"></span>
            <span>미리보기</span>
            <span class="ha-size">360px</span>
          </div>
          <div class="ha-preview-body">
            <span class="ha-mini-button">눌러 보세요 <span>→</span></span>
            <span class="ha-mini-caption">한 조각이면 충분해요.</span>
          </div>
        </div>

        <span class="ha-spark spark-one"><Sparkles size={28} strokeWidth={1.7} /></span>
        <span class="ha-spark spark-two"><Sparkles size={19} strokeWidth={1.7} /></span>
      {/if}
    </div>
  </section>

  <section class="resume-card" aria-labelledby="resume-title">
    <div class="resume-main">
      <span class="resume-tag">{resumeTag}</span>
      <h2 id="resume-title">{resumeTitle}</h2>
      <p>{resumeText}</p>
    </div>

    <div class="resume-progress">
      <div class="resume-progress-top">
        <span>나의 진행률</span>
        <strong>{progressPercent}%</strong>
      </div>
      <div
        class="resume-bar"
        role="progressbar"
        aria-label={`${track?.name ?? ''} 트랙 진행률`}
        aria-valuemin="0"
        aria-valuemax={totalLessons}
        aria-valuenow={completedCount}
      >
        <span style={`width: ${progressPercent}%`}></span>
      </div>
      <span class="resume-count">{completedCount} / {totalLessons} {unit} 완료</span>
    </div>

    <a class="btn btn-accent resume-cta" href={`#/lesson/${resumeLesson.id}`}>
      {resumeLabel}
      <ArrowRight size={17} strokeWidth={2.1} aria-hidden="true" />
    </a>
  </section>

  <section class="curriculum" id="curriculum" aria-labelledby="curriculum-title">
    <div class="curriculum-head">
      <div>
        <p class="eyebrow">{track?.kicker ?? 'Curriculum'}</p>
        <h2 id="curriculum-title">
          {isChina ? `출시까지 가는 ${totalLessons}단계 커리큘럼` : '한 조각씩, 쌓이는 커리큘럼'}
        </h2>
      </div>
      <p class="curriculum-desc">
        {#if isChina}
          각 단계는 앞 단계에서 만든 파일을 그대로 이어서 고쳐요. 마지막에는 정적 사이트로 빌드해
          실제 주소에 올립니다.
        {:else}
          {track?.description} 앞 레슨에서 배운 내용을 다음 레슨에서 다시 꺼내 쓰도록 설계했어요.
        {/if}
      </p>
    </div>

    <div class="chapter-list">
      {#each chapters as chapter (chapter.id)}
        <section
          class="chapter"
          style={`--chapter-color: ${chapter.color}; --chapter-soft: ${chapter.soft};`}
          aria-labelledby={`chapter-title-${chapter.id}`}
        >
          <div class="chapter-intro">
            <span class="chapter-number" aria-hidden="true">{chapter.number}</span>
            <h3 id={`chapter-title-${chapter.id}`}>{chapter.title}</h3>
            <p class="chapter-subtitle">{chapter.subtitle}</p>
            <p class="chapter-desc">{chapter.description}</p>
            <span class="chapter-count">{chapter.lessons.length} {unitEn}</span>
          </div>

          <div class="chapter-lessons">
            {#each chapter.lessons as lesson (lesson.id)}
              {const isDone = $derived(Boolean(completed[lesson.id]))}
              <a
                class={['lesson-card', isDone && 'done']}
                href={`#/lesson/${lesson.id}`}
                aria-label={`${lesson.number}${isChina ? '단계' : '번 레슨'} ${lesson.title}${isDone ? ', 완료' : ''}`}
              >
                <span class="lesson-num" aria-hidden="true">
                  {String(lesson.number).padStart(2, '0')}
                </span>
                <span class="lesson-main">
                  <span class="lesson-title-row">
                    <span class="lesson-title">{lesson.title}</span>
                    {#if isDone}
                      <span class="done-chip">
                        <CircleCheck size={13} strokeWidth={2.4} aria-hidden="true" />
                        완료
                      </span>
                    {/if}
                  </span>
                  <span class="lesson-sub">{lesson.subtitle}</span>
                </span>
                <span class="lesson-time">
                  <Clock size={13} strokeWidth={2} aria-hidden="true" />
                  {lesson.duration}
                </span>
                <span class="lesson-go" aria-hidden="true">
                  <ArrowUpRight size={19} strokeWidth={2.1} />
                </span>
              </a>
            {/each}
          </div>
        </section>
      {/each}
    </div>

    <p class="storage-note">
      <LockKeyhole size={14} strokeWidth={2} aria-hidden="true" />
      {#if isChina}
        진행 상황과 체크한 할 일은 이 브라우저에만 저장돼요. 로그인도, 서버도 필요 없어요.
      {:else}
        진행 상황과 작성한 코드는 이 브라우저에만 저장돼요. 로그인도, 서버도 필요 없어요.
      {/if}
    </p>
  </section>
</div>

<style>
  .home {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(28px, 4vw, 52px) clamp(20px, 4vw, 46px) 56px;
  }

  .home-track-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px 20px;
    margin-bottom: 20px;
  }

  .track-bar-copy {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 6px 12px;
    min-width: 0;
  }

  .track-bar-label {
    color: var(--ink);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  .track-bar-copy p {
    color: var(--muted);
    font-size: 13px;
    line-height: 1.6;
  }

  /* ---------- hero ---------- */
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.06fr) minmax(340px, 0.9fr);
    align-items: center;
    gap: clamp(28px, 4vw, 60px);
    min-height: min(580px, calc(100vh - 190px));
  }

  .hero-copy {
    animation: rise-in 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }

  .hero h1 {
    margin-top: 17px;
    font-family: var(--font-serif);
    font-size: clamp(45px, 5.1vw, 73px);
    font-weight: 800;
    line-height: 1.16;
    letter-spacing: -0.055em;
    color: var(--ink);
  }

  .hero-highlight {
    position: relative;
    display: inline-block;
    z-index: 0;
    color: var(--accent-strong);
  }

  .hero-keep {
    white-space: nowrap;
  }

  .hero-highlight::after {
    content: '';
    position: absolute;
    right: -2px;
    bottom: 0.06em;
    left: -2px;
    z-index: -1;
    height: 0.24em;
    border-radius: 999px;
    background: var(--yellow);
    transform: rotate(-1.2deg);
    opacity: 0.9;
  }

  .hero-lead {
    max-width: 500px;
    margin-top: 22px;
    color: var(--muted);
    font-size: clamp(16px, 1.4vw, 18.5px);
    line-height: 1.8;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 30px;
  }

  .hero-cta {
    min-height: 52px;
    padding: 0 26px;
  }

  .hero-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
    margin-top: 34px;
    padding-top: 20px;
    border-top: 1px solid var(--line);
    max-width: 480px;
  }

  .hero-stats > div {
    display: flex;
    flex-direction: column-reverse;
    gap: 2px;
    padding: 0 24px;
    border-left: 1px solid var(--line);
  }

  .hero-stats > div:first-child {
    padding-left: 0;
    border-left: 0;
  }

  .hero-stats dt {
    color: var(--muted);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.03em;
  }

  .hero-stats dd {
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 25px;
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  .hero-stats dd small {
    margin-left: 2px;
    color: var(--muted);
    font-family: var(--font-sans);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0;
  }

  /* ---------- hero art ---------- */
  .hero-art {
    position: relative;
    justify-self: end;
    width: 100%;
    max-width: 470px;
    aspect-ratio: 470 / 420;
    animation: rise-in 0.65s 0.08s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }

  .ha-ring {
    position: absolute;
    top: 1%;
    left: -1%;
    width: 26%;
    aspect-ratio: 1;
    border: 2px dashed rgba(29, 28, 25, 0.3);
    border-radius: 50%;
  }

  .ha-blob {
    position: absolute;
    top: 5%;
    left: 3%;
    width: 78%;
    aspect-ratio: 1;
    border-radius: 48% 52% 44% 56% / 55% 42% 58% 45%;
    background: var(--accent);
  }

  .ha-blob::after {
    content: '';
    position: absolute;
    right: 2%;
    bottom: 2%;
    width: 22%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--yellow);
    border: 2px solid var(--ink);
  }

  .ha-sticker {
    position: absolute;
    top: 0;
    right: 1%;
    z-index: 4;
    display: grid;
    place-items: center;
    width: clamp(82px, 24%, 108px);
    aspect-ratio: 1;
    padding: 8px;
    border: 2px solid var(--ink);
    border-radius: 50%;
    background: var(--yellow);
    box-shadow: 4px 4px 0 var(--ink);
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(12px, 1.2vw, 15px);
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.03em;
    text-align: center;
    transform: rotate(8deg);
  }

  .ha-code {
    position: absolute;
    top: 11%;
    left: 0;
    z-index: 2;
    width: 79%;
    overflow: hidden;
    border: 1.5px solid rgba(255, 255, 255, 0.14);
    border-radius: 18px;
    background: #1b1a17;
    color: #f8f2e8;
    box-shadow:
      0 26px 50px rgba(29, 28, 25, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.06);
    transform: rotate(-3deg);
  }

  .ha-window {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.025);
  }

  .ha-dots {
    display: flex;
    gap: 5px;
  }

  .ha-dots i {
    display: block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #49443d;
  }

  .ha-dots i:first-child {
    background: var(--accent);
  }

  .ha-file {
    color: rgba(255, 253, 248, 0.42);
    font-family: var(--font-mono);
    font-size: 9.5px;
    letter-spacing: 0.02em;
  }

  .ha-code-block {
    margin: 0;
    padding: 14px 16px 17px;
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: clamp(10.5px, 1.2vw, 13px);
    line-height: 1.95;
    tab-size: 2;
    white-space: pre;
  }

  .ha-code-block code {
    font-family: inherit;
  }

  .tok-key {
    color: #ff9f85;
  }

  .tok-fn {
    color: #f6d27a;
  }

  .tok-num {
    color: #9fc4ef;
  }

  .tok-sel {
    color: #ffb39b;
  }

  .tok-prop {
    color: #f6d27a;
  }

  .tok-val {
    color: #b9d8c5;
  }

  .ha-preview {
    position: absolute;
    right: 0;
    bottom: 3%;
    z-index: 3;
    width: 57%;
    overflow: hidden;
    border: 2px solid var(--ink);
    border-radius: 16px;
    background: #fff8ea;
    box-shadow: 5px 5px 0 var(--ink);
    transform: rotate(2.5deg);
  }

  .ha-preview-head {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(29, 28, 25, 0.1);
    background: rgba(255, 255, 255, 0.42);
    color: var(--muted);
    font-size: 11px;
    font-weight: 700;
  }

  .ha-mini-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #37a07b;
  }

  .ha-size {
    margin-left: auto;
    color: var(--muted-2);
    font-family: var(--font-mono);
    font-size: 8.5px;
    font-weight: 500;
  }

  .ha-preview-body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 14px;
  }

  .ha-china-body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
    padding: 12px 13px 14px;
  }

  .ha-china-label {
    color: #9c3827;
    font-size: clamp(8.5px, 0.8vw, 11px);
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.3;
  }

  .ha-china-title {
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(13px, 1.3vw, 16px);
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.03em;
  }

  .ha-china-check {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 7px;
    border: 1px solid rgba(35, 116, 87, 0.2);
    border-radius: 999px;
    background: #e2f1e9;
    color: #1d5c46;
    font-size: clamp(8.5px, 0.9vw, 11px);
    font-weight: 700;
    line-height: 1.3;
    white-space: nowrap;
  }

  .ha-china-mark {
    font-size: 0.92em;
    font-weight: 800;
  }

  .ha-mini-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0.58em 1em;
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    background: var(--accent);
    box-shadow: 2px 2px 0 var(--ink);
    color: var(--ink);
    font-size: clamp(11px, 1.1vw, 13.5px);
    font-weight: 800;
    line-height: 1.2;
    white-space: nowrap;
  }

  .ha-mini-caption {
    color: var(--muted);
    font-size: clamp(9.5px, 0.9vw, 12px);
    font-weight: 600;
  }

  .ha-mini-counter {
    display: inline-flex;
    align-items: center;
    gap: 0.6em;
    padding: 0.55em 0.9em;
    border: 1.5px solid var(--ink);
    border-radius: 12px;
    background: #fffdf8;
    box-shadow: 2px 2px 0 var(--ink);
    color: var(--ink);
    font-size: clamp(11px, 1.1vw, 13.5px);
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
  }

  .ha-mini-label {
    color: var(--muted);
    font-size: 0.86em;
    font-weight: 600;
  }

  .ha-mini-counter strong {
    color: var(--accent-strong);
    font-family: var(--font-serif);
    font-size: 1.45em;
    line-height: 1;
  }

  .ha-spark {
    position: absolute;
    z-index: 5;
    color: var(--ink);
  }

  .spark-one {
    bottom: 2%;
    left: 2%;
    transform: rotate(-12deg);
  }

  .spark-two {
    top: 30%;
    right: -1%;
    color: var(--ink);
    transform: rotate(10deg);
  }

  /* ---------- resume strip ---------- */
  .resume-card {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(170px, 0.55fr) auto;
    align-items: center;
    gap: clamp(20px, 3vw, 38px);
    margin-top: clamp(26px, 4vw, 44px);
    padding: clamp(24px, 3vw, 34px) clamp(22px, 3vw, 36px);
    overflow: hidden;
    border-radius: 26px;
    background: var(--ink);
    color: var(--rail-text);
    box-shadow: 0 22px 44px rgba(29, 28, 25, 0.12);
  }

  .resume-card::after {
    content: '';
    position: absolute;
    top: -110px;
    right: -80px;
    width: 290px;
    height: 290px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 101, 66, 0.3) 2px, transparent 2.5px);
    background-size: 16px 16px;
    pointer-events: none;
  }

  .resume-main,
  .resume-progress,
  .resume-cta {
    position: relative;
    z-index: 1;
  }

  .resume-tag {
    display: inline-block;
    margin-bottom: 9px;
    color: var(--yellow);
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .resume-main h2 {
    font-family: var(--font-serif);
    font-size: clamp(24px, 2.3vw, 31px);
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.04em;
    color: #fffaf1;
  }

  .resume-main p {
    max-width: 500px;
    margin-top: 8px;
    color: var(--rail-muted);
    font-size: 14px;
    line-height: 1.65;
  }

  .resume-progress {
    min-width: 0;
  }

  .resume-progress-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    color: #d3cbc0;
    font-size: 12px;
    font-weight: 600;
  }

  .resume-progress-top strong {
    color: #fffaf1;
    font-family: var(--font-serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1;
  }

  .resume-bar {
    height: 7px;
    margin-top: 10px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.12);
  }

  .resume-bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--accent), #ff9b7e);
    transition: width 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  .resume-count {
    display: block;
    margin-top: 7px;
    color: var(--rail-muted);
    font-size: 11.5px;
  }

  .resume-cta {
    min-height: 48px;
  }

  /* ---------- curriculum ---------- */
  .curriculum {
    margin-top: clamp(48px, 6vw, 82px);
    scroll-margin-top: 26px;
  }

  .curriculum-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
    margin-bottom: 18px;
  }

  .curriculum-head h2 {
    margin-top: 13px;
    font-family: var(--font-serif);
    font-size: clamp(30px, 3.2vw, 43px);
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.045em;
  }

  .curriculum-desc {
    max-width: 340px;
    padding-bottom: 4px;
    color: var(--muted);
    font-size: 14.5px;
    line-height: 1.7;
  }

  .chapter {
    display: grid;
    grid-template-columns: 218px minmax(0, 1fr);
    gap: clamp(24px, 3.5vw, 44px);
    padding: 32px 0;
    border-top: 1px solid var(--line);
  }

  .chapter:last-child {
    padding-bottom: 8px;
  }

  .chapter-number {
    display: block;
    margin-bottom: 10px;
    color: var(--chapter-color);
    font-family: var(--font-serif);
    font-size: 45px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.06em;
  }

  .chapter-intro h3 {
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.04em;
  }

  .chapter-subtitle {
    margin-top: 5px;
    color: var(--chapter-color);
    font-size: 13.5px;
    font-weight: 700;
  }

  .chapter-desc {
    margin-top: 13px;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.7;
  }

  .chapter-count {
    display: inline-block;
    margin-top: 16px;
    padding-top: 10px;
    border-top: 2px solid var(--chapter-soft);
    color: var(--muted-2);
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  .chapter-lessons {
    display: flex;
    flex-direction: column;
    gap: 9px;
    min-width: 0;
  }

  .lesson-card {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr) auto 34px;
    align-items: center;
    gap: 14px;
    padding: 13px 14px 13px 16px;
    border: 1px solid var(--line);
    border-radius: 17px;
    background: rgba(255, 253, 248, 0.74);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease,
      background-color 0.2s ease;
  }

  .lesson-card:hover {
    border-color: var(--chapter-color);
    background: var(--white);
    box-shadow: 4px 4px 0 var(--chapter-color);
    transform: translate(-2px, -2px);
  }

  .lesson-num {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: var(--chapter-soft);
    color: var(--chapter-color);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: -0.03em;
  }

  .lesson-main {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .lesson-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .lesson-title {
    color: var(--ink);
    font-size: 15.5px;
    font-weight: 700;
    line-height: 1.4;
    letter-spacing: -0.01em;
  }

  .done-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 2px 7px;
    border-radius: 999px;
    background: var(--green-soft);
    color: var(--green);
    font-size: 10.5px;
    font-weight: 800;
    line-height: 1.5;
    white-space: nowrap;
  }

  .lesson-sub {
    color: var(--muted);
    font-size: 13px;
    line-height: 1.55;
  }

  .lesson-time {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--muted-2);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }

  .lesson-go {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--line);
    border-radius: 50%;
    color: var(--ink-3);
    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease,
      transform 0.2s ease;
  }

  .lesson-card:hover .lesson-go {
    border-color: var(--chapter-color);
    background: var(--chapter-color);
    color: #fffaf2;
    transform: rotate(8deg);
  }

  .storage-note {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    margin-top: 34px;
    color: var(--muted-2);
    font-size: 12.5px;
    line-height: 1.5;
    text-align: center;
  }

  .storage-note :global(svg) {
    flex: none;
  }

  @keyframes rise-in {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 1040px) {
    .hero {
      grid-template-columns: 1fr;
      min-height: 0;
      gap: 20px;
    }

    .hero-copy {
      max-width: 680px;
    }

    .hero-art {
      justify-self: center;
      width: min(100%, 430px);
      margin-top: 8px;
    }
  }

  @media (max-width: 900px) {
    .resume-card {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .resume-cta {
      justify-self: start;
    }

    .curriculum-head {
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }

    .curriculum-desc {
      max-width: 520px;
    }

    .chapter {
      grid-template-columns: 1fr;
      gap: 18px;
      padding: 28px 0;
    }

    .chapter-intro {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: 14px;
      align-items: baseline;
    }

    .chapter-number {
      grid-row: span 2;
      margin: 0;
      font-size: 43px;
    }

    .chapter-intro h3 {
      font-size: 24px;
    }

    .chapter-subtitle {
      margin-top: 0;
    }

    .chapter-desc {
      grid-column: 1 / -1;
      margin-top: 10px;
    }

    .chapter-count {
      grid-column: 1 / -1;
      margin-top: 12px;
    }
  }

  @media (max-width: 600px) {
    .home {
      padding-top: 26px;
      padding-bottom: 42px;
    }

    .hero h1 {
      font-size: clamp(41px, 12.3vw, 54px);
    }

    .hero-actions {
      align-items: stretch;
    }

    .hero-actions .btn {
      flex: 1 1 auto;
    }

    .hero-cta {
      flex-basis: 100% !important;
    }

    .hero-stats {
      margin-top: 27px;
    }

    .hero-stats > div {
      padding: 0 17px;
    }

    .hero-art {
      width: min(100%, 360px);
    }

    .resume-card {
      border-radius: 22px;
    }

    .resume-cta {
      width: 100%;
      justify-self: stretch;
    }

    .lesson-card {
      grid-template-columns: 34px minmax(0, 1fr) 32px;
      gap: 11px;
      padding: 12px 11px 12px 12px;
      border-radius: 15px;
    }

    .lesson-num {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      font-size: 11px;
    }

    .lesson-time {
      display: none;
    }

    .lesson-title {
      font-size: 14.5px;
    }

    .lesson-sub {
      font-size: 12.5px;
    }

    .lesson-go {
      width: 32px;
      height: 32px;
    }

    .storage-note {
      align-items: flex-start;
      margin-top: 26px;
      text-align: left;
    }
  }
</style>
