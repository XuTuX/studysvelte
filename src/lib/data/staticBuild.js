export const staticBuildGuide = {
  eyebrow: 'Static build reference',
  title: 'SvelteKit은 어떻게 정적 파일이 될까?',
  lead:
    '`npm run build`를 실행하면 Svelte와 TypeScript로 만든 소스가 브라우저가 바로 읽을 수 있는 HTML·CSS·JavaScript 파일로 바뀝니다. 그 사이에서 Svelte, SvelteKit, Vite, adapter-static이 각각 무슨 일을 하는지 순서대로 살펴봐요.',
  scopeNote:
    '이 페이지는 지금 보고 있는 학습 사이트가 아니라, 코스에서 만드는 실제 ‘중국갈때’ 프로젝트를 기준으로 설명합니다. 학습 사이트는 Svelte + Vite로 만든 별도 사이트이고, 실제 프로젝트는 SvelteKit + adapter-static으로 만듭니다.',
  summary:
    '빌드하는 동안 페이지를 HTML로 미리 만들고, 그 결과를 `build/` 폴더에 정적 파일로 써 두면, 배포 후에는 호스팅이 그 파일을 그대로 전달합니다.',
  roles: [
    {
      id: 'svelte',
      name: 'Svelte',
      role: '화면과 동작을 만드는 UI 도구',
      text: '`.svelte` 파일의 스크립트·마크업·스타일을 브라우저가 이해할 수 있는 JavaScript와 CSS로 바꿉니다. 버튼을 눌렀을 때 화면을 다시 그리는 일도 Svelte가 맡아요.',
    },
    {
      id: 'kit',
      name: 'SvelteKit',
      role: '사이트의 구조와 빌드를 맡는 틀',
      text: '파일 위치로 페이지를 정하고, 빌드할 때 미리 렌더링할지(`prerender`), 어떤 방식으로 결과물을 만들지(`adapter-static`)를 정합니다.',
    },
    {
      id: 'vite',
      name: 'Vite',
      role: '개발과 빌드를 도와주는 도구',
      text: '개발 서버를 띄우고, Svelte와 SvelteKit 플러그인을 실행하고, import한 JavaScript·CSS·글꼴을 모아 최종 파일로 묶습니다. 배포된 사이트에서 Vite가 서버처럼 실행되지는 않아요.',
    },
  ],
  flow: [
    {
      id: 'sources',
      number: '01',
      title: '소스 파일을 준비해요',
      text: '화면, 데이터, 스타일, 그대로 복사할 파일이 각자 자기 자리에 있어요. SvelteKit은 이 파일들의 위치와 이름을 이용해 어떤 페이지를 만들지 판단합니다.',
      code: {
        label: '중국갈때 프로젝트의 핵심 파일',
        language: 'text',
        code: `src/routes/
├─ +layout.ts              # prerender = true
└─ +page.svelte            # 홈 화면
src/lib/content.ts         # 여행 정보 데이터
src/app.css                # 전체 스타일
static/
├─ robots.txt
└─ sitemap.xml`,
      },
    },
    {
      id: 'compile',
      number: '02',
      title: 'Svelte가 컴포넌트를 컴파일해요',
      text: '브라우저는 `.svelte` 파일을 직접 읽지 못합니다. Vite가 `@sveltejs/kit/vite` 플러그인을 실행하고, 그 안에서 Svelte 컴파일러가 `.svelte` 파일을 JavaScript와 CSS로 바꿔요. 이 과정을 ‘컴파일’이라고 합니다.',
    },
    {
      id: 'prerender',
      number: '03',
      title: 'SvelteKit이 페이지를 미리 렌더링해요',
      text: '`+layout.ts`의 `prerender = true`는 “이 페이지를 빌드할 때 HTML로 미리 만들어 두세요”라는 뜻입니다. 빌드하는 동안 Node.js가 페이지를 한 번 실행해서 제목, 본문, `<title>`, meta, OG가 들어간 HTML을 만들어 둬요. 이 실행은 빌드하는 순간에만 일어나고, 방문할 때마다 서버에서 반복되지 않습니다.',
      code: {
        label: 'src/routes/+layout.ts',
        language: 'ts',
        code: `export const prerender = true;`,
      },
    },
    {
      id: 'bundle',
      number: '04',
      title: 'Vite가 브라우저용 파일을 묶어요',
      text: 'Vite가 import 관계를 따라가며 여러 JavaScript와 CSS를 브라우저가 받기 좋은 파일로 묶습니다. 파일 내용이 바뀌었을 때 브라우저가 예전 캐시를 쓰지 않도록, 파일 이름에 해시를 붙이기도 해요.',
    },
    {
      id: 'write',
      number: '05',
      title: 'adapter-static이 build/ 폴더에 써요',
      text: 'SvelteKit은 `vite.config.ts`에 설정한 `sveltekit({ adapter: adapter() })`를 통해 adapter-static을 실행합니다. 어댑터는 HTML, JavaScript, CSS와 `static` 폴더의 파일을 `build/`에 정리해요. `build/`는 생성된 결과이므로 직접 고치지 말고, 원본을 고친 뒤 다시 빌드해야 합니다.',
      code: {
        label: 'build/ 폴더의 예',
        language: 'text',
        code: `build/
├─ index.html
├─ _app/immutable/         # JS, CSS와 해시가 붙은 파일
├─ fonts/
│  └─ PretendardVariable.woff2
├─ robots.txt
└─ sitemap.xml`,
      },
    },
    {
      id: 'serve',
      number: '06',
      title: '정적 호스팅이 방문자에게 전달해요',
      text: '`build/` 폴더를 정적 호스팅에 올리면 방문자가 사이트를 열 때 그 안의 HTML·CSS·JavaScript·글꼴이 전달됩니다. 이때 Vite 개발 서버나 SvelteKit 서버, Node.js 백엔드가 따로 실행되지 않아요. 브라우저에 도착한 JavaScript가 체크박스 같은 움직임을 맡습니다.',
    },
  ],
  moments: [
    {
      label: '개발 중',
      command: 'npm run dev',
      title: '내 컴퓨터에서 바로 확인해요',
      text: 'Vite 개발 서버가 실행됩니다. 파일을 고치면 화면이 바로 바뀌지만, 이 서버는 내 컴퓨터 안에서만 쓰는 개발 도구예요. 방문자에게 서비스를 제공하는 백엔드가 아닙니다.',
    },
    {
      label: '배포용 만들기',
      command: 'npm run build',
      title: 'HTML과 정적 파일을 만들어요',
      text: 'SvelteKit이 페이지를 미리 렌더링하고, Vite가 파일을 묶고, adapter-static이 `build/` 폴더에 결과를 씁니다. 이 단계에서 Node.js가 쓰이지만, 배포 후에는 서버로 필요하지 않아요.',
    },
    {
      label: '배포 후',
      command: 'build/ 업로드',
      title: '호스팅이 파일을 그대로 전달해요',
      text: '방문자의 브라우저가 HTML과 JavaScript를 받아 실행합니다. 체크박스와 localStorage는 이때 브라우저 안에서 동작해요. `npm run preview`는 결과를 내 컴퓨터에서 확인하는 용도일 뿐, 배포가 아닙니다.',
    },
  ],
  project: {
    title: '‘중국갈때’에서는 이렇게 동작해요',
    lead: '같은 HTML과 JavaScript 파일이 모든 방문자에게 전달되지만, 브라우저 안에서는 각자의 체크 상태가 다를 수 있어요.',
    runtime: [
      '미리 만든 HTML이 도착해요',
      '브라우저가 JavaScript를 실행해요',
      '`onMount`에서 localStorage를 읽어요',
      '내 체크 상태를 화면에 표시해요',
    ],
    facts: [
      {
        title: '본문과 검색 정보는 HTML에 들어가요',
        text: '빌드할 때 만든 HTML에 H1, 섹션 제목, 항목 결론, `<title>`, description, OG 정보가 들어갑니다. 검색 엔진과 공유 미리보기가 내용을 읽기 좋아요.',
      },
      {
        title: '체크박스는 HTML이 아니라 브라우저에서 살아나요',
        text: '`build/index.html`에는 체크박스가 체크되지 않은 기본 상태로 들어갑니다. 페이지가 열린 뒤 JavaScript가 실행되면 localStorage를 읽어 내 체크 상태를 복원해요.',
      },
      {
        title: '왜 localStorage를 onMount에서 읽나요?',
        text: '빌드할 때는 브라우저가 아니라 Node.js가 페이지를 실행합니다. 그때는 `window`와 `localStorage`가 없어요. 그래서 localStorage는 컴포넌트가 브라우저에 올라온 뒤인 `onMount`에서만 읽습니다.',
      },
      {
        title: '빌드 결과에는 개인 체크 기록이 없어요',
        text: '`build/`는 모든 방문자에게 같은 파일입니다. 내가 체크한 항목은 내 브라우저의 localStorage에만 있고, 서버나 빌드 파일에는 저장되지 않아요. 다른 기기나 브라우저와도 자동으로 이어지지 않습니다.',
      },
      {
        title: '내용을 바꾸려면 다시 빌드해요',
        text: '글을 고치거나 여행 후 확인한 내용을 반영할 때는 원본을 수정하고 다시 `npm run build`해서 배포합니다. `build/` 안의 파일을 직접 고치면 다음 빌드 때 덮어써져요.',
      },
    ],
  },
  faqs: [
    {
      question: '정적 사이트인데 체크박스가 움직여도 되나요?',
      answer: '네. ‘정적’은 서버가 방문할 때마다 HTML을 새로 만들지 않는다는 뜻이에요. 페이지 안에서 움직이는 부분은 방문자의 브라우저에서 실행되는 JavaScript가 맡습니다.',
    },
    {
      question: 'Vite 개발 서버가 백엔드인가요?',
      answer: '아니에요. `npm run dev`의 Vite 서버는 내 컴퓨터에서 개발을 편하게 하려고 띄우는 도구입니다. 배포된 사이트에는 함께 올라가지 않아요.',
    },
    {
      question: 'Vite를 깊게 공부해야 하나요?',
      answer: '아니요. `npm run dev`, `build`, `preview` 명령과 설정 파일이 있다는 정도만 알면 돼요. Svelte와 SvelteKit이 시키는 일을 Vite가 대신 실행한다고 생각하면 됩니다.',
    },
    {
      question: 'build/ 폴더의 파일을 직접 고치면 안 되나요?',
      answer: '안 돼요. 다음 빌드 때 덮어써집니다. 항상 `src/`나 `static/`의 원본을 고치고 다시 빌드하세요.',
    },
    {
      question: 'SvelteKit 3인데 왜 어댑터를 vite.config.ts에 쓰나요?',
      answer: 'SvelteKit 3 생성 프로젝트는 Vite 플러그인 형태로 동작하고, 어댑터 설정도 `sveltekit({ adapter: adapter() })`로 전달합니다. Vite 설정 파일에 적혀 있어도 어댑터는 SvelteKit 기능이에요. 예전 글에서 보던 `svelte.config.js`를 따라 만들지 않아도 됩니다.',
    },
    {
      question: '학습 사이트는 왜 dist/, 중국갈때는 왜 build/인가요?',
      answer: '지금 보고 있는 학습 사이트는 Svelte + Vite를 직접 쓴 구성이라 Vite의 기본 출력 폴더인 `dist/`를 써요. 실제 중국갈때는 SvelteKit + adapter-static이라 기본 출력 폴더인 `build/`를 씁니다. 둘 다 정적 파일이에요.',
    },
    {
      question: '프리렌더를 하면 서버가 필요한 것 아닌가요?',
      answer: '빌드하는 동안에는 Node.js가 페이지를 실행해 HTML을 만듭니다. 하지만 배포 후 페이지를 요청할 때 서버에서 매번 실행하지는 않아요. 만들어진 HTML을 정적 호스팅이 전달할 뿐입니다.',
    },
  ],
  verify: {
    title: '직접 확인해 보기',
    lead: '8단계를 마친 실제 프로젝트 폴더에서 아래 세 가지를 확인하면 이 흐름을 눈으로 볼 수 있어요.',
    steps: [
      {
        title: '빌드 결과 폴더 확인',
        text: '`npm run build`를 실행한 뒤 `build/index.html`이 생겼는지 봅니다.',
      },
      {
        title: '미리 만든 HTML 확인',
        text: '`build/index.html`을 텍스트 편집기로 열어 `<h1>`, meta description, 본문이 들어 있는지 확인합니다.',
      },
      {
        title: '브라우저에서 상호작용 확인',
        text: '`npm run preview`로 연 페이지에서 체크박스를 누르고, 새로고침해도 상태가 남는지 확인합니다.',
      },
    ],
  },
  links: [
    {
      label: '1단계 · SvelteKit 프로젝트 준비',
      href: '#/lesson/china-setup',
      primary: false,
    },
    {
      label: '8단계 · 빌드하고 배포하기',
      href: '#/lesson/china-launch',
      primary: true,
    },
  ],
};
