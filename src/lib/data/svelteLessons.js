export const svelteChapters = [
  {
    id: 'svelte-basics',
    number: '01',
    title: 'Svelte 첫걸음',
    subtitle: '컴포넌트와 반응성',
    description: 'Svelte 컴포넌트의 생김새와, 값이 바뀔 때 화면이 따라 바뀌는 원리를 배워요.',
    color: '#e85532',
    soft: '#ffe7de',
  },
  {
    id: 'svelte-render',
    number: '02',
    title: '화면 그리기',
    subtitle: '조건, 목록, 입력',
    description: '조건과 목록, 입력을 다루며 작은 할 일 앱을 만들기 시작해요.',
    color: '#2d7457',
    soft: '#e2f0e8',
  },
  {
    id: 'svelte-components',
    number: '03',
    title: '컴포넌트로 나누기',
    subtitle: 'props와 이벤트',
    description: '할 일 앱을 재사용 가능한 컴포넌트로 나누고, 데이터와 이벤트를 연결해요.',
    color: '#405f9b',
    soft: '#e5ebf7',
  },
  {
    id: 'svelte-app',
    number: '04',
    title: '진짜 앱으로 완성',
    subtitle: '저장, 배려, 그리고 완성',
    description: '새로고침해도 남도록 저장하고, 모두가 쓰기 편하게 다듬고, 필터로 완성해요.',
    color: '#a66a16',
    soft: '#f8ecd5',
  },
];

/* ------------------------------------------------------------------ */
/* Shared app styles used by the todo-app lessons (6–12)              */
/* ------------------------------------------------------------------ */

const APP_BASE_CSS = `
  .app {
    width: 100%;
    max-width: 460px;
    padding: 26px 24px 20px;
    border: 2px solid #1f1d1a;
    border-radius: 26px;
    background: #ffffff;
    box-shadow: 7px 7px 0 #ff6542;
  }

  .app-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 8px 0 0;
    color: #1f1d1a;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 28px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.04em;
  }

  .lead {
    margin-top: 7px;
    color: #766e62;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .badge {
    display: inline-flex;
    flex: none;
    align-items: center;
    min-height: 26px;
    padding: 0 9px;
    border-radius: 999px;
    background: #fff1d5;
    color: #855812;
    font-size: 9.5px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  .composer {
    display: flex;
    gap: 8px;
    margin-top: 19px;
  }

  .composer input {
    flex: 1;
    min-width: 0;
    height: 46px;
    padding: 0 14px;
    border: 1.5px solid #1f1d1a;
    border-radius: 13px;
    background: #fffdf8;
    color: #1f1d1a;
    font: inherit;
    font-size: 12.5px;
  }

  .composer input:focus {
    outline: none;
    border-color: #ff6542;
    box-shadow: 0 0 0 3px rgba(255, 101, 66, 0.16);
  }

  .composer input::placeholder {
    color: #999084;
  }

  .add {
    flex: none;
    height: 46px;
    padding: 0 17px;
    border: 1.5px solid #1f1d1a;
    border-radius: 13px;
    background: #ff6542;
    color: #1f1d1a;
    font: inherit;
    font-size: 12.5px;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 3px 3px 0 #1f1d1a;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
  }

  .add:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 #1f1d1a;
  }

  .add:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 #1f1d1a;
  }

  .todo-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 16px 0 0;
    padding: 0;
    list-style: none;
  }

  .summary {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 16px;
    padding-top: 13px;
    border-top: 1px dashed #ded6c9;
    color: #7a7266;
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1.5;
  }

  .summary .dot {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ff6542;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

const INLINE_ITEM_CSS = `
  .item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 12px;
    border: 1px solid #e6ded2;
    border-radius: 14px;
    background: #fffdf8;
  }

  .mark {
    flex: none;
    width: 8px;
    height: 8px;
    border: 2px solid #ff6542;
    border-radius: 50%;
  }

  .text {
    flex: 1;
    min-width: 0;
    color: #2a2722;
    font-size: 13px;
    line-height: 1.55;
    word-break: break-word;
  }
`;

const APP_INLINE_CSS = `${APP_BASE_CSS}\n${INLINE_ITEM_CSS}`;

const TODO_ITEM_CSS = `
  .item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 12px;
    border: 1px solid #e6ded2;
    border-radius: 14px;
    background: #fffdf8;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .item:hover {
    border-color: #cbbfad;
  }

  .check {
    display: grid;
    flex: none;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 1.5px solid #cfc5b5;
    border-radius: 50%;
    background: #ffffff;
    color: #b3a99b;
    font: inherit;
    font-size: 12px;
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
  }

  .check:hover {
    border-color: #237457;
    color: #237457;
  }

  .text {
    flex: 1;
    min-width: 0;
    color: #2a2722;
    font-size: 13px;
    line-height: 1.55;
    word-break: break-word;
    transition: color 0.18s ease;
  }

  .remove {
    display: grid;
    flex: none;
    place-items: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: #a79e92;
    font: inherit;
    font-size: 17px;
    line-height: 1;
    cursor: pointer;
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .remove:hover {
    background: #f5ebe5;
    color: #b93a2c;
  }
`;

const TODO_ITEM_DONE_CSS = `
  .item.done {
    border-color: #cfe2d6;
    background: #f3faf5;
  }

  .item.done .check {
    border-color: #237457;
    background: #237457;
    color: #ffffff;
  }

  .item.done .text {
    color: #8a8276;
    text-decoration: line-through;
  }
`;

const FILTER_CSS = `
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 16px;
  }

  .filter {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 32px;
    padding: 0 11px;
    border: 1px solid #e2dacd;
    border-radius: 999px;
    background: #fffdf8;
    color: #6f675c;
    font: inherit;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.2;
    cursor: pointer;
    transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
  }

  .filter span {
    color: #a0988b;
    font-family: ui-monospace, monospace;
    font-size: 9.5px;
  }

  .filter:hover {
    border-color: #b9ad9b;
  }

  .filter.active {
    border-color: #1f1d1a;
    background: #1f1d1a;
    color: #fff8eb;
  }

  .filter.active span {
    color: #ffb59f;
  }

  .empty {
    margin-top: 16px;
    padding: 22px 16px;
    border: 1px dashed #d8cfc0;
    border-radius: 14px;
    background: #fffaf1;
    color: #8b8276;
    font-size: 12px;
    line-height: 1.65;
    text-align: center;
  }
`;

const TODO_SEED = `[
    { id: 1, text: 'Svelte 첫 컴포넌트 만들기', done: true },
    { id: 2, text: '$state로 화면 바꿔 보기', done: false },
    { id: 3, text: '할 일 앱 완성하기', done: false },
  ]`;

export const rawSvelteLessons = [
  {
    id: 'svelte-first-component',
    chapterId: 'svelte-basics',
    title: 'Svelte가 뭐예요? 첫 컴포넌트',
    subtitle: 'HTML, JavaScript, CSS를 한 파일에 담아 화면을 만들어요.',
    duration: '6분',
    level: '입문',
    idea: {
      title: 'Svelte는 "컴포넌트"라는 블록으로 화면을 만들어요',
      text: [
        'Svelte는 웹 화면을 만들기 위한 도구예요. `.svelte` 파일 하나가 작은 부품(컴포넌트)이 되고, 그 안에 화면의 구조(HTML), 움직임(JavaScript), 디자인(CSS)을 함께 담아요.',
        '`<script>`에는 JavaScript를, 태그에는 화면에 보여 줄 내용을, `<style>`에는 디자인을 적어요. JavaScript에서 만든 값을 화면에 넣을 때는 `{name}`처럼 중괄호를 써요. Svelte는 이 파일을 브라우저가 이해하는 JavaScript로 바꿔 주고, 값이 바뀌면 필요한 부분만 다시 그려요.',
      ],
      snippet: `<script>
  let name = 'Svelte';
</script>

<h1>안녕, {name}!</h1>

