<script>
  import {
    ArrowRight,
    BookOpen,
    Braces,
    Check,
    CircleCheck,
    Hammer,
    Info,
    PackageCheck,
    Route,
    Terminal,
  } from 'lucide-svelte';
  import { staticBuildGuide as guide } from '../data/staticBuild.js';
  import RichText from './RichText.svelte';

  const roleIcons = {
    svelte: Braces,
    kit: Route,
    vite: Hammer,
  };
</script>

<div class="build-view">
  <header class="build-head" aria-labelledby="build-title">
    <p class="eyebrow">{guide.eyebrow}</p>
    <h1 id="build-title">{guide.title}</h1>
    <p class="build-lead"><RichText text={guide.lead} /></p>

    <div class="hero-route" aria-hidden="true">
      <span>소스</span>
      <i>→</i>
      <span>프리렌더</span>
      <i>→</i>
      <span>build/</span>
      <i>→</i>
      <span>방문자</span>
    </div>

    <div class="scope-note">
      <span class="scope-icon" aria-hidden="true"><Info size={18} strokeWidth={2} /></span>
      <p><RichText text={guide.scopeNote} /></p>
    </div>
  </header>

  <div class="summary-banner">
    <span class="summary-label">한 줄 요약</span>
    <p><RichText text={guide.summary} /></p>
  </div>

  <section class="roles-section" aria-labelledby="roles-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Three tools</p>
        <h2 id="roles-title">Svelte, SvelteKit, Vite는 역할이 달라요</h2>
      </div>
      <p class="section-note">세 도구가 한 팀처럼 움직입니다.</p>
    </div>

    <div class="role-grid">
      {#each guide.roles as role (role.id)}
        {const Icon = roleIcons[role.id]}
        <article class="role-card">
          <span class="role-icon" aria-hidden="true">
            <Icon size={22} strokeWidth={1.9} />
          </span>
          <p class="role-name">{role.name}</p>
          <h3>{role.role}</h3>
          <p class="role-text"><RichText text={role.text} /></p>
        </article>
      {/each}
    </div>
  </section>

  <section class="pipeline-section" aria-labelledby="pipeline-title">
    <div class="section-heading pipeline-heading">
      <div>
        <p class="section-kicker">Source → static files</p>
        <h2 id="pipeline-title">소스가 정적 파일이 되는 여섯 단계</h2>
      </div>
      <p class="section-note"><RichText text="`npm run build`를 실행하면 이 순서로 진행돼요." /></p>
    </div>

    <div class="flow-panel">
      <ol class="build-flow">
        {#each guide.flow as step (step.id)}
          <li class="flow-step">
            <span class="flow-num" aria-hidden="true">{step.number}</span>
            <div class="flow-body">
              <h3>{step.title}</h3>
              <p><RichText text={step.text} /></p>
              {#if step.code}
                <div class="code-block">
                  <div class="code-head">
                    <span>{step.code.label}</span>
                    <span class="code-lang">{step.code.language}</span>
                  </div>
                  <!-- 키보드만으로도 가로로 긴 코드를 살펴볼 수 있게 포커스를 받게 해요. -->
                  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
                  <pre tabindex="0" aria-label={`${step.code.label} 코드`}><code>{step.code.code}</code></pre>
                </div>
              {/if}
            </div>
          </li>
        {/each}
      </ol>
    </div>
  </section>

  <section class="moments-section" aria-labelledby="moments-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Three moments</p>
        <h2 id="moments-title">개발 중, 빌드, 배포 후는 서로 달라요</h2>
      </div>
      <p class="section-note">Vite 서버가 실행되는 시점도 여기서 구분해요.</p>
    </div>

    <div class="moment-grid">
      {#each guide.moments as moment (moment.label)}
        <article class="moment-card">
          <span class="moment-label">{moment.label}</span>
          <code class="moment-command">{moment.command}</code>
          <h3>{moment.title}</h3>
          <p><RichText text={moment.text} /></p>
        </article>
      {/each}
    </div>
  </section>

  <section class="project-section" aria-labelledby="project-title">
    <div class="project-head">
      <div>
        <p class="section-kicker">In this project</p>
        <h2 id="project-title">{guide.project.title}</h2>
      </div>
      <p class="project-lead">{guide.project.lead}</p>
    </div>

    <div class="runtime-card">
      <p class="runtime-kicker">
        <span class="live-dot" aria-hidden="true"></span>
        체크리스트가 살아나는 순서
      </p>
      <ol class="runtime-flow">
        {#each guide.project.runtime as item, index (item)}
          <li>
            <span class="runtime-num" aria-hidden="true">{index + 1}</span>
            <p><RichText text={item} /></p>
          </li>
        {/each}
      </ol>
    </div>

    <div class="fact-grid">
      {#each guide.project.facts as fact (fact.title)}
        <article class="fact-card">
          <span class="fact-check" aria-hidden="true"><Check size={15} strokeWidth={2.7} /></span>
          <h3>{fact.title}</h3>
          <p><RichText text={fact.text} /></p>
        </article>
      {/each}
    </div>
  </section>

  <section class="faq-section" aria-labelledby="faq-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Common questions</p>
        <h2 id="faq-title">헷갈리기 쉬운 것들</h2>
      </div>
      <p class="section-note">궁금한 항목을 눌러 답을 펼쳐 보세요.</p>
    </div>

    <div class="faq-list">
      {#each guide.faqs as faq (faq.question)}
        <details class="faq-item">
          <summary>
            <span>{faq.question}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </summary>
          <p><RichText text={faq.answer} /></p>
        </details>
      {/each}
    </div>
  </section>

  <div class="build-end">
    <section class="verify-card" aria-labelledby="verify-title">
      <p class="verify-kicker"><Terminal size={15} strokeWidth={2} aria-hidden="true" /> Try it</p>
      <h2 id="verify-title">{guide.verify.title}</h2>
      <p class="verify-lead"><RichText text={guide.verify.lead} /></p>
      <ol class="verify-list">
        {#each guide.verify.steps as step, index (step.title)}
          <li>
            <span aria-hidden="true">{index + 1}</span>
            <div>
              <strong>{step.title}</strong>
              <p><RichText text={step.text} /></p>
            </div>
          </li>
        {/each}
      </ol>
    </section>

    <aside class="next-links" aria-label="관련 코스로 이동">
      <span class="next-icon" aria-hidden="true"><PackageCheck size={22} strokeWidth={1.9} /></span>
      <p class="next-kicker">Continue the course</p>
      <h2>이제 직접 만들어 볼까요?</h2>
      <p class="next-lead">
        실제 ‘중국갈때’ 폴더에서 1단계부터 시작하고, 마지막 8단계에서 이 흐름을 직접 확인하세요.
      </p>
      <div class="next-actions">
        {#each guide.links as link (link.href)}
          <a
            class={['btn', link.primary ? 'btn-primary' : 'btn-outline']}
            href={link.href}
          >
            {#if link.primary}
              <CircleCheck size={17} strokeWidth={2.2} aria-hidden="true" />
            {:else}
              <BookOpen size={17} strokeWidth={2} aria-hidden="true" />
            {/if}
            {link.label}
            <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
          </a>
        {/each}
      </div>
    </aside>
  </div>
</div>

<style>
  .build-view {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(28px, 4vw, 52px) clamp(20px, 4vw, 46px) 68px;
  }

  .build-head {
    max-width: 920px;
  }

  .build-head h1 {
    margin-top: 15px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(38px, 4.8vw, 60px);
    font-weight: 800;
    line-height: 1.16;
    letter-spacing: -0.055em;
  }

  .build-lead {
    max-width: 780px;
    margin-top: 18px;
    color: var(--muted);
    font-size: 17.5px;
    line-height: 1.85;
  }

  .hero-route {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 22px;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 11.5px;
    font-weight: 600;
  }

  .hero-route span {
    padding: 6px 10px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: rgba(255, 253, 248, 0.68);
    color: var(--ink-3);
  }

  .hero-route span:nth-of-type(2) {
    border-color: rgba(35, 116, 87, 0.2);
    background: var(--green-soft);
    color: var(--green);
  }

  .hero-route i {
    color: var(--muted-2);
    font-style: normal;
  }

  .scope-note {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    max-width: 860px;
    margin-top: 23px;
    padding: 14px 16px;
    border: 1px solid rgba(166, 106, 22, 0.18);
    border-radius: 16px;
    background: var(--yellow-soft);
  }

  .scope-icon {
    flex: none;
    padding-top: 2px;
    color: #916015;
  }

  .scope-note p {
    color: #6d552d;
    font-size: 13.5px;
    line-height: 1.7;
  }

  .summary-banner {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-top: 30px;
    padding: 23px 27px;
    border-radius: 22px;
    background: var(--ink);
    color: var(--paper);
  }

  .summary-label {
    flex: none;
    color: var(--yellow);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .summary-banner p {
    color: #f7f2e8;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.7;
  }

  .summary-banner :global(.rich-text code) {
    border-color: rgba(255, 253, 248, 0.12);
    background: rgba(255, 253, 248, 0.12);
    color: #ffd3c5;
  }

  .roles-section,
  .pipeline-section,
  .moments-section,
  .faq-section {
    margin-top: 38px;
  }

  .section-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 22px;
    margin-bottom: 17px;
  }

  .section-kicker {
    color: var(--accent-strong);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.09em;
  }

  .section-heading h2,
  .project-head h2,
  .verify-card h2 {
    margin-top: 5px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(25px, 2.6vw, 34px);
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.045em;
  }

  .section-note {
    max-width: 330px;
    padding-bottom: 5px;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.65;
    text-align: right;
  }

  .role-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
  }

  .role-card {
    min-width: 0;
    padding: 22px 21px 23px;
    border: 1px solid var(--line);
    border-radius: 22px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .role-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: var(--accent-soft);
    color: var(--accent-strong);
  }

  .role-card:nth-child(2) .role-icon {
    background: var(--green-soft);
    color: var(--green);
  }

  .role-card:nth-child(3) .role-icon {
    background: #e5ebf7;
    color: #405f9b;
  }

  .role-name {
    margin-top: 16px;
    color: var(--accent-strong);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .role-card h3 {
    margin-top: 4px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 18px;
    font-weight: 800;
    line-height: 1.45;
    letter-spacing: -0.035em;
  }

  .role-text {
    margin-top: 9px;
    color: var(--ink-3);
    font-size: 14px;
    line-height: 1.8;
  }

  .flow-panel {
    padding: clamp(22px, 3vw, 35px);
    border: 1px solid var(--line);
    border-radius: 26px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .build-flow {
    display: flex;
    flex-direction: column;
  }

  .flow-step {
    position: relative;
    display: grid;
    grid-template-columns: 46px minmax(0, 1fr);
    gap: 16px;
    min-width: 0;
    padding-bottom: 30px;
  }

  .flow-step:last-child {
    padding-bottom: 0;
  }

  .flow-step:not(:last-child)::before {
    content: '';
    position: absolute;
    top: 43px;
    bottom: 0;
    left: 22px;
    width: 1px;
    background: var(--line-strong);
  }

  .flow-num {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 45px;
    height: 45px;
    border: 1px solid var(--line-strong);
    border-radius: 14px;
    background: var(--cream);
    color: #9c3827;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
  }

  .flow-body {
    min-width: 0;
    padding-top: 2px;
  }

  .flow-body h3 {
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: clamp(20px, 2vw, 26px);
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.04em;
  }

  .flow-body > p {
    margin-top: 8px;
    color: var(--ink-3);
    font-size: 15.5px;
    line-height: 1.85;
  }

  .code-block {
    margin-top: 14px;
    overflow: hidden;
    border: 1px solid rgba(29, 28, 25, 0.72);
    border-radius: 16px;
    background: #1d1c19;
  }

  .code-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 38px;
    padding: 6px 14px;
    border-bottom: 1px solid rgba(255, 253, 248, 0.1);
    background: #26241f;
    color: #d2c9ba;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.5;
  }

  .code-lang {
    flex: none;
    color: #81796c;
    font-size: 9.5px;
    text-transform: uppercase;
  }

  .code-block pre {
    margin: 0;
    padding: 15px 17px 17px;
    overflow-x: auto;
    color: #f0eadf;
    font-family: var(--font-mono);
    font-size: 12.5px;
    line-height: 1.75;
    tab-size: 2;
    white-space: pre;
    scrollbar-color: #5e574c #1d1c19;
  }

  .code-block pre:focus-visible {
    outline-offset: -4px;
  }

  .moment-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
  }

  .moment-card {
    min-width: 0;
    padding: 21px 20px 22px;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: var(--cream);
  }

  .moment-label {
    color: #916015;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .moment-command {
    display: inline-block;
    margin-top: 10px;
    padding: 4px 8px;
    border-radius: 7px;
    background: var(--ink);
    color: #fff6e8;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
  }

  .moment-card h3 {
    margin-top: 12px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 18px;
    font-weight: 800;
    line-height: 1.45;
    letter-spacing: -0.035em;
  }

  .moment-card p {
    margin-top: 8px;
    color: var(--ink-3);
    font-size: 14px;
    line-height: 1.8;
  }

  .project-section {
    margin-top: 40px;
    padding: clamp(22px, 3vw, 34px);
    border: 1px solid var(--line);
    border-radius: 27px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .project-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
  }

  .project-lead {
    max-width: 350px;
    padding-bottom: 5px;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.7;
    text-align: right;
  }

  .runtime-card {
    margin-top: 24px;
    padding: 19px 20px 21px;
    border: 1px solid rgba(35, 116, 87, 0.16);
    border-radius: 20px;
    background: #eff7f1;
  }

  .runtime-kicker {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #2a654f;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #3c9d77;
    box-shadow: 0 0 0 4px rgba(60, 157, 119, 0.12);
  }

  .runtime-flow {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 26px;
    margin-top: 15px;
  }

  .runtime-flow li {
    position: relative;
    min-width: 0;
  }

  .runtime-flow li:not(:last-child)::after {
    content: '→';
    position: absolute;
    top: 12px;
    right: -19px;
    color: #83ad9c;
    font-size: 15px;
  }

  .runtime-num {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border: 1px solid rgba(35, 116, 87, 0.2);
    border-radius: 50%;
    background: #fffdf8;
    color: #237457;
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 700;
  }

  .runtime-flow p {
    margin-top: 7px;
    color: #315e4c;
    font-size: 12.5px;
    line-height: 1.65;
  }

  .runtime-flow :global(.rich-text code) {
    border-color: rgba(35, 116, 87, 0.12);
    background: rgba(255, 253, 248, 0.65);
    color: #1e6148;
  }

  .fact-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 15px;
  }

  .fact-card {
    min-width: 0;
    padding: 18px 18px 19px;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: rgba(251, 248, 241, 0.7);
  }

  .fact-check {
    display: grid;
    place-items: center;
    width: 27px;
    height: 27px;
    border-radius: 9px;
    background: var(--green-soft);
    color: var(--green);
  }

  .fact-card h3 {
    margin-top: 12px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 17px;
    font-weight: 800;
    line-height: 1.5;
    letter-spacing: -0.03em;
  }

  .fact-card p {
    margin-top: 7px;
    color: var(--ink-3);
    font-size: 13.5px;
    line-height: 1.8;
  }

  .faq-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .faq-item {
    border: 1px solid var(--line);
    border-radius: 17px;
    background: rgba(255, 253, 248, 0.7);
  }

  .faq-item summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 54px;
    padding: 13px 17px;
    color: var(--ink);
    font-size: 15px;
    font-weight: 700;
    line-height: 1.55;
    cursor: pointer;
    list-style: none;
  }

  .faq-item summary::-webkit-details-marker {
    display: none;
  }

  .faq-plus {
    display: grid;
    flex: none;
    place-items: center;
    width: 28px;
    height: 28px;
    border: 1px solid var(--line);
    border-radius: 50%;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 16px;
    line-height: 1;
    transition:
      background-color 0.18s ease,
      transform 0.18s ease;
  }

  .faq-item[open] .faq-plus {
    background: var(--ink);
    color: #fffaf1;
    transform: rotate(45deg);
  }

  .faq-item p {
    padding: 0 17px 17px;
    color: var(--ink-3);
    font-size: 14px;
    line-height: 1.8;
  }

  .build-end {
    display: grid;
    grid-template-columns: minmax(0, 1.12fr) minmax(280px, 0.88fr);
    align-items: stretch;
    gap: 15px;
    margin-top: 38px;
  }

  .verify-card {
    min-width: 0;
    padding: clamp(21px, 2.6vw, 30px);
    border: 1px solid rgba(35, 116, 87, 0.18);
    border-radius: 25px;
    background: #f0f8f3;
  }

  .verify-kicker {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .verify-card h2 {
    margin-top: 5px;
  }

  .verify-lead {
    margin-top: 9px;
    color: #456958;
    font-size: 13.5px;
    line-height: 1.75;
  }

  .verify-list {
    display: flex;
    flex-direction: column;
    gap: 13px;
    margin-top: 17px;
  }

  .verify-list li {
    display: flex;
    align-items: flex-start;
    gap: 11px;
  }

  .verify-list li > span {
    display: grid;
    flex: none;
    place-items: center;
    width: 25px;
    height: 25px;
    border: 1px solid rgba(35, 116, 87, 0.24);
    border-radius: 50%;
    background: rgba(255, 253, 248, 0.7);
    color: var(--green);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
  }

  .verify-list strong {
    display: block;
    color: #234f3f;
    font-size: 13.5px;
    font-weight: 800;
    line-height: 1.55;
  }

  .verify-list p {
    margin-top: 2px;
    color: #456958;
    font-size: 12.5px;
    line-height: 1.7;
  }

  .next-links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
    padding: clamp(21px, 2.6vw, 30px);
    border: 1px solid var(--line);
    border-radius: 25px;
    background: var(--white);
    box-shadow: var(--shadow-sm);
  }

  .next-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: var(--accent-soft);
    color: var(--accent-strong);
  }

  .next-kicker {
    margin-top: 15px;
    color: var(--accent-strong);
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.03em;
  }

  .next-links h2 {
    margin-top: 3px;
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 25px;
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.04em;
  }

  .next-lead {
    margin-top: 8px;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.75;
  }

  .next-actions {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    width: 100%;
    margin-top: 18px;
  }

  .next-actions .btn {
    justify-content: flex-start;
    min-height: 46px;
    padding: 0 15px;
    font-size: 12.5px;
    white-space: normal;
    text-align: left;
    line-height: 1.4;
  }

  .next-actions .btn :global(svg:last-child) {
    margin-left: auto;
  }

  @media (max-width: 1020px) {
    .role-grid,
    .moment-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .role-card,
    .moment-card {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 13px;
      align-items: start;
    }

    .role-icon,
    .moment-label {
      grid-row: span 3;
    }

    .role-name,
    .moment-label {
      margin-top: 1px;
    }

    .role-card h3,
    .moment-card h3 {
      margin-top: 0;
    }

    .role-text,
    .moment-card p {
      grid-column: 2;
    }

    .moment-command {
      grid-column: 2;
      justify-self: start;
    }

    .build-end {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 900px) {
    .runtime-flow {
      grid-template-columns: minmax(0, 1fr);
      gap: 17px;
    }

    .runtime-flow li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      column-gap: 10px;
    }

    .runtime-flow li::after {
      display: none !important;
    }

    .runtime-flow p {
      margin-top: 0;
    }
  }

  @media (max-width: 760px) {
    .build-view {
      padding-top: 23px;
      padding-bottom: 50px;
    }

    .build-head h1 {
      font-size: clamp(35px, 10.6vw, 48px);
    }

    .build-lead {
      font-size: 16px;
    }

    .summary-banner {
      align-items: flex-start;
      flex-direction: column;
      gap: 8px;
      padding: 18px 19px;
    }

    .summary-banner p {
      font-size: 14.5px;
    }

    .section-heading,
    .project-head {
      align-items: flex-start;
      flex-direction: column;
      gap: 8px;
    }

    .section-note,
    .project-lead {
      max-width: none;
      padding-bottom: 0;
      text-align: left;
    }

    .flow-panel,
    .project-section {
      padding: 19px 16px 21px;
      border-radius: 22px;
    }

    .flow-step {
      grid-template-columns: 38px minmax(0, 1fr);
      gap: 11px;
    }

    .flow-step:not(:last-child)::before {
      top: 37px;
      left: 18px;
    }

    .flow-num {
      width: 37px;
      height: 37px;
      border-radius: 12px;
      font-size: 10.5px;
    }

    .flow-body > p {
      font-size: 14.5px;
    }

    .code-head {
      align-items: flex-start;
      flex-direction: column;
      gap: 2px;
      padding: 8px 12px;
    }

    .code-block pre {
      padding: 13px 12px 15px;
      font-size: 11.5px;
    }

    .fact-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .faq-item summary {
      padding: 12px 14px;
      font-size: 14px;
    }

    .faq-item p {
      padding: 0 14px 15px;
      font-size: 13.5px;
    }

    .next-actions .btn {
      min-height: 48px;
    }
  }

</style>