<style>
  h1 { color: #e85532; }
</style>`,
      caption: 'script는 머리, 태그는 화면, style은 옷이에요.',
      diagram: 'svelte-anatomy',
    },
    mission:
      '`<script>` 블록을 만들고 `let name = \'Svelte\';`을 저장한 뒤, 제목에서 `{name}`을 사용해 “안녕, Svelte!”가 보이게 해 보세요.',
    tip: 'Svelte 컴포넌트 파일은 보통 대문자로 시작하는 이름을 써요. 예: `App.svelte`, `TodoItem.svelte`.',
    files: [
      {
        name: 'App.svelte',
        starter: `<main class="card">
  <p class="eyebrow">MY FIRST COMPONENT</p>
  <h1>안녕, 여기에 이름!</h1>
  <p class="desc">이 화면은 Svelte 컴포넌트가 그린 결과예요.</p>
</main>

<style>
  .card {
    width: 100%;
    max-width: 420px;
    padding: 30px 28px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #ff6542;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.16em;
  }

  h1 {
    margin: 12px 0 0;
    color: #1f1d1a;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 38px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.05em;
  }

  .desc {
    margin-top: 12px;
    color: #6e675c;
    font-size: 13px;
    line-height: 1.7;
  }
</style>`,
        solution: `<script>
  let name = 'Svelte';
</script>

<main class="card">
  <p class="eyebrow">MY FIRST COMPONENT</p>
  <h1>안녕, {name}!</h1>
  <p class="desc">이 화면은 Svelte 컴포넌트가 그린 결과예요.</p>
</main>

<style>
  .card {
    width: 100%;
    max-width: 420px;
    padding: 30px 28px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #ff6542;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.16em;
  }

  h1 {
    margin: 12px 0 0;
    color: #1f1d1a;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 38px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.05em;
  }

  .desc {
    margin-top: 12px;
    color: #6e675c;
    font-size: 13px;
    line-height: 1.7;
  }
</style>`,
      },
    ],
    checks: [
      {
        id: 'script-block',
        label: '`<script>` 블록 만들기',
        test: (ctx) => /<script\b[^>]*>/i.test(ctx.source('App.svelte')),
      },
      {
        id: 'name-variable',
        label: '`name` 변수에 `\'Svelte\'` 저장하기',
        test: (ctx) => /\blet\s+name\s*=\s*['"]Svelte['"]\s*;?/.test(ctx.script('App.svelte')),
      },
      {
        id: 'name-interpolation',
        label: '제목 안에서 `{name}`으로 값 보여 주기',
        test: (ctx) =>
          /<h1\b[^>]*>[\s\S]*?\{\s*name\s*\}[\s\S]*?<\/h1>/i.test(ctx.markup('App.svelte')),
      },
    ],
    hints: [
      '파일 맨 위에 `<script>`와 `</script>`를 한 쌍으로 만들고, 그 사이에 `let name = \'Svelte\';`를 적어요.',
      '`<h1>`의 “여기에 이름” 부분을 지우고 `안녕, {name}!`처럼 중괄호 안에 변수 이름을 넣으면, Svelte가 `name`의 값으로 바꿔 화면에 보여 줘요.',
    ],
    takeaway: '.svelte 파일은 script(로직), markup(화면), style(디자인)으로 이루어진 컴포넌트다.',
  },

  {
    id: 'svelte-state',
    chapterId: 'svelte-basics',
    title: '$state: 바뀌는 값을 화면에 연결하기',
    subtitle: '버튼을 누르면 숫자가 저절로 바뀌는 카운터를 만들어요.',
    duration: '7분',
    level: '입문',
    idea: {
      title: '평범한 변수는 화면을 바꾸지 못해요',
      text: [
        '`let count = 0;`은 JavaScript 변수예요. 값을 바꿀 수는 있지만 Svelte는 그 변화를 화면에 알려 주지 않아요. 그래서 버튼을 눌러도 화면의 숫자는 그대로일 수 있어요.',
        '`$state(0)`라는 **룬(rune)**을 쓰면 달라져요. Svelte가 `count`를 읽고 쓰는 곳을 기억하고 있다가, 값이 바뀌면 `{count}`가 있는 부분을 자동으로 다시 그려요. `onclick={() => count += 1}`은 “버튼을 클릭하면 이 화살표 함수를 실행해”라는 뜻이에요.',
      ],
      snippet: `<script>
  let count = $state(0);
</script>

<button onclick={() => count += 1}>
  클릭 {count}
</button>

<style>
  button { padding: 10px 18px; }
</style>`,
      caption: '$state로 만든 값이 바뀌면 Svelte가 화면을 따라 바꿔 줘요.',
      diagram: 'state-flow',
    },
    mission:
      '`count`를 `$state(0)`으로 만들고, `-1` 버튼과 `+1` 버튼에 각각 `onclick`을 연결해 숫자가 늘고 줄어들게 해 보세요.',
    tip: '`onclick={() => count += 1}`에서 `count += 1`은 “count에 1을 더해서 다시 저장”이라는 뜻이에요. 화살표 함수는 “나중에 버튼을 눌렀을 때 실행할 동작”을 적는 방법이에요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  let count = 0;
</script>

<main class="app">
  <p class="eyebrow">SVELTE STATE</p>
  <h1>클릭한 횟수</h1>
  <p class="count">{count}</p>

  <div class="buttons">
    <button class="minus" type="button">-1</button>
    <button class="plus" type="button">+1</button>
  </div>

  <p class="hint">버튼을 눌러도 숫자가 그대로라면, 아직 state가 아니에요.</p>
</main>

<style>
  .app {
    width: 100%;
    max-width: 380px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
    text-align: center;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  .count {
    margin-top: 8px;
    color: #ff6542;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 64px;
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.04em;
  }

  .buttons {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 14px;
  }

  .buttons button {
    min-width: 64px;
    height: 46px;
    border: 1.5px solid #1f1d1a;
    border-radius: 13px;
    font: inherit;
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
  }

  .minus {
    background-color: #ffffff;
    color: #1f1d1a;
  }

  .plus {
    background-color: #1f1d1a;
    color: #fff8eb;
  }

  .hint {
    margin-top: 16px;
    color: #776f63;
    font-size: 11.5px;
    line-height: 1.6;
  }
</style>`,
        solution: `<script>
  let count = $state(0);
</script>

<main class="app">
  <p class="eyebrow">SVELTE STATE</p>
  <h1>클릭한 횟수</h1>
  <p class="count">{count}</p>

  <div class="buttons">
    <button class="minus" type="button" onclick={() => count -= 1}>-1</button>
    <button class="plus" type="button" onclick={() => count += 1}>+1</button>
  </div>

  <p class="hint">이제 버튼을 누르면 숫자가 바로 바뀌어요.</p>
</main>

<style>
  .app {
    width: 100%;
    max-width: 380px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
    text-align: center;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  .count {
    margin-top: 8px;
    color: #ff6542;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 64px;
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.04em;
  }

  .buttons {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 14px;
  }

  .buttons button {
    min-width: 64px;
    height: 46px;
    border: 1.5px solid #1f1d1a;
    border-radius: 13px;
    font: inherit;
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
  }

  .minus {
    background-color: #ffffff;
    color: #1f1d1a;
  }

  .plus {
    background-color: #1f1d1a;
    color: #fff8eb;
  }

  .hint {
    margin-top: 16px;
    color: #776f63;
    font-size: 11.5px;
    line-height: 1.6;
  }
</style>`,
      },
    ],
    checks: [
      {
        id: 'count-state',
        label: '`count`를 `$state(0)`으로 만들기',
        test: (ctx) => /\blet\s+count\s*=\s*\$state\(\s*0\s*\)/.test(ctx.script('App.svelte')),
      },
      {
        id: 'count-decrease',
        label: '`-1` 버튼을 누르면 count가 1 줄어들게 하기',
        test: (ctx) =>
          /count\s*-=\s*1|count--|count\s*=\s*count\s*-\s*1/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'count-increase',
        label: '`+1` 버튼을 누르면 count가 1 늘어나게 하기',
        test: (ctx) =>
          /count\s*\+=\s*1|count\+\+|count\s*=\s*count\s*\+\s*1/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'count-display',
        label: '화면에 `{count}`를 표시하기',
        test: (ctx) => /\{\s*count\s*\}/.test(ctx.markup('App.svelte')),
      },
    ],
    hints: [
      '`let count = 0;`을 `let count = $state(0);`으로 바꿔 보세요. `$state`는 “이 값이 바뀌면 화면도 다시 그려 줘”라고 Svelte에게 알려 주는 표시예요.',
      '`-1` 버튼에는 `onclick={() => count -= 1}`을, `+1` 버튼에는 `onclick={() => count += 1}`을 붙여 보세요. 화살표 함수 `() => ...`를 쓰면 버튼을 눌렀을 때 실행할 코드를 바로 적을 수 있어요.',
    ],
    takeaway: '화면에 보이고 바뀌는 값은 $state로 만든다. 값이 바뀌면 Svelte가 필요한 부분만 다시 그린다.',
  },

  {
    id: 'svelte-derived',
    chapterId: 'svelte-basics',
    title: '$derived: 계산은 Svelte에게 맡기기',
    subtitle: '수량이 바뀌면 합계도 저절로 따라 바뀌게 만들어요.',
    duration: '7분',
    level: '초급',
    idea: {
      title: '따로 저장하지 말고, 계산하게 하세요',
      text: [
        '합계는 수량과 가격이 있으면 언제든 계산할 수 있어요. 이런 값을 `let total = $state(0);`처럼 따로 저장하면, 수량을 바꿀 때마다 합계도 직접 다시 계산해 줘야 해요. 하나를 잊으면 화면이 금세 어긋나요.',
        '`$derived(price * quantity)`를 쓰면 “total은 이 계산의 결과야”라고 선언만 하면 돼요. `price`나 `quantity`가 바뀌면 Svelte가 `total`을 다시 계산하고, `total`을 쓰는 화면도 알아서 바꿔 줘요.',
      ],
      snippet: `<script>
  const price = 4500;
  let quantity = $state(1);
  let total = $derived(price * quantity);
</script>

<p>{quantity}개 · {total.toLocaleString()}원</p>`,
      caption: 'state에서 시작해 계산으로 이어지는 값은 $derived로.',
      diagram: 'state-flow',
    },
    mission:
      '`quantity`를 `$state(1)`로 만들고, `total`을 `$derived(price * quantity)`로 계산하게 해 보세요. 수량 버튼을 누르면 합계가 따라 바뀌어야 해요.',
    tip: '`toLocaleString()`은 숫자에 쉼표를 넣어 `4,500`처럼 보여 주는 JavaScript 기능이에요. 화면 표시용으로 편리해요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  const price = 4500;
  let quantity = 1;
  let total = 0;

  function changeQuantity(amount) {
    quantity += amount;
  }
</script>

<main class="app">
  <p class="eyebrow">SVELTE DERIVED</p>
  <h1>초콜릿 한 상자</h1>
  <p class="desc">한 개에 {price.toLocaleString()}원이에요.</p>

  <div class="quantity">
    <button type="button" onclick={() => changeQuantity(-1)} aria-label="수량 줄이기">−</button>
    <span class="qty">{quantity}개</span>
    <button type="button" onclick={() => changeQuantity(1)} aria-label="수량 늘리기">+</button>
  </div>

  <div class="total-row">
    <span>합계</span>
    <strong>{total.toLocaleString()}원</strong>
  </div>
</main>

<style>
  .app {
    width: 100%;
    max-width: 380px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.04em;
  }

  .desc {
    margin-top: 8px;
    color: #776f63;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .quantity {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 20px;
    padding: 10px;
    border: 1px solid #e6ded2;
    border-radius: 16px;
    background-color: #fffaf1;
  }

  .quantity button {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1.5px solid #1f1d1a;
    border-radius: 12px;
    background-color: #ffffff;
    color: #1f1d1a;
    font: inherit;
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
  }

  .qty {
    color: #1f1d1a;
    font-size: 14px;
    font-weight: 800;
  }

  .total-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-top: 18px;
    padding-top: 16px;
    border-top: 1px dashed #ded6c9;
    color: #7a7266;
    font-size: 12px;
    font-weight: 600;
  }

  .total-row strong {
    color: #1f1d1a;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
</style>`,
        solution: `<script>
  const price = 4500;
  let quantity = $state(1);
  let total = $derived(price * quantity);

  function changeQuantity(amount) {
    quantity += amount;
  }
</script>

<main class="app">
  <p class="eyebrow">SVELTE DERIVED</p>
  <h1>초콜릿 한 상자</h1>
  <p class="desc">한 개에 {price.toLocaleString()}원이에요.</p>

  <div class="quantity">
    <button type="button" onclick={() => changeQuantity(-1)} aria-label="수량 줄이기">−</button>
    <span class="qty">{quantity}개</span>
    <button type="button" onclick={() => changeQuantity(1)} aria-label="수량 늘리기">+</button>
  </div>

  <div class="total-row">
    <span>합계</span>
    <strong>{total.toLocaleString()}원</strong>
  </div>
</main>

<style>
  .app {
    width: 100%;
    max-width: 380px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.04em;
  }

  .desc {
    margin-top: 8px;
    color: #776f63;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .quantity {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 20px;
    padding: 10px;
    border: 1px solid #e6ded2;
    border-radius: 16px;
    background-color: #fffaf1;
  }

  .quantity button {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1.5px solid #1f1d1a;
    border-radius: 12px;
    background-color: #ffffff;
    color: #1f1d1a;
    font: inherit;
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
  }

  .qty {
    color: #1f1d1a;
    font-size: 14px;
    font-weight: 800;
  }

  .total-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-top: 18px;
    padding-top: 16px;
    border-top: 1px dashed #ded6c9;
    color: #7a7266;
    font-size: 12px;
    font-weight: 600;
  }

  .total-row strong {
    color: #1f1d1a;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
</style>`,
      },
    ],
    checks: [
      {
        id: 'quantity-state',
        label: '`quantity`를 `$state(1)`로 만들기',
        test: (ctx) => /\blet\s+quantity\s*=\s*\$state\(\s*1\s*\)/.test(ctx.script('App.svelte')),
      },
      {
        id: 'total-derived',
        label: '`total`을 `$derived(price * quantity)`로 계산하기',
        test: (ctx) =>
          /\blet\s+total\s*=\s*\$derived\s*\(\s*price\s*\*\s*quantity\s*\)/.test(
            ctx.script('App.svelte'),
          ),
      },
      {
        id: 'total-display',
        label: '합계에 `{total.toLocaleString()}` 표시하기',
        test: (ctx) => /\{\s*total\.toLocaleString\(\)\s*\}/.test(ctx.markup('App.svelte')),
      },
    ],
    hints: [
      '`quantity`가 버튼을 눌렀을 때 화면에서 바뀌어야 하니 `$state(1)`로 만들어요. `total`은 `$state`가 아니라 `$derived(price * quantity)`로 계산만 하게 해요.',
      '`changeQuantity` 함수는 이미 `quantity += amount;`로 수량을 바꾸고 있어요. `quantity`가 `$state`가 되면 `{quantity}`도 `{total.toLocaleString()}`도 자동으로 따라 바뀌어요.',
    ],
    takeaway: '다른 state에서 계산되는 값은 $derived로 선언한다. 계산 규칙은 한 곳에만 적으면 된다.',
  },

  {
    id: 'svelte-if',
    chapterId: 'svelte-render',
    title: '{#if}: 조건에 따라 다르게 보여 주기',
    subtitle: '로그인했을 때와 안 했을 때, 다른 안내를 보여 줘요.',
    duration: '6분',
    level: '입문',
    idea: {
      title: '조건이 맞을 때만 화면에 그려요',
      text: [
        '`{#if 조건}`은 조건이 참일 때만 안의 내용을 화면에 그려요. `{:else}`를 붙이면 조건이 거짓일 때 보여 줄 내용을 적을 수 있어요. `{#if}` 블록은 반드시 `{/if}`로 닫아요.',
        '`{#if}`는 요소를 숨기는 게 아니라 **아예 만들지 않아요**. 그래서 조건에 따라 정말 필요한 내용만 화면에 남아요. `loggedIn ? \'로그아웃\' : \'로그인\'`처럼 조건 연산자(삼항 연산자)를 글자에 바로 쓸 수도 있어요.',
      ],
      snippet: `{#if loggedIn}
  <p>환영해요!</p>
{:else}
  <p>로그인이 필요해요.</p>
{/if}`,
      caption: '조건이 참이면 if, 거짓이면 else 안의 내용이 그려져요.',
    },
    mission:
      '`{#if loggedIn}` 블록 안에는 “환영해요, 모리님!”을, `{:else}` 블록 안에는 “로그인이 필요해요.”를 넣어 보세요. 로그인 버튼을 누르면 두 화면을 오갈 수 있어요.',
    tip: '조건이 두 개일 때는 `{:else if 다른조건}`을 쓸 수 있어요. “A면 이거, B면 저거, 둘 다 아니면 이것”처럼 이어 붙여요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  let loggedIn = $state(false);
</script>

<main class="card">
  <p class="eyebrow">CONDITIONAL RENDERING</p>
  <h1>회원 전용 노트</h1>
  <p class="desc">로그인 상태에 따라 다른 안내가 보여요.</p>

  {#if loggedIn}
    <!-- TODO: 로그인했을 때의 내용 -->
    <p class="message">로그인했어요.</p>
  {:else}
    <!-- TODO: 로그인하지 않았을 때의 내용 -->
    <p class="message">로그인 전이에요.</p>
  {/if}

  <button class="toggle" type="button" onclick={() => loggedIn = !loggedIn}>
    {loggedIn ? '로그아웃' : '로그인'}
  </button>
</main>

<style>
  .card {
    width: 100%;
    max-width: 400px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.04em;
  }

  .desc {
    margin-top: 8px;
    color: #776f63;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .message {
    margin-top: 20px;
    padding: 16px;
    border-radius: 14px;
    background-color: #fff4ed;
    color: #8d3b26;
    font-size: 17px;
    font-weight: 800;
    line-height: 1.45;
  }

  .message.ok {
    background-color: #eaf5ee;
    color: #1f6449;
  }

  .sub {
    margin-top: 6px;
    color: #776f63;
    font-size: 12px;
    line-height: 1.6;
  }

  .toggle {
    width: 100%;
    height: 44px;
    margin-top: 18px;
    border: 1.5px solid #1f1d1a;
    border-radius: 13px;
    background-color: #1f1d1a;
    color: #fff8eb;
    font: inherit;
    font-size: 12.5px;
    font-weight: 800;
    cursor: pointer;
  }
</style>`,
        solution: `<script>
  let loggedIn = $state(false);
</script>

<main class="card">
  <p class="eyebrow">CONDITIONAL RENDERING</p>
  <h1>회원 전용 노트</h1>
  <p class="desc">로그인 상태에 따라 다른 안내가 보여요.</p>

  {#if loggedIn}
    <p class="message ok">환영해요, 모리님!</p>
    <p class="sub">오늘의 노트가 3개 기다리고 있어요.</p>
  {:else}
    <p class="message">로그인이 필요해요.</p>
    <p class="sub">로그인하면 나만의 노트를 볼 수 있어요.</p>
  {/if}

  <button class="toggle" type="button" onclick={() => loggedIn = !loggedIn}>
    {loggedIn ? '로그아웃' : '로그인'}
  </button>
</main>

<style>
  .card {
    width: 100%;
    max-width: 400px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.04em;
  }

  .desc {
    margin-top: 8px;
    color: #776f63;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .message {
    margin-top: 20px;
    padding: 16px;
    border-radius: 14px;
    background-color: #fff4ed;
    color: #8d3b26;
    font-size: 17px;
    font-weight: 800;
    line-height: 1.45;
  }

  .message.ok {
    background-color: #eaf5ee;
    color: #1f6449;
  }

  .sub {
    margin-top: 6px;
    color: #776f63;
    font-size: 12px;
    line-height: 1.6;
  }

  .toggle {
    width: 100%;
    height: 44px;
    margin-top: 18px;
    border: 1.5px solid #1f1d1a;
    border-radius: 13px;
    background-color: #1f1d1a;
    color: #fff8eb;
    font: inherit;
    font-size: 12.5px;
    font-weight: 800;
    cursor: pointer;
  }
</style>`,
      },
    ],
    checks: [
      {
        id: 'if-block',
        label: '`{#if loggedIn}` 조건 블록 사용하기',
        test: (ctx) => /\{#if\s+loggedIn\s*\}/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'else-branch',
        label: '`{:else}`로 로그인 전 화면도 준비하기',
        test: (ctx) => /\{:else\}/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'logged-in-message',
        label: '로그인했을 때 “환영해요, 모리님!” 보여 주기',
        test: (ctx) => {
          const markup = ctx.markup('App.svelte');
          const branch = markup.match(/\{#if\s+loggedIn\s*\}([\s\S]*?)\{:else\}/)?.[1] ?? '';
          return branch.includes('환영해요, 모리님!');
        },
      },
      {
        id: 'logged-out-message',
        label: '로그인 전에는 “로그인이 필요해요.” 보여 주기',
        test: (ctx) => {
          const markup = ctx.markup('App.svelte');
          const branch = markup.match(/\{:else\}([\s\S]*?)\{\/if\}/)?.[1] ?? '';
          return branch.includes('로그인이 필요해요.');
        },
      },
    ],
    hints: [
      '`{#if loggedIn}` 바로 아래의 “로그인했어요.” 문단을 “환영해요, 모리님!”으로 바꿔 보세요. 클래스에 `ok`를 붙이면 초록색 스타일이 적용돼요.',
      '`{:else}` 아래의 문단은 “로그인이 필요해요.”로 바꿔요. 아래 버튼은 이미 `loggedIn`을 반대로 바꾸고 있어서, 누르면 두 화면을 오갈 수 있어요.',
    ],
    takeaway: '{#if 조건} ... {:else} ... {/if}로 조건에 맞는 화면만 렌더링한다.',
  },

  {
    id: 'svelte-each',
    chapterId: 'svelte-render',
    title: '{#each}: 배열을 목록으로 그리기',
    subtitle: '여러 항목을 하나씩 꺼내 화면에 반복해서 그려요.',
    duration: '7분',
    level: '초급',
    idea: {
      title: '배열은 순서가 있는 목록이에요',
      text: [
        '`const skills = [\'HTML\', \'CSS\', \'Svelte\'];`처럼 대괄호 안에 값을 나열한 것을 **배열**이라고 해요. 배열에는 순서가 있어서 첫 번째 값은 `skills[0]`처럼 꺼낼 수 있어요. 하지만 항목이 많아지면 하나씩 직접 쓰는 건 번거롭겠죠?',
        '`{#each skills as skill, index}`는 배열을 처음부터 끝까지 한 바퀴 돌면서, 각 항목을 `skill`에, 몇 번째인지(0부터 시작)를 `index`에 담아 블록 안을 반복해요. `{#each}`도 `{/each}`로 닫아야 해요.',
      ],
      snippet: `<ul>
  {#each skills as skill, index (skill)}
    <li>{index + 1}. {skill}</li>
  {/each}
</ul>`,
      caption: 'index는 0부터 시작해요. 화면에는 index + 1로 1부터 보여 줄 수 있어요.',
    },
    mission:
      '`skills` 배열을 `{#each}`로 순회해서, 1부터 시작하는 번호와 함께 `HTML`, `CSS`, `Svelte`를 목록으로 보여 주세요. “여기에 목록이 나타나요.” 문구는 지워요.',
    tip: '`(skill)`처럼 괄호 안에 키(key)를 적으면 Svelte가 항목을 더 정확히 구분해요. 나중에 객체 목록에서는 `(todo.id)`처럼 고유한 id를 키로 자주 써요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  const skills = ['HTML', 'CSS', 'Svelte'];
</script>

<main class="app">
  <p class="eyebrow">EACH BLOCK</p>
  <h1>내가 배울 것들</h1>
  <p class="lead">배열의 항목을 하나씩 꺼내 화면에 그려요.</p>

  <ul class="list">
    <!-- TODO: {#each skills as skill, index} ... {/each} -->
    <li class="placeholder">여기에 목록이 나타나요.</li>
  </ul>
</main>

<style>
  .app {
    width: 100%;
    max-width: 400px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.04em;
  }

  .lead {
    margin-top: 8px;
    color: #776f63;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 18px 0 0;
    padding: 0;
    list-style: none;
  }

  .list li {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 11px 12px;
    border: 1px solid #e6ded2;
    border-radius: 13px;
    background-color: #ffffff;
    color: #2a2722;
    font-size: 13.5px;
    font-weight: 700;
  }

  .num {
    display: grid;
    flex: none;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 9px;
    background-color: #ffe7de;
    color: #d9532e;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    font-weight: 700;
  }

  .name {
    min-width: 0;
  }

  .placeholder {
    border-style: dashed !important;
    color: #938b7f !important;
    font-weight: 500 !important;
  }
</style>`,
        solution: `<script>
  const skills = ['HTML', 'CSS', 'Svelte'];
</script>

<main class="app">
  <p class="eyebrow">EACH BLOCK</p>
  <h1>내가 배울 것들</h1>
  <p class="lead">배열의 항목을 하나씩 꺼내 화면에 그려요.</p>

  <ul class="list">
    {#each skills as skill, index (skill)}
      <li>
        <span class="num">{String(index + 1).padStart(2, '0')}</span>
        <span class="name">{skill}</span>
      </li>
    {/each}
  </ul>
</main>

<style>
  .app {
    width: 100%;
    max-width: 400px;
    padding: 28px 26px 24px;
    border: 2px solid #1f1d1a;
    border-radius: 24px;
    background-color: #fffdf8;
    box-shadow: 7px 7px 0 #f3c74f;
  }

  .eyebrow {
    margin: 0;
    color: #d9532e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  h1 {
    margin: 10px 0 0;
    font-family: var(--font-serif, Georgia, "Times New Roman", serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.04em;
  }

  .lead {
    margin-top: 8px;
    color: #776f63;
    font-size: 12.5px;
    line-height: 1.6;
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 18px 0 0;
    padding: 0;
    list-style: none;
  }

  .list li {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 11px 12px;
    border: 1px solid #e6ded2;
    border-radius: 13px;
    background-color: #ffffff;
    color: #2a2722;
    font-size: 13.5px;
    font-weight: 700;
  }

  .num {
    display: grid;
    flex: none;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 9px;
    background-color: #ffe7de;
    color: #d9532e;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    font-weight: 700;
  }

  .name {
    min-width: 0;
  }
</style>`,
      },
    ],
    checks: [
      {
        id: 'each-block',
        label: '`{#each skills as skill, index}`로 배열 순회하기',
        test: (ctx) =>
          /\{#each\s+skills\s+as\s+[A-Za-z_$][\w$]*\s*,\s*[A-Za-z_$][\w$]*(?:\s*\([^)]*\))?\s*\}/.test(
            ctx.markup('App.svelte'),
          ),
      },
      {
        id: 'each-item',
        label: '각 항목을 `{skill}`로 화면에 보여 주기',
        test: (ctx) => {
          const markup = ctx.markup('App.svelte');
          const opening = markup.match(
            /\{#each\s+skills\s+as\s+([A-Za-z_$][\w$]*)(?:\s*,\s*([A-Za-z_$][\w$]*))?(?:\s*\([^)]*\))?\s*\}/,
          );
          if (!opening) return false;
          const item = opening[1];
          return new RegExp(`\\{\\s*${item}\\s*\\}`).test(markup);
        },
      },
      {
        id: 'each-index',
        label: '`index + 1`로 1부터 시작하는 번호 보여 주기',
        test: (ctx) => /\{[^}]*\bindex\s*\+\s*1\b[^}]*\}/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'placeholder-removed',
        label: '“여기에 목록이 나타나요.” 안내 지우기',
        test: (ctx) => !ctx.markup('App.svelte').includes('여기에 목록이 나타나요'),
      },
    ],
    hints: [
      '`<ul class="list">` 안의 안내용 `<li>`를 지우고, 그 자리에 `{#each skills as skill, index}`를 쓰세요. 그다음 `<li>...</li>`를 만들고 마지막에 `{/each}`로 닫아요.',
      '번호 상자에는 `<span class="num">{String(index + 1).padStart(2, \'0\')}</span>`처럼 `index + 1`을 넣고, 이름 상자에는 `<span class="name">{skill}</span>`을 넣어 보세요. `String(...).padStart(2, \'0\')`은 1을 `01`처럼 두 자리로 만들어 줘요.',
    ],
    takeaway: '{#each 배열 as 항목, 인덱스} ... {/each}로 배열의 모든 항목을 반복해서 렌더링한다.',
  },

  {
    id: 'svelte-input-add',
    chapterId: 'svelte-render',
    title: '입력과 이벤트: 할 일 추가하기',
    subtitle: 'bind:value로 입력값을 연결하고, 폼 이벤트로 새 할 일을 추가해요.',
    duration: '9분',
    level: '초급',
    idea: {
      title: '입력창의 값도 state로 관리해요',
      text: [
        '`<input bind:value={draft}>`라고 쓰면 입력창의 내용과 `draft`라는 state가 양방향으로 연결돼요. 사용자가 글자를 칠 때마다 `draft`가 바뀌고, 코드에서 `draft = \'\'`로 비우면 입력창도 함께 비워져요.',
        '폼(form)에서 Enter를 치거나 제출 버튼을 누르면 `submit` 이벤트가 일어나요. 이때 페이지가 새로고침되지 않게 `event.preventDefault()`를 먼저 불러요. 그다음 `todos = [...todos, 새 할 일]`처럼 **기존 배열을 펼쳐서 새 배열**을 만들어야 Svelte가 목록이 바뀐 것을 알아차려요. `push()`로 기존 배열만 바꾸면 화면이 따라오지 않아요.',
      ],
      snippet: `<input bind:value={draft} />

<button onclick={() => {
  todos = [...todos, { id: Date.now(), text: draft, done: false }];
  draft = '';
}}>추가</button>`,
      caption: '배열을 바꿀 때는 spread(...)로 새 배열을 만들어요.',
    },
    mission:
      '입력창에 `bind:value={draft}`를 연결하고, `addTodo()`를 완성해 보세요. 앞뒤 공백을 지운 값이 비어 있으면 추가하지 말고, 새 할 일을 목록에 더한 뒤 입력값은 비워야 해요.',
    tip: '`draft.trim()`은 문자열 앞뒤의 공백을 없앤 값이에요. `if (!text) return;`은 “text가 비어 있으면 여기서 멈춰”라는 뜻이에요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    // TODO: draft에서 앞뒤 공백을 지우고 비어 있으면 return 하기
    // TODO: todos 배열에 새 할 일을 추가하고 draft를 비우기
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">Svelte로 직접 만든 첫 번째 앱이에요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <li class="item">
        <span class="mark"></span>
        <span class="text">{todo.text}</span>
      </li>
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_INLINE_CSS}</style>`,
        solution: `<script>
  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">Svelte로 직접 만든 첫 번째 앱이에요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <li class="item">
        <span class="mark"></span>
        <span class="text">{todo.text}</span>
      </li>
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_INLINE_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'input-bind',
        label: '입력창을 `bind:value={draft}`로 연결하기',
        test: (ctx) => /bind:value\s*=\s*\{\s*draft\s*\}/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'trim-guard',
        label: '앞뒤 공백을 지우고, 빈 입력은 추가하지 않기',
        test: (ctx) => {
          const script = ctx.script('App.svelte');
          const hasTrim = /draft\.trim\(\)/.test(script);
          const hasGuard =
            /if\s*\([^)]*(?:!\s*\w+|===?\s*['"]{2}|\.length\s*===?\s*0)[^)]*\)\s*\{?\s*return/.test(
              script,
            );
          return hasTrim && hasGuard;
        },
      },
      {
        id: 'add-with-spread',
        label: '새 할 일을 `[...todos, 새 할 일]`로 추가하기',
        test: (ctx) =>
          /todos\s*=\s*\[\s*\.\.\.todos\s*,[\s\S]*?done\s*:\s*false/.test(ctx.script('App.svelte')),
      },
      {
        id: 'clear-draft',
        label: '추가한 뒤 `draft` 비우기',
        test: (ctx) => /draft\s*=\s*['"]{2}/.test(ctx.script('App.svelte')),
      },
    ],
    hints: [
      '`<input ...>` 태그 안에 `bind:value={draft}`를 추가하면 입력한 글자가 `draft`에 바로 담겨요.',
      '`addTodo()` 안에 `const text = draft.trim(); if (!text) return; todos = [...todos, { id: Date.now(), text, done: false }]; draft = \'\';`를 적어 보세요. 새 객체의 `text`는 `text`, `done`은 `false`예요.',
    ],
    takeaway: '입력은 bind:value로 state와 연결하고, 배열은 spread로 새 배열을 만들어 갱신한다.',
  },

  {
    id: 'svelte-props',
    chapterId: 'svelte-components',
    title: '컴포넌트로 나누기: $props()',
    subtitle: '반복되는 할 일 한 줄을 TodoItem이라는 부품으로 분리해요.',
    duration: '9분',
    level: '중급',
    idea: {
      title: '큰 화면은 작은 컴포넌트의 조합이에요',
      text: [
        '할 일 한 줄을 그리는 코드가 목록 안에 길게 들어 있으면, 나중에 모양을 바꾸거나 다른 곳에서 재사용하기 어려워요. 이럴 때 한 줄을 `TodoItem.svelte`라는 **컴포넌트**로 떼어 내면 App은 “할 일을 화면에 보여 줄게”라는 역할만 하고, 실제 모양은 TodoItem이 책임져요.',
        '부모(App)가 자식(TodoItem)에게 값을 넘길 때는 `<TodoItem todo={todo} />`처럼 **속성(prop)**을 붙여요. 자식은 `<script>` 안에서 `let { todo } = $props();`라고 적어 받은 값을 꺼내 써요. 컴포넌트의 `<style>`은 그 컴포넌트 안에서만 적용되기 때문에, TodoItem의 스타일이 App의 다른 요소를 망가뜨리지 않아요.',
      ],
      snippet: `<!-- App.svelte -->
{#each todos as todo (todo.id)}
  <TodoItem todo={todo} />
{/each}

<!-- TodoItem.svelte -->
<script>
  let { todo } = $props();
</script>
<p>{todo.text}</p>`,
      caption: '부모는 데이터를 props로 내려 주고, 자식은 $props()로 받아요.',
    },
    mission:
      '`TodoItem.svelte`에서 `todo` prop을 받아 내용을 보여 주고, `App.svelte`에서는 각 할 일을 `<TodoItem />` 컴포넌트로 렌더링해 보세요.',
    tip: '컴포넌트를 import할 때 이름은 대문자로 시작해요. `<TodoItem {todo} />`는 `<TodoItem todo={todo} />`를 줄여 쓴 표현이에요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">Svelte로 직접 만든 첫 번째 앱이에요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <li class="item">
        <span class="mark"></span>
        <span class="text">{todo.text}</span>
      </li>
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_INLINE_CSS}</style>`,
        solution: `<script>
  import TodoItem from './TodoItem.svelte';

  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">Svelte로 직접 만든 첫 번째 앱이에요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem todo={todo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
      },
      {
        name: 'TodoItem.svelte',
        starter: `<script>
  // TODO: todo prop을 $props()로 받아 보세요.
</script>

<li class="item">
  <span class="mark"></span>
  <!-- TODO: todo.text를 화면에 보여 주세요. -->
  <span class="text">할 일 내용</span>
</li>

<style>${INLINE_ITEM_CSS}</style>`,
        solution: `<script>
  let { todo } = $props();
</script>

<li class="item">
  <span class="mark"></span>
  <span class="text">{todo.text}</span>
</li>

<style>${INLINE_ITEM_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'todoitem-props',
        label: '`TodoItem.svelte`에서 `todo` prop 받기',
        test: (ctx) => {
          const script = ctx.script('TodoItem.svelte');
          return /\$props\(\)/.test(script) && /let\s*\{[^}]*\btodo\b[^}]*\}\s*=\s*\$props\(\)/.test(script);
        },
      },
      {
        id: 'todoitem-text',
        label: 'TodoItem에서 `{todo.text}` 보여 주기',
        test: (ctx) => /\{\s*todo\.text\s*\}/.test(ctx.markup('TodoItem.svelte')),
      },
      {
        id: 'app-import',
        label: '`App.svelte`에서 `TodoItem` 불러오기',
        test: (ctx) =>
          /import\s+TodoItem\s+from\s+['"]\.\/TodoItem\.svelte['"]/.test(ctx.script('App.svelte')),
      },
      {
        id: 'app-use-component',
        label: '각 할 일을 `<TodoItem />`으로 렌더링하기',
        test: (ctx) =>
          /<TodoItem\b[^>]*(?:todo\s*=\s*\{\s*todo\s*\}|\{\s*todo\s*\})[^>]*\/?>/.test(
            ctx.markup('App.svelte'),
          ),
      },
    ],
    hints: [
      '`TodoItem.svelte`의 `<script>` 안에 `let { todo } = $props();`를 적고, `<span class="text">` 안의 글자를 `{todo.text}`로 바꿔 보세요.',
      '`App.svelte` 위쪽에 `import TodoItem from \'./TodoItem.svelte\';`를 추가하고, `{#each}` 안의 `<li>`를 `<TodoItem todo={todo} />` 한 줄로 바꿔 보세요. 이제 한 줄 모양은 TodoItem이 담당해요.',
    ],
    takeaway: '부모는 props로 데이터를 내려 주고, 자식은 $props()로 받아 재사용 가능한 컴포넌트를 만든다.',
  },

  {
    id: 'svelte-callback-props',
    chapterId: 'svelte-components',
    title: '이벤트를 부모로: 콜백 props',
    subtitle: '할 일을 완료하거나 삭제하면, 부모가 가진 목록을 바꿔요.',
    duration: '11분',
    level: '중급',
    idea: {
      title: '데이터는 부모가, 버튼은 자식이',
      text: [
        '할 일 목록(`todos`)은 App이 가지고 있어요. TodoItem은 그중 한 줄을 예쁘게 보여 주는 역할만 해요. 그런데 완료 버튼은 TodoItem 안에 있죠. TodoItem이 목록을 직접 바꾸면 역할이 섞여요. 대신 “버튼을 눌렀어!”라고 부모에게 알려 주면, 부모가 목록을 바꾸고 다시 props로 내려 보내요.',
        '이때 부모가 넘긴 **함수**를 자식이 받아서 호출해요. `<TodoItem onToggle={toggleTodo} onRemove={removeTodo} />`처럼 함수를 props로 내려 주고, 자식은 `onclick={() => onToggle(todo.id)}`로 “이 할 일을 완료해 줘”라고 요청해요. 이렇게 데이터는 아래로(props), 이벤트는 위로(함수 호출) 흘러요.',
      ],
      snippet: `<!-- App.svelte -->
function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

<TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />`,
      caption: '함수도 props로 내려 줄 수 있어요.',
    },
    mission:
      'TodoItem에 `onToggle`, `onRemove` props를 추가해 버튼과 연결하고, App에서 `toggleTodo`와 `removeTodo`를 완성해 컴포넌트에 넘겨 보세요. 완료 표시와 삭제가 실제로 동작해야 해요.',
    tip: '`{ ...todo, done: !todo.done }`은 기존 할 일의 속성을 그대로 복사하고 `done`만 반대로 바꾼 새 객체예요. 원본을 직접 바꾸지 않고 새 객체를 만들어야 화면이 안전하게 바뀌어요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  import TodoItem from './TodoItem.svelte';

  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    // TODO: todos.map으로 id가 같은 할 일의 done을 반대로 바꾸기
  }

  function removeTodo(id) {
    // TODO: todos.filter로 id가 같은 할 일을 빼기
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">할 일을 완료하거나 삭제할 수 있어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
        solution: `<script>
  import TodoItem from './TodoItem.svelte';

  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">할 일을 완료하거나 삭제할 수 있어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
      },
      {
        name: 'TodoItem.svelte',
        starter: `<script>
  let { todo } = $props();
  // TODO: onToggle, onRemove props도 $props()로 받아 보세요.
</script>

<li class="item">
  <button class="check" type="button">✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button">×</button>
</li>

<style>${TODO_ITEM_CSS}</style>`,
        solution: `<script>
  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item">
  <button class="check" type="button" onclick={() => onToggle(todo.id)}>✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button" onclick={() => onRemove(todo.id)}>×</button>
</li>

<style>${TODO_ITEM_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'callback-props',
        label: 'TodoItem에서 `onToggle`, `onRemove` props 받기',
        test: (ctx) => {
          const script = ctx.script('TodoItem.svelte');
          return (
            /let\s*\{[^}]*\bonToggle\b[^}]*\}\s*=\s*\$props\(\)/.test(script) &&
            /let\s*\{[^}]*\bonRemove\b[^}]*\}\s*=\s*\$props\(\)/.test(script)
          );
        },
      },
      {
        id: 'on-toggle-call',
        label: '완료 버튼을 누르면 `onToggle(todo.id)` 호출하기',
        test: (ctx) =>
          /onToggle\s*\(\s*todo\.id\s*\)|onToggle\?\.\(\s*todo\.id\s*\)/.test(
            ctx.markup('TodoItem.svelte'),
          ),
      },
      {
        id: 'on-remove-call',
        label: '삭제 버튼을 누르면 `onRemove(todo.id)` 호출하기',
        test: (ctx) =>
          /onRemove\s*\(\s*todo\.id\s*\)|onRemove\?\.\(\s*todo\.id\s*\)/.test(
            ctx.markup('TodoItem.svelte'),
          ),
      },
      {
        id: 'toggle-todo',
        label: '`toggleTodo`에서 `map`과 `done: !...`으로 완료 상태 반전하기',
        test: (ctx) => {
          const script = ctx.script('App.svelte');
          return (
            /todos\s*=\s*todos\.map\([\s\S]*?done\s*:\s*![\w$]+\.done/.test(script) &&
            /\.\.\.\s*[\w$]+/.test(script)
          );
        },
      },
      {
        id: 'remove-todo',
        label: '`removeTodo`에서 `filter`로 해당 할 일 빼기',
        test: (ctx) =>
          /todos\s*=\s*todos\.filter\([\s\S]*?\.id\s*!==\s*[\w$]+/.test(ctx.script('App.svelte')),
      },
      {
        id: 'pass-callbacks',
        label: 'App에서 `<TodoItem>`에 `onToggle`, `onRemove` 넘기기',
        test: (ctx) => {
          const markup = ctx.markup('App.svelte');
          return (
            /onToggle\s*=\s*\{\s*toggleTodo\s*\}/.test(markup) &&
            /onRemove\s*=\s*\{\s*removeTodo\s*\}/.test(markup)
          );
        },
      },
    ],
    hints: [
      'TodoItem의 `<script>`를 `let { todo, onToggle, onRemove } = $props();`로 바꾸고, 두 버튼에 각각 `onclick={() => onToggle(todo.id)}`와 `onclick={() => onRemove(todo.id)}`를 붙여 보세요.',
      'App의 `toggleTodo`는 `todos = todos.map((todo) => todo.id === id ? { ...todo, done: !todo.done } : todo);`, `removeTodo`는 `todos = todos.filter((todo) => todo.id !== id);`로 완성해요. 마지막으로 `<TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />`처럼 함수를 넘겨요.',
    ],
    takeaway: '상태는 부모가 소유하고, 자식은 콜백 props를 호출해 부모에게 변경을 요청한다.',
  },

  {
    id: 'svelte-class-done',
    chapterId: 'svelte-components',
    title: 'class:로 완료 상태 꾸미기',
    subtitle: '할 일을 완료하면 줄이 그어지고 색이 바뀌게 만들어요.',
    duration: '7분',
    level: '중급',
    idea: {
      title: '값에 따라 클래스를 붙였다 뗐다',
      text: [
        '완료한 할 일은 글자에 줄을 긋고 배경을 바꾸고 싶어요. HTML 클래스를 JavaScript로 직접 더하고 빼는 대신, Svelte에서는 `class:done={todo.done}`처럼 **클래스 지시어**를 써요. `todo.done`이 참이면 `done` 클래스가 붙고, 거짓이면 자동으로 떨어져요.',
        'TodoItem의 `<style>`에 `.item.done`과 `.item.done .text` 규칙을 적으면 완료 상태일 때만 그 스타일이 적용돼요. 컴포넌트의 스타일은 기본적으로 그 컴포넌트 안에서만 적용되므로, 다른 컴포넌트의 `.text`와 이름이 같아도 걱정하지 않아요.',
      ],
      snippet: `<li class="item" class:done={todo.done}>
  <span class="text">{todo.text}</span>
</li>

<style>
  .item.done { background: #f3faf5; }
  .item.done .text { text-decoration: line-through; }
</style>`,
      caption: 'class:이름={조건}은 조건이 참일 때만 클래스를 붙여요.',
    },
    mission:
      'TodoItem의 `<li>`에 `class:done={todo.done}`을 붙이고, `.done` 상태일 때 배경과 글자 취소선이 바뀌도록 `<style>`을 추가해 보세요. 완료 버튼을 눌러 확인해요.',
    tip: '`class:done={todo.done}`은 `done` 클래스를 직접 관리하지 않아도 돼서, 버튼을 누를 때마다 클래스를 더하고 빼는 코드를 따로 쓰지 않아요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  import TodoItem from './TodoItem.svelte';

  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">할 일을 완료하거나 삭제할 수 있어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
        solution: `<script>
  import TodoItem from './TodoItem.svelte';

  let draft = $state('');
  let todos = $state(${TODO_SEED});

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">할 일을 완료하거나 삭제할 수 있어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
      },
      {
        name: 'TodoItem.svelte',
        starter: `<script>
  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item">
  <button class="check" type="button" onclick={() => onToggle(todo.id)}>✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button" onclick={() => onRemove(todo.id)}>×</button>
</li>

<style>${TODO_ITEM_CSS}
  /* TODO: 완료(.done) 상태일 때의 스타일을 여기에 추가해 보세요. */
</style>`,
        solution: `<script>
  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done}>
  <button class="check" type="button" onclick={() => onToggle(todo.id)}>✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button" onclick={() => onRemove(todo.id)}>×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'class-done',
        label: 'TodoItem의 `<li>`에 `class:done={todo.done}` 붙이기',
        test: (ctx) =>
          /<li\b[^>]*class:done\s*=\s*\{\s*todo\.done\s*\}/.test(ctx.markup('TodoItem.svelte')),
      },
      {
        id: 'done-rule',
        label: '`<style>`에 `.done` 상태 규칙 만들기',
        test: (ctx) => /\.done\b/.test(ctx.style('TodoItem.svelte')),
      },
      {
        id: 'done-line-through',
        label: '완료된 할 일 글자에 취소선 긋기',
        test: (ctx) => {
          const style = ctx.style('TodoItem.svelte');
          return /text-decoration\s*:\s*line-through/.test(style) && /\.done\b/.test(style);
        },
      },
      {
        id: 'done-appearance',
        label: '`.done`일 때 배경이나 색을 바꾸기',
        test: (ctx) => {
          const style = ctx.style('TodoItem.svelte');
          return /\.done[^{]*\{[^}]*(?:background|opacity|color)/.test(style);
        },
      },
    ],
    hints: [
      '`<li class="item">`을 `<li class="item" class:done={todo.done}>`으로 바꾸면, 완료 상태일 때만 `done` 클래스가 붙어요.',
      '`<style>` 맨 아래에 `.item.done { border-color: #cfe2d6; background: #f3faf5; }`와 `.item.done .text { color: #8a8276; text-decoration: line-through; }`를 추가해 보세요. 완료된 것처럼 보이게 하는 것은 `.check`의 색을 바꾸는 것도 좋아요.',
    ],
    takeaway: 'class:이름={조건}으로 조건에 맞는 클래스를 자동으로 붙이고, 컴포넌트 스타일로 상태를 표현한다.',
  },

  {
    id: 'svelte-localstorage',
    chapterId: 'svelte-app',
    title: '$effect: 새로고침해도 기억하게',
    subtitle: '할 일 목록을 localStorage에 저장하고, 다시 열 때 불러와요.',
    duration: '9분',
    level: '중급',
    idea: {
      title: '$effect는 “state가 바뀌면 해야 할 일”이에요',
      text: [
        '지금까지 만든 앱은 새로고침하면 처음 목록으로 돌아가요. 브라우저에는 `localStorage`라는 작은 저장 공간이 있어서, 여기에 목록을 적어 두면 다음에 열 때도 남아 있어요. 하지만 localStorage에는 글자만 저장할 수 있어서, 배열은 `JSON.stringify(todos)`로 글자로 바꿔 저장하고, 읽을 때는 `JSON.parse(...)`로 다시 배열로 바꿔요.',
        '`$effect(() => { ... })`는 안에서 읽은 state가 바뀔 때마다 다시 실행돼요. 그래서 `$effect` 안에서 `todos`를 읽고 `localStorage.setItem(...)`으로 저장하면, 할 일을 추가·수정·삭제할 때마다 자동으로 저장돼요. 저장 공간을 못 쓰는 환경도 있으니 `try / catch`로 감싸 두면 안전해요.',
      ],
      snippet: `<script>
  let todos = $state(loadTodos());

  $effect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  });
</script>`,
      caption: '$effect가 todos를 읽기 때문에, todos가 바뀔 때마다 다시 실행돼요.',
    },
    mission:
      '`localStorage`에서 저장된 목록을 읽어 `todos`의 초기값으로 사용하고, `todos`가 바뀔 때마다 다시 저장하는 `$effect`를 만들어 보세요. 새 할 일을 추가한 뒤 페이지를 새로고침해도 남아 있어야 해요.',
    tip: '`$effect` 안에서 state를 읽으면 그 state가 바뀔 때마다 효과가 다시 실행돼요. 저장만 하고 state를 바꾸지 않으니 여기서는 안전하게 쓸 수 있어요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  import TodoItem from './TodoItem.svelte';

  const STORAGE_KEY = 'svelte-todo-practice';

  // TODO 1: 저장된 할 일을 읽어오는 loadTodos() 함수를 만들고,
  //         todos의 초기값으로 사용해 보세요.
  // 힌트: localStorage.getItem(STORAGE_KEY), JSON.parse, try / catch
  let todos = $state(${TODO_SEED});

  // TODO 2: todos가 바뀔 때마다 localStorage에 저장하는 $effect를 만드세요.
  // 힌트: localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))

  let draft = $state('');

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">새로고침해도 할 일이 남아 있게 만들어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
        solution: `<script>
  import TodoItem from './TodoItem.svelte';

  const STORAGE_KEY = 'svelte-todo-practice';
  const DEFAULT_TODOS = ${TODO_SEED};

  function loadTodos() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // 저장된 데이터가 깨졌거나 저장소를 쓸 수 없으면 기본 목록으로 시작해요.
    }

    return DEFAULT_TODOS.map((todo) => ({ ...todo }));
  }

  let todos = $state(loadTodos());

  $effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 저장에 실패해도 앱은 계속 동작해요.
    }
  });

  let draft = $state('');

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">새로고침해도 할 일이 남아 있게 만들어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
      },
      {
        name: 'TodoItem.svelte',
        starter: `<script>
  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done}>
  <button class="check" type="button" onclick={() => onToggle(todo.id)}>✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button" onclick={() => onRemove(todo.id)}>×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
        solution: `<script>
  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done}>
  <button class="check" type="button" onclick={() => onToggle(todo.id)}>✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button" onclick={() => onRemove(todo.id)}>×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'read-storage',
        label: '`localStorage.getItem`과 `JSON.parse`로 저장된 목록 읽기',
        test: (ctx) => {
          const script = ctx.script('App.svelte');
          return /localStorage\.getItem\(/.test(script) && /JSON\.parse\(/.test(script);
        },
      },
      {
        id: 'save-effect',
        label: '`$effect` 안에서 `localStorage.setItem`으로 todos 저장하기',
        test: (ctx) => {
          const script = ctx.script('App.svelte');
          return (
            /\$effect\s*\(/.test(script) &&
            /localStorage\.setItem\(/.test(script) &&
            /JSON\.stringify\(\s*todos\s*\)/.test(script)
          );
        },
      },
      {
        id: 'storage-guard',
        label: '`try / catch`로 저장소 오류에 대비하기',
        test: (ctx) => {
          const script = ctx.script('App.svelte');
          const tries = (script.match(/\btry\s*\{/g) ?? []).length;
          const catches = (script.match(/\bcatch\b/g) ?? []).length;
          return tries >= 1 && catches >= 1;
        },
      },
    ],
    hints: [
      '`loadTodos()`를 이렇게 만들어 보세요. `const saved = localStorage.getItem(STORAGE_KEY); if (saved) { const parsed = JSON.parse(saved); if (Array.isArray(parsed)) return parsed; }` 성공하지 못하면 기본 목록을 복사해서 돌려주면 돼요. 이 전체를 `try { ... } catch { ... }`로 감싸요.',
      '`let todos = $state(loadTodos());`로 시작값을 바꾸고, 그 아래에 `$effect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(todos)); } catch { } });`를 추가해 보세요. 이제 todos가 바뀔 때마다 자동으로 저장돼요.',
    ],
    takeaway: '$effect로 state 변화에 반응해 localStorage에 저장하고, 초기화 때 다시 읽어 오면 새로고침해도 데이터가 남는다.',
  },

  {
    id: 'svelte-a11y-transition',
    chapterId: 'svelte-app',
    title: '접근성과 transition: 완성도 높이기',
    subtitle: '아이콘 버튼에 이름을 붙이고, 할 일이 나타나고 사라질 때 부드럽게 만들어요.',
    duration: '8분',
    level: '중급',
    idea: {
      title: '모두가 쓸 수 있고, 기분 좋게 움직이는 앱',
      text: [
        '✓와 ×만 있는 버튼은 화면으로는 뜻이 통하지만, 스크린 리더는 “체크”나 “곱하기”라고 읽어요. 어떤 할 일을 완료하거나 삭제하는 버튼인지 알려 주려면 `aria-label`에 `todo.text`를 넣어요. “남은 할 일” 개수처럼 화면이 바뀌며 알려 주면 좋은 내용에는 `aria-live="polite"`를 붙여요.',
        'Svelte에는 `svelte/transition` 패키지가 있어요. `import { fade } from \'svelte/transition\';`로 가져온 뒤, 요소에 `transition:fade`를 붙이면 나타나고 사라질 때 서서히 투명도가 바뀌어요. 지금은 fade만 써 봤지만 `slide`, `scale`, `fly` 같은 친구들도 있어요.',
      ],
      snippet: `<script>
  import { fade } from 'svelte/transition';
</script>

<li transition:fade>...</li>

<button aria-label="할 일 삭제">×</button>`,
      caption: 'transitions는 svelte/transition에서 가져와 지시어처럼 사용해요.',
    },
    mission:
      'TodoItem의 두 버튼에 할 일 내용이 담긴 `aria-label`을 달고, `<li>`에 `transition:fade`를 적용해 보세요. App의 “남은 할 일” 요약에는 `aria-live="polite"`를 붙여요.',
    tip: '아이콘만 있는 버튼에는 꼭 `aria-label`을 붙여요. 읽는 사람에게 “무엇을 하는 버튼인지”까지 알려 주는 것이 핵심이에요. `aria-live="polite"`는 화면의 변화를 스크린 리더가 기다렸다가 읽어 주게 해요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  import TodoItem from './TodoItem.svelte';

  const STORAGE_KEY = 'svelte-todo-practice';
  const DEFAULT_TODOS = ${TODO_SEED};

  function loadTodos() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // 저장된 데이터가 깨졌거나 저장소를 쓸 수 없으면 기본 목록으로 시작해요.
    }

    return DEFAULT_TODOS.map((todo) => ({ ...todo }));
  }

  let todos = $state(loadTodos());

  $effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 저장에 실패해도 앱은 계속 동작해요.
    }
  });

  let draft = $state('');

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">모두가 쓰기 편한 할 일 앱으로 다듬어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <!-- TODO: 남은 할 일 요약에 aria-live="polite"를 붙여 보세요. -->
  <footer class="summary">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
        solution: `<script>
  import TodoItem from './TodoItem.svelte';

  const STORAGE_KEY = 'svelte-todo-practice';
  const DEFAULT_TODOS = ${TODO_SEED};

  function loadTodos() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // 저장된 데이터가 깨졌거나 저장소를 쓸 수 없으면 기본 목록으로 시작해요.
    }

    return DEFAULT_TODOS.map((todo) => ({ ...todo }));
  }

  let todos = $state(loadTodos());

  $effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 저장에 실패해도 앱은 계속 동작해요.
    }
  });

  let draft = $state('');

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">모두가 쓰기 편한 할 일 앱으로 다듬어요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <footer class="summary" aria-live="polite">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}</style>`,
      },
      {
        name: 'TodoItem.svelte',
        starter: `<script>
  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done}>
  <button class="check" type="button" onclick={() => onToggle(todo.id)}>✓</button>
  <span class="text">{todo.text}</span>
  <button class="remove" type="button" onclick={() => onRemove(todo.id)}>×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
        solution: `<script>
  import { fade } from 'svelte/transition';

  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done} transition:fade>
  <button
    class="check"
    type="button"
    onclick={() => onToggle(todo.id)}
    aria-label={todo.done ? todo.text + ' 완료 취소' : todo.text + ' 완료'}
  >✓</button>
  <span class="text">{todo.text}</span>
  <button
    class="remove"
    type="button"
    onclick={() => onRemove(todo.id)}
    aria-label={todo.text + ' 삭제'}
  >×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'fade-import',
        label: '`svelte/transition`에서 `fade` 가져오기',
        test: (ctx) =>
          /import\s*\{\s*fade\s*\}\s*from\s*['"]svelte\/transition['"]/.test(
            ctx.script('TodoItem.svelte'),
          ),
      },
      {
        id: 'fade-directive',
        label: '`<li>`에 `transition:fade` 적용하기',
        test: (ctx) => /<li\b[^>]*transition:fade\b/.test(ctx.markup('TodoItem.svelte')),
      },
      {
        id: 'aria-label-buttons',
        label: '두 버튼 모두에 `aria-label` 붙이기',
        test: (ctx) => {
          const buttons = ctx.tags('button', 'TodoItem.svelte');
          return buttons.filter((tag) => /\baria-label\s*=/.test(tag)).length >= 2;
        },
      },
      {
        id: 'aria-label-task',
        label: '`aria-label`에 어떤 할 일인지 `todo.text`로 구분하기',
        test: (ctx) => {
          const buttons = ctx.tags('button', 'TodoItem.svelte');
          return buttons.filter((tag) => /\baria-label\s*=\s*\{[^}]*todo\.text/.test(tag))
            .length >= 2;
        },
      },
      {
        id: 'aria-live-summary',
        label: '남은 할 일 요약에 `aria-live="polite"` 붙이기',
        test: (ctx) => /aria-live\s*=\s*["']polite["']/.test(ctx.markup('App.svelte')),
      },
    ],
    hints: [
      'TodoItem 위쪽에 `import { fade } from \'svelte/transition\';`를 추가하고, `<li class="item" class:done={todo.done} transition:fade>`처럼 `transition:fade`를 붙여요.',
      '완료 버튼에는 `aria-label={todo.done ? todo.text + \' 완료 취소\' : todo.text + \' 완료\'}`를, 삭제 버튼에는 `aria-label={todo.text + \' 삭제\'}`를 추가해요. App의 `<footer class="summary">`는 `<footer class="summary" aria-live="polite">`로 바꿔요.',
    ],
    takeaway: 'aria-label과 aria-live로 모두가 이해할 수 있게 돕고, transition:fade로 변화를 부드럽게 표현한다.',
  },

  {
    id: 'svelte-todo-final',
    chapterId: 'svelte-app',
    title: '최종 프로젝트: 할 일 앱 완성하기',
    subtitle: '필터를 완성하고, 빈 화면까지 챙기면 나만의 앱이 완성돼요.',
    duration: '15분',
    level: '도전',
    idea: {
      title: '필터는 "보여 줄 목록"을 계산하는 일이에요',
      text: [
        '할 일을 전부, 안 끝난 것만, 끝난 것만 골라 보여 주고 싶어요. 원본 `todos`는 그대로 두고, `filter` 값에 따라 걸러 낸 **보여 줄 목록**을 `$derived`로 계산하면 돼요. 필터 버튼을 눌러 `filter`만 바꾸면, 계산된 목록이 바뀌고 화면도 알아서 따라와요.',
        '목록이 비었을 때 아무것도 보이지 않으면 사용자는 고장 났다고 생각할 수 있어요. `{#if visibleTodos.length === 0}`으로 “보여 줄 할 일이 없어요” 같은 안내를 보여 주면 완성도가 확 올라가요. 이제 `$state`, `$derived`, `{#if}`, `{#each}`, 컴포넌트, 이벤트, 저장까지 한 앱에서 만나게 돼요.',
      ],
      snippet: `let filter = $state('all');
let visibleTodos = $derived(
  filter === 'all'
    ? todos
    : filter === 'done'
      ? todos.filter((todo) => todo.done)
      : todos.filter((todo) => !todo.done),
);`,
      caption: '버튼은 filter만 바꾸고, 목록은 $derived가 계산해요.',
    },
    mission:
      '`filter`를 `$state(\'all\')`로 만들고, `visibleTodos`를 `$derived`로 계산하세요. `{#each}`가 `visibleTodos`를 그리도록 바꾸고, 목록이 비었을 때 “보여 줄 할 일이 없어요”라는 빈 상태 안내를 `{#if}`로 보여 주세요.',
    tip: '필터 버튼의 개수는 원본 `todos`에서 계산하고, 목록만 `visibleTodos`로 그려요. 나중에는 “완료한 할 일 지우기” 버튼을 `todos = todos.filter((todo) => !todo.done)`로 추가해 볼 수도 있어요.',
    files: [
      {
        name: 'App.svelte',
        starter: `<script>
  import TodoItem from './TodoItem.svelte';

  const STORAGE_KEY = 'svelte-todo-practice';
  const DEFAULT_TODOS = ${TODO_SEED};

  function loadTodos() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // 저장된 데이터를 읽지 못하면 기본 목록으로 시작해요.
    }

    return DEFAULT_TODOS.map((todo) => ({ ...todo }));
  }

  let todos = $state(loadTodos());

  $effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 저장에 실패해도 앱은 계속 동작해요.
    }
  });

  let draft = $state('');
  let filter = 'all';
  let visibleTodos = todos;

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">필터를 골라 보고, 내 할 일을 끝까지 관리해 보세요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <div class="filters" role="group" aria-label="할 일 필터">
    <button class="filter" class:active={filter === 'all'} type="button" onclick={() => (filter = 'all')} aria-pressed={filter === 'all'}>
      전체 <span>{todos.length}</span>
    </button>
    <button class="filter" class:active={filter === 'active'} type="button" onclick={() => (filter = 'active')} aria-pressed={filter === 'active'}>
      할 일 <span>{todos.filter((todo) => !todo.done).length}</span>
    </button>
    <button class="filter" class:active={filter === 'done'} type="button" onclick={() => (filter = 'done')} aria-pressed={filter === 'done'}>
      완료 <span>{todos.filter((todo) => todo.done).length}</span>
    </button>
  </div>

  <ul class="todo-list">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  <!-- TODO: visibleTodos.length === 0일 때 "보여 줄 할 일이 없어요" 안내를 {#if}로 보여 주세요. -->

  <footer class="summary" aria-live="polite">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}${FILTER_CSS}</style>`,
        solution: `<script>
  import TodoItem from './TodoItem.svelte';

  const STORAGE_KEY = 'svelte-todo-practice';
  const DEFAULT_TODOS = ${TODO_SEED};

  function loadTodos() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // 저장된 데이터를 읽지 못하면 기본 목록으로 시작해요.
    }

    return DEFAULT_TODOS.map((todo) => ({ ...todo }));
  }

  let todos = $state(loadTodos());

  $effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 저장에 실패해도 앱은 계속 동작해요.
    }
  });

  let draft = $state('');
  let filter = $state('all');
  let visibleTodos = $derived(
    filter === 'all'
      ? todos
      : filter === 'done'
        ? todos.filter((todo) => todo.done)
        : todos.filter((todo) => !todo.done),
  );

  function handleSubmit(event) {
    event.preventDefault();
    addTodo();
  }

  function addTodo() {
    const text = draft.trim();
    if (!text) return;

    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="app">
  <header class="app-head">
    <div>
      <p class="eyebrow">MY SVELTE TASKS</p>
      <h1>오늘의 할 일</h1>
    </div>
    <span class="badge">SVELTE 5</span>
  </header>
  <p class="lead">필터를 골라 보고, 내 할 일을 끝까지 관리해 보세요.</p>

  <form class="composer" onsubmit={handleSubmit}>
    <label class="sr-only" for="new-todo">새 할 일</label>
    <input id="new-todo" type="text" bind:value={draft} placeholder="할 일을 입력하고 Enter" autocomplete="off" />
    <button class="add" type="submit">추가</button>
  </form>

  <div class="filters" role="group" aria-label="할 일 필터">
    <button class="filter" class:active={filter === 'all'} type="button" onclick={() => (filter = 'all')} aria-pressed={filter === 'all'}>
      전체 <span>{todos.length}</span>
    </button>
    <button class="filter" class:active={filter === 'active'} type="button" onclick={() => (filter = 'active')} aria-pressed={filter === 'active'}>
      할 일 <span>{todos.filter((todo) => !todo.done).length}</span>
    </button>
    <button class="filter" class:active={filter === 'done'} type="button" onclick={() => (filter = 'done')} aria-pressed={filter === 'done'}>
      완료 <span>{todos.filter((todo) => todo.done).length}</span>
    </button>
  </div>

  <ul class="todo-list">
    {#each visibleTodos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  {#if visibleTodos.length === 0}
    <p class="empty">보여 줄 할 일이 없어요. 새 할 일을 추가하거나 필터를 바꿔 보세요.</p>
  {/if}

  <footer class="summary" aria-live="polite">
    <span class="dot"></span>
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>

<style>${APP_BASE_CSS}${FILTER_CSS}</style>`,
      },
      {
        name: 'TodoItem.svelte',
        starter: `<script>
  import { fade } from 'svelte/transition';

  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done} transition:fade>
  <button
    class="check"
    type="button"
    onclick={() => onToggle(todo.id)}
    aria-label={todo.done ? todo.text + ' 완료 취소' : todo.text + ' 완료'}
  >✓</button>
  <span class="text">{todo.text}</span>
  <button
    class="remove"
    type="button"
    onclick={() => onRemove(todo.id)}
    aria-label={todo.text + ' 삭제'}
  >×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
        solution: `<script>
  import { fade } from 'svelte/transition';

  let { todo, onToggle, onRemove } = $props();
</script>

<li class="item" class:done={todo.done} transition:fade>
  <button
    class="check"
    type="button"
    onclick={() => onToggle(todo.id)}
    aria-label={todo.done ? todo.text + ' 완료 취소' : todo.text + ' 완료'}
  >✓</button>
  <span class="text">{todo.text}</span>
  <button
    class="remove"
    type="button"
    onclick={() => onRemove(todo.id)}
    aria-label={todo.text + ' 삭제'}
  >×</button>
</li>

<style>${TODO_ITEM_CSS}${TODO_ITEM_DONE_CSS}</style>`,
      },
    ],
    checks: [
      {
        id: 'filter-state',
        label: '`filter`를 `$state(\'all\')`로 만들기',
        test: (ctx) => /\blet\s+filter\s*=\s*\$state\(\s*['"]all['"]\s*\)/.test(ctx.script('App.svelte')),
      },
      {
        id: 'visible-derived',
        label: '`visibleTodos`를 `$derived`와 `.filter(...)`로 계산하기',
        test: (ctx) =>
          /\blet\s+visibleTodos\s*=\s*\$derived(?:\.by)?\s*\([\s\S]*?\bfilter\b[\s\S]*?\.filter\s*\(/.test(
            ctx.script('App.svelte'),
          ),
      },
      {
        id: 'each-visible',
        label: '`{#each visibleTodos as todo (todo.id)}`로 목록 그리기',
        test: (ctx) =>
          /\{#each\s+visibleTodos\s+as\s+[\w$]+(?:\s*,\s*[\w$]+)?(?:\s*\([^)]*\))?\s*\}/.test(
            ctx.markup('App.svelte'),
          ),
      },
      {
        id: 'empty-if',
        label: '`{#if visibleTodos.length === 0}` 빈 상태 조건 만들기',
        test: (ctx) => /\{#if\s+visibleTodos\.length\s*===?\s*0\s*\}/.test(ctx.markup('App.svelte')),
      },
      {
        id: 'empty-message',
        label: '빈 상태에 “보여 줄 할 일이 없어요” 안내 보여 주기',
        test: (ctx) => ctx.markup('App.svelte').includes('보여 줄 할 일이 없어요'),
      },
      {
        id: 'empty-appearance',
        label: '빈 상태 안내에 `.empty` 스타일 적용하기',
        test: (ctx) => /class\s*=\s*["']empty["']/.test(ctx.markup('App.svelte')),
      },
    ],
    hints: [
      '`filter`를 `let filter = $state(\'all\');`로 바꾸고, 그 아래를 이렇게 계산해 보세요. `let visibleTodos = $derived(filter === \'all\' ? todos : filter === \'done\' ? todos.filter((todo) => todo.done) : todos.filter((todo) => !todo.done));`',
      '`{#each todos as todo (todo.id)}`를 `{#each visibleTodos as todo (todo.id)}`로 바꾸고, 목록 아래에 `{#if visibleTodos.length === 0}<p class="empty">보여 줄 할 일이 없어요. 새 할 일을 추가하거나 필터를 바꿔 보세요.</p>{/if}`를 추가해 보세요.',
    ],
    takeaway: '원본 state는 그대로 두고, 화면에 보여 줄 목록은 $derived와 조건 블록으로 계산한다. 이제 Svelte로 작은 앱을 스스로 만들 수 있다.',
  },
];

export const svelteLessons = rawSvelteLessons.map((lesson, index) => {
  const chapter = svelteChapters.find((item) => item.id === lesson.chapterId);
  return {
    ...lesson,
    number: index + 1,
    track: 'svelte',
    kind: 'svelte',
    chapterNumber: chapter?.number ?? '',
    chapterTitle: chapter?.title ?? '',
    chapterColor: chapter?.color ?? '#e85532',
    chapterSoft: chapter?.soft ?? '#ffe7de',
  };
});

export const svelteCurriculum = svelteChapters.map((chapter) => ({
  ...chapter,
  lessons: svelteLessons.filter((lesson) => lesson.chapterId === chapter.id),
}));

export const svelteTotalLessons = svelteLessons.length;

export const svelteTotalMinutes = svelteLessons.reduce((sum, lesson) => {
  const minutes = Number.parseInt(lesson.duration, 10);
  return sum + (Number.isFinite(minutes) ? minutes : 0);
}, 0);
