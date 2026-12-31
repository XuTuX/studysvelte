/*
 * '중국갈때' MVP를 직접 만드는 프로젝트형 학습 코스.
 * 화면의 사실 정보가 아니라, 프로젝트를 만드는 순서와 코드를 가르치는 데이터입니다.
 */

export const chinaChapters = [
  {
    id: 'china-start',
    number: '01',
    title: '프로젝트 시작',
    subtitle: 'SvelteKit 준비와 콘텐츠 데이터',
    description:
      '새 SvelteKit 프로젝트를 만들고, 초안의 내용을 한 데이터 파일에 정리해요.',
    color: '#b4412f',
    soft: '#f9e4de',
  },
  {
    id: 'china-screen',
    number: '02',
    title: '화면 만들기',
    subtitle: '홈과 다섯 개 섹션',
    description:
      '초안의 홈 카피를 그대로 옮기고, 다섯 섹션을 시맨틱 HTML로 그려요.',
    color: '#2d7457',
    soft: '#e2f0e8',
  },
  {
    id: 'china-checklist',
    number: '03',
    title: '체크리스트',
    subtitle: 'D-day와 localStorage',
    description:
      'D-14부터 당일까지 네 단계와 진행률을 만들고, 새로고침해도 남게 저장해요.',
    color: '#405f9b',
    soft: '#e5ebf7',
  },
  {
    id: 'china-launch',
    number: '04',
    title: '출시하기',
    subtitle: '모바일, 검색, 정적 배포',
    description:
      '폰에서 읽기 편하게 다듬고, 검색 정보와 운영 안내를 넣어 정적 사이트로 내보내요.',
    color: '#a66a16',
    soft: '#f8ecd5',
  },
];

export const rawChinaLessons = [
  {
    id: 'china-setup',
    chapterId: 'china-start',
    title: 'SvelteKit 프로젝트 준비',
    subtitle: '새 프로젝트를 만들고 첫 화면을 띄워요.',
    duration: '20분',
    level: '프로젝트 기초',
    goal:
      'SvelteKit 3 + TypeScript + 정적 어댑터로 새 프로젝트를 만들고, `npm run dev`로 첫 화면을 연다.',
    intro:
      '이제 실제 ‘중국갈때’를 만들 차례예요. 지금 보고 있는 학습 사이트를 고치는 게 아니라, 터미널에서 새 폴더를 만들고 그 안에서 직접 시작합니다. 이 사이트는 막힐 때 다시 펼쳐 보는 참고서로 남겨 둬요.',
    source: 'china-site-content-draft.md · 프로젝트 목표와 기술 스택',
    sections: [
      {
        title: '새 폴더에서 프로젝트를 만들어요',
        paragraphs: [
          'SvelteKit 공식 프로젝트 생성 도구인 `sv`를 써요. `china-galttae`라는 이름으로 새 폴더를 만들고, TypeScript와 정적 어댑터를 함께 넣습니다.',
          '터미널에서 아래 명령을 한 줄씩 실행하세요. 설치가 끝나면 `china-galttae` 폴더가 새로 생겨요. 이미 있는 학습 사이트와는 별개의 폴더입니다.',
        ],
        codeBlocks: [
          {
            label: '터미널',
            language: 'bash',
            code: `npx sv@1.12.1 create china-galttae --template minimal --types ts --add "sveltekit-adapter=adapter:static" --install npm --no-download-check
cd china-galttae
npm run dev`,
          },
        ],
        note: {
          title: '설치가 끝나면 열리는 주소를 보세요',
          text:
            '학습 사이트가 이미 5173 포트를 쓰고 있다면 새 프로젝트는 5174처럼 다음 빈 포트로 열려요. 터미널에 표시된 주소를 여세요. 확인을 마치면 터미널에서 Ctrl+C로 잠시 멈출 수 있어요.',
        },
      },
      {
        title: '정적 어댑터가 들어갔는지 확인해요',
        paragraphs: [
          'SvelteKit 3에서 생성한 프로젝트는 별도의 `svelte.config.js` 대신 `vite.config.ts`에 어댑터를 설정해요. 예전 글에서 `svelte.config.js`를 찾지 않아도 괜찮습니다.',
          '`sveltekit({ ... })` 안에 `adapter: adapter()`가 있으면 정적 사이트로 빌드할 준비가 된 거예요. 생성된 파일에는 `compilerOptions`도 함께 들어 있지만, 지금은 이 한 줄만 확인하면 됩니다.',
        ],
        codeBlocks: [
          {
            label: 'vite.config.ts · 핵심 설정',
            language: 'ts',
            code: `import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })]
});`,
          },
          {
            label: 'src/routes/+layout.ts',
            language: 'ts',
            code: `export const prerender = true;`,
          },
        ],
        note: {
          title: 'prerender는 무슨 뜻인가요?',
          text:
            '빌드할 때 페이지를 미리 HTML로 만들어 두라는 뜻이에요. 그래서 손님이 방문할 때 서버가 계산할 일이 없고, 완전한 정적 사이트로 배포할 수 있습니다.',
        },
      },
      {
        title: '첫 화면을 눈으로 확인해요',
        paragraphs: [
          '개발 서버를 켜고 브라우저에서 확인해 보세요. 처음에는 “Welcome to SvelteKit” 같은 안내 화면이 보여요. 아직 우리 사이트가 아니라서 정상이에요.',
          '터미널을 끄려면 그 창에서 `Ctrl+C`를 누릅니다. 다시 시작할 때는 `china-galttae` 폴더에서 `npm run dev`만 실행하면 돼요.',
        ],
        codeBlocks: [
          {
            label: '터미널 · china-galttae 폴더에서',
            language: 'bash',
            code: `npm run dev`,
          },
        ],
      },
    ],
    tasks: [
      { id: 'china-setup-create', label: 'china-galttae 폴더를 만들고 설치를 마쳤어요.' },
      { id: 'china-setup-serve', label: 'npm run dev로 첫 화면을 열어 봤어요.' },
      {
        id: 'china-setup-static',
        label: 'vite.config.ts의 adapter-static과 +layout.ts의 prerender = true를 확인했어요.',
      },
    ],
    references: [
      {
        label: 'SvelteKit 정적 빌드 이해',
        href: '#/build',
        note: '`npm run build`가 소스를 어떤 정적 파일로 만드는지 그림으로 확인해요.',
      },
      {
        label: 'Svelte 첫 컴포넌트',
        href: '#/lesson/svelte-first-component',
        note: '`.svelte` 파일의 생김새가 낯설다면 먼저 짧게 보고 와요.',
      },
    ],
  },
  {
    id: 'china-content',
    chapterId: 'china-start',
    title: '콘텐츠를 데이터로 모으기',
    subtitle: 'src/lib/content.ts에 타입과 배지를 설계해요.',
    duration: '30분',
    level: '데이터 설계',
    goal:
      '초안의 다섯 섹션을 `src/lib/content.ts`에 옮기고, 확인 상태를 세 가지 배지로 구분한다.',
    intro:
      '화면 글을 `.svelte` 파일에 흩어 두면 고칠 때 찾기 어려워요. 또 확인한 내용과 아직 확인하지 않은 내용이 섞이기 쉬워요. 이번 단계의 핵심은 내용과 확인 상태를 데이터에서 함께 관리하는 것입니다.',
    source: 'china-site-content-draft.md · 0번 표기 규칙, 4번 섹션별 콘텐츠',
    sections: [
      {
        title: '세 가지 배지부터 정해요',
        paragraphs: [
          '먼저 화면에 보여 줄 배지 세 가지와 TypeScript 타입을 만듭니다. 배지 이름을 화면 곳곳에 직접 쓰지 않고 한곳에서 관리하면, 나중에 문구를 바꿔도 실수가 줄어요.',
          '초안의 `[공식]`, `[직접]`, `[확인 필요]`, `[현지 확인]` 표시는 화면에 그대로 내보내지 않아요. 대신 확인 상태에 따라 `official`, `direct`, `checking` 중 하나로 바꿉니다.',
        ],
        codeBlocks: [
          {
            label: 'src/lib/content.ts',
            language: 'ts',
            code: `export type Badge = 'official' | 'direct' | 'checking';

export const badgeLabels: Record<Badge, string> = {
  official: '공식 안내 기준',
  direct: '직접 확인',
  checking: '확인 중',
};`,
          },
        ],
        note: {
          title: '확인 전에는 확인 중이에요',
          text:
            '공식 안내를 실제로 열어 확인하기 전에는 official을 쓰지 않아요. [직접] 항목도 여행 중 직접 확인하기 전에는 checking으로 둡니다. 확인한 뒤에만 direct로 바꾸고, 확인한 날짜를 함께 기록하세요.',
        },
      },
      {
        title: '섹션과 항목의 모양을 타입으로 정해요',
        paragraphs: [
          '초안 4번의 각 항목에는 제목, 한 줄 결론, 확인할 것, 그리고 확인 상태가 있어요. 이 네 가지를 그대로 타입으로 옮기면 화면을 만들 때 빠진 내용이 없는지 확인하기 쉬워요.',
          '`SectionId`에는 요청받은 다섯 앵커만 넣어요. `intro`는 초안에 소개 문장이 있는 섹션에만 쓰고, 없는 섹션은 새로 지어내지 않습니다.',
        ],
        codeBlocks: [
          {
            label: 'src/lib/content.ts · 이어서',
            language: 'ts',
            code: `export type SectionId = 'before' | 'payment' | 'apps' | 'transport' | 'local';

export type InfoItem = {
  id: string;
  title: string;
  summary: string;
  checks: string[];
  badge: Badge;
};

export type InfoSection = {
  id: SectionId;
  title: string;
  intro?: string;
  items: InfoItem[];
};`,
          },
        ],
      },
      {
        title: '다섯 섹션을 초안 그대로 담아요',
        paragraphs: [
          '초안 4.1부터 4.5까지의 제목과 소개를 먼저 옮깁니다. 교통과 현지 섹션에는 초안에 소개 문장이 없어서 `intro`를 비워 두었어요. 빈칸을 보기 좋게 채우려고 내용을 만들어내지 않습니다.',
          '항목은 초안 문장을 그대로 쓰되, 표시 기호(`[공식]`, `[현지 확인]` 같은 것)는 데이터에서 빼세요. 확인하지 않은 항목은 지금 모두 `checking`으로 두고, 확인한 뒤에만 바꿉니다.',
        ],
        codeBlocks: [
          {
            label: 'src/lib/content.ts · 이어서',
            language: 'ts',
            code: `export const sections: InfoSection[] = [
  {
    id: 'before',
    title: '출발 전',
    intro:
      '출발 전에 해두면 현지에서 덜 막히는 것들만 모았습니다. 세부 내용은 결제·앱 섹션으로 이어집니다.',
    items: [
      {
        id: 'passport',
        title: '여권과 입국 조건',
        summary:
          '여권 유효기간을 확인하고, 비자·무비자 조건은 공식 안내에서 확인한다.',
        checks: ['여권 만료일', '체류 가능 기간', '입국 시 필요한 서류'],
        badge: 'checking',
      },
    ],
  },
  {
    id: 'payment',
    title: '결제',
    intro:
      '중국 여행에서 제일 먼저 막히는 곳입니다. 목표는 출국 전에 카드 등록과 소액 결제 테스트를 끝내는 것.',
    items: [
      {
        id: 'payment-apps',
        title: '알리페이와 위챗페이, 뭘 준비할까',
        summary: '둘 다 설치해두고, 실제로 카드 등록이 되는 쪽을 메인으로 정한다.',
        checks: ['본인인증', '카드 등록 성공 여부', '두 앱 모두 테스트'],
        badge: 'checking',
      },
    ],
  },
  {
    id: 'apps',
    title: '중국에서 쓸 앱',
    intro:
      '출국 전에 설치해두면 현지에서 당황하지 않을 앱들. 앱 이름과 사용법은 현지에서 확인한 내용으로 확정한다.',
    items: [],
  },
  { id: 'transport', title: '교통', items: [] },
  { id: 'local', title: '현지에서', items: [] },
];`,
          },
        ],
      },
      {
        title: '초안 전체를 같은 규칙으로 옮겨요',
        paragraphs: [
          '나머지 항목도 초안 4번에서 옮깁니다. 항목마다 제목과 한 줄 결론, “확인할 것”을 그대로 나누고, 새로운 사실이나 추천은 덧붙이지 않아요.',
          '다 옮긴 뒤에는 무작정 배지를 바꾸지 말고 브라우저에서 `npm run check`를 실행하세요. 타입 이름을 잘못 썼거나 필수 값이 빠졌다면 여기서 알려 줍니다.',
          '작업을 마치면 `[공식]`, `[직접]`, `[확인 필요]`, `[현지 확인]`이라는 글자가 화면이나 데이터에 남아 있지 않은지 확인하세요. 남아 있다면 배지나 확인할 일 목록으로 바꿔야 합니다.',
        ],
      },
    ],
    tasks: [
      { id: 'china-content-badges', label: 'Badge 타입과 세 가지 배지 문구를 만들었어요.' },
      {
        id: 'china-content-sections',
        label: '다섯 섹션과 항목을 초안 4번에서 옮겼고, 초안에 없는 소개 문장은 만들지 않았어요.',
      },
      {
        id: 'china-content-status',
        label: '실제로 확인하지 않은 항목은 모두 checking으로 두었어요.',
      },
      { id: 'china-content-check', label: 'npm run check에서 타입 오류가 나오지 않아요.' },
    ],
    references: [
      {
        label: '{#each}: 배열을 목록으로 그리기',
        href: '#/lesson/svelte-each',
        note: '다음 단계에서 섹션과 항목을 반복해서 그릴 때 써요.',
      },
    ],
  },
  {
    id: 'china-home',
    chapterId: 'china-screen',
    title: '홈 화면 만들기',
    subtitle: '정해진 문구와 순서대로 보여 주는 첫 화면을 만들어요.',
    duration: '25분',
    level: '화면의 첫인상',
    goal:
      'title, description, H1, 서브 카피, 기준 배지, 두 CTA를 초안 문구 그대로 홈에 넣는다.',
    intro:
      '홈은 예쁘게 꾸미는 단계가 아니라, 처음 온 사람에게 무엇을 어떤 순서로 볼지 알려 주는 단계예요. 문구는 초안에 정해져 있으니 그대로 옮기고, 먼저 구조가 제대로 보이게 만듭니다.',
    source: 'china-site-content-draft.md · 2번 첫 화면 카피, 1번 사이트 기본 정보',
    sections: [
      {
        title: '검색 결과에 보여 줄 정보를 넣어요',
        paragraphs: [
          '`src/routes/+page.svelte` 맨 위에 `<svelte:head>`를 만들고, 제목과 설명을 넣습니다. 이 문구는 브라우저 탭과 검색 결과에서 쓰여요.',
          '문장 부호까지 초안과 똑같이 맞추세요. title의 줄표는 `—`입니다. 이렇게 정해진 문구는 나중에 기억이 아니라 복사해서 쓰는 게 안전해요.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte',
            language: 'svelte',
            code: `<svelte:head>
  <title>중국갈때 — 중국 가기 전에 확인해야 할 것들</title>
  <meta
    name="description"
    content="중국에 처음 가는 한국인을 위해 결제, 앱, 교통, 준비물을 순서대로 정리했습니다. 2027년 1월 직접 확인한 내용을 기준으로 업데이트합니다."
  />
</svelte:head>`,
          },
        ],
      },
      {
        title: '첫 화면에는 한 가지 질문만 남겨요',
        paragraphs: [
          'H1은 페이지에 하나만 씁니다. 화면에서 가장 중요한 제목이 H1이에요. 그 아래에 서브 카피와 “2027년 1월 직접 확인 기준” 배지를 둡니다.',
          '버튼은 두 개만 둡니다. 체크리스트로 바로 가는 CTA와 결제 섹션으로 가는 CTA예요. 둘 다 페이지 안의 다른 위치로 이동하므로 `<a href=\"#...\">`를 씁니다.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · body 안',
            language: 'svelte',
            code: `<section class="hero">
  <span class="hero-badge">2027년 1월 직접 확인 기준</span>
  <h1>중국 가기 전에 확인해야 할 것들</h1>
  <p class="hero-lead">
    결제, 앱, 교통, 준비물을 순서대로. 처음 가는 사람이 꼭 막히는 것만 모았습니다.
  </p>
  <div class="hero-actions">
    <a class="primary" href="#checklist">D-14 체크리스트부터 보기</a>
    <a href="#payment">결제부터 보기</a>
  </div>
</section>`,
          },
        ],
        note: {
          title: '아직 눌러도 안 움직일 수 있어요',
          text:
            '#payment 섹션은 4단계에서, #checklist 섹션은 5단계에서 만듭니다. 링크 주소를 미리 정해 두면 나중에 만든 섹션으로 자연스럽게 이어져요.',
        },
      },
      {
        title: '형성된 틀에만 최소한의 CSS를 입혀요',
        paragraphs: [
          '처음에는 색보다 크기와 여백이 중요해요. H1은 화면 폭에 따라 커지고 작아지는 `clamp()`로 정하되, 모바일에서도 너무 작아지지 않게 합니다.',
          '폰트는 다음 단계에서 로컬 Pretendard로 정리해요. 지금은 글자가 읽기만 하면 됩니다. 템플릿에 있던 “Welcome to SvelteKit” 문장은 지워 주세요.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · style 안',
            language: 'css',
            code: `.hero {
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 20px;
}

.hero h1 {
  margin-top: 16px;
  font-size: clamp(2rem, 8vw, 3.5rem);
  line-height: 1.14;
  letter-spacing: -0.04em;
}

.hero-lead {
  margin-top: 18px;
  font-size: 1.125rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}`,
          },
        ],
      },
      {
        title: '홈에서 확인할 것',
        paragraphs: [
          '개발 서버를 열고 다시 확인하세요. title과 H1이 같은 문장처럼 보여도 역할이 달라요. title은 브라우저 탭과 검색 결과에, H1은 페이지 안의 대표 제목으로 쓰입니다.',
          '두 CTA는 지금 눌러도 이동하지 않을 수 있어요. 4단계와 5단계에서 섹션을 만들면 그때 제대로 이어지는지 확인합니다.',
        ],
      },
    ],
    tasks: [
      { id: 'china-home-meta', label: 'title과 description을 초안 문구 그대로 넣었어요.' },
      {
        id: 'china-home-copy',
        label: 'H1, 서브 카피, 기준 배지를 화면에 넣었어요.',
      },
      { id: 'china-home-cta', label: '두 CTA에 #checklist와 #payment 링크를 연결했어요.' },
      {
        id: 'china-home-clean',
        label: 'SvelteKit 기본 안내 문장을 지우고, 템플릿 그대로의 화면이 아니게 만들었어요.',
      },
    ],
    references: [
      {
        label: 'HTML 태그 & Svelte 기본 사전',
        href: '#/html',
        note: '`h1`, `a`, `section` 같은 태그의 역할을 다시 확인할 수 있어요.',
      },
    ],
  },
  {
    id: 'china-sections',
    chapterId: 'china-screen',
    title: '다섯 섹션과 배지 그리기',
    subtitle: '데이터를 화면으로 옮기고, 시맨틱 HTML로 의미를 살려요.',
    duration: '35분',
    level: '데이터를 화면으로',
    goal:
      '다섯 섹션을 시맨틱 HTML로 그리고, 각 항목에 제목·결론·확인할 것·배지를 표시한다.',
    intro:
      '2단계에서 만든 `sections` 데이터를 이제 화면에 그립니다. 데이터가 이미 정리되어 있으니 화면 코드는 한 번만 쓰고, 내용이 늘어도 그대로 동작해요.',
    source: 'china-site-content-draft.md · 4번 섹션별 콘텐츠, 5번 도시별 페이지',
    sections: [
      {
        title: '다섯 섹션을 반복해서 그려요',
        paragraphs: [
          '`src/routes/+page.svelte`에서 `sections`와 `badgeLabels`를 불러옵니다. 각 섹션은 `<section>`으로, 각 항목은 `<article>`로 만들어요.',
          '앵커는 `#before`, `#payment`, `#apps`, `#transport`, `#local` 다섯 개를 그대로 씁니다. H1은 홈에 하나뿐이므로, 섹션 제목은 H2, 항목 제목은 H3로 시작합니다.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · script',
            language: 'svelte',
            code: `<script lang="ts">
  import { sections, badgeLabels } from '$lib/content';
</script>`,
          },
          {
            label: 'src/routes/+page.svelte · 다섯 섹션 부분',
            language: 'svelte',
            code: `{#each sections as section (section.id)}
  <section id={section.id} class="info-section" aria-labelledby={section.id + '-title'}>
    <h2 id={section.id + '-title'}>{section.title}</h2>

    {#if section.intro}
      <p class="section-intro">{section.intro}</p>
    {/if}

    <div class="item-list">
      {#each section.items as item (item.id)}
        <article class="info-item">
          <h3>{item.title}</h3>
          <p class="item-summary">{item.summary}</p>

          <p class="check-label">확인할 것</p>
          <ul>
            {#each item.checks as check}
              <li>{check}</li>
            {/each}
          </ul>

          <span class={'badge badge-' + item.badge}>
            {badgeLabels[item.badge]}
          </span>
        </article>
      {/each}
    </div>
  </section>
{/each}`,
          },
        ],
        note: {
          title: '왜 article을 쓸까요?',
          text:
            '항목 하나가 제목과 설명을 가진 독립된 정보 묶음이기 때문이에요. 문서 구조를 읽는 스크린 리더와 검색 엔진이 “여기에 하나의 항목이 있구나” 하고 이해하기 쉬워집니다.',
        },
      },
      {
        title: '배지는 색과 글자를 함께 써요',
        paragraphs: [
          '배지는 세 가지 상태를 빠르게 구분하도록 색을 조금 다르게 하되, 글자를 꼭 함께 표시합니다. 색만으로 구분하면 색을 구분하기 어려운 사람이 상태를 알 수 없어요.',
          '“확인 중”은 아직 확인하지 않았다는 표시이므로, 다른 배지보다 눈에 띄게 점선 테두리를 줬어요.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · style 안',
            language: 'css',
            code: `.badge {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 4px 10px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 700;
  line-height: 1.4;
}

.badge-official {
  border-color: #9bcbb7;
  background: #e2f0e8;
  color: #1d5c46;
}

.badge-direct {
  border-color: #a9bddc;
  background: #e5ebf7;
  color: #2f4b7f;
}

.badge-checking {
  border: 1px dashed #c79a4a;
  background: #f8ecd5;
  color: #79510f;
}`,
          },
        ],
      },
      {
        title: '확인되지 않은 문장을 확정처럼 쓰지 않아요',
        paragraphs: [
          '초안의 문장 중에는 “~한다”처럼 단정한 말투가 많아요. 화면에서는 그 문장을 그대로 보여 주되, 옆에 상태 배지를 함께 둡니다. 확인 중인 항목을 공식 안내 기준이라고 표시하지 않아요.',
          '특히 결제 절차, 앱 이름, 비자·입국 규정은 추측해서 보충하지 않습니다. 초안에 없는 앱 이름이나 순서를 새로 적지 말고, 확인한 뒤에만 내용을 바꾸세요.',
        ],
        note: {
          title: '공개 전에 다시 볼 것',
          text:
            '`[확인 필요]` 항목은 공개 전에 확인하거나 빼야 해요. 8단계의 출시 전 체크리스트에서 한 번 더 확인합니다.',
        },
      },
      {
        title: '도시는 별도 페이지 없이 약속만 남겨요',
        paragraphs: [
          '이번 버전에는 도시별 페이지를 만들지 않아요. 다섯 섹션 아래, 홈 하단에 안내 한 문장만 둡니다.',
          '도시 정보는 여행 후에 추가할 예정이므로 지금 도시 이름, 맛집, 일정, 지도는 넣지 않습니다. 이 문장은 기능이 아니라 다음 업데이트를 알려 주는 자리예요.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · 다섯 섹션 아래',
            language: 'svelte',
            code: `<p class="city-note">도시별 정보는 여행 후 추가됩니다.</p>`,
          },
        ],
      },
    ],
    tasks: [
      {
        id: 'china-sections-anchors',
        label: '다섯 섹션에 #before, #payment, #apps, #transport, #local 앵커를 만들었어요.',
      },
      {
        id: 'china-sections-items',
        label: '모든 항목에 H3 제목, 한 줄 결론, 확인할 것 목록, 배지를 표시했어요.',
      },
      {
        id: 'china-sections-badges',
        label: '배지 세 가지를 글자와 색으로 구분했고, 확인하지 않은 항목은 확인 중으로 표시했어요.',
      },
      {
        id: 'china-sections-cities',
        label: '도시 페이지를 만들지 않고, 홈 하단에 “도시별 정보는 여행 후 추가됩니다.” 안내만 두었어요.',
      },
    ],
    references: [
      { label: '{#if}: 조건에 따라 다르게 보여 주기', href: '#/lesson/svelte-if' },
      { label: '{#each}: 배열을 목록으로 그리기', href: '#/lesson/svelte-each' },
    ],
  },
  {
    id: 'china-checklist',
    chapterId: 'china-checklist',
    title: 'D-day 체크리스트 만들기',
    subtitle: '네 단계, 진행률, 그리고 새로고침해도 남는 저장.',
    duration: '35분',
    level: '작은 상호작용',
    goal:
      'D-14·D-7·D-1·당일 체크리스트를 만들고, 진행률과 localStorage 저장을 연결한다.',
    intro:
      '이번 프로젝트에서 사용자가 직접 누르는 부분은 체크리스트 하나예요. 로그인도 서버도 없이, 이 브라우저에만 진행 상태를 저장합니다.',
    source: 'china-site-content-draft.md · 3번 D-day 체크리스트, 8번 개발 메모',
    sections: [
      {
        title: '항목 데이터를 네 단계로 나눠요',
        paragraphs: [
          '체크리스트 항목에는 고유한 id, 단계, 화면에 보여 줄 문장, 관련 섹션 링크가 필요해요. `content.ts`에 타입과 데이터를 추가합니다.',
          '아래 두 항목은 초안의 개발 메모에 있는 예시예요. 나머지 항목도 초안 3번에서 그대로 옮기고, 각 항목이 어느 섹션과 관련 있는지 `href`로 연결합니다.',
        ],
        codeBlocks: [
          {
            label: 'src/lib/content.ts · 이어서',
            language: 'ts',
            code: `export type Phase = 'D-14' | 'D-7' | 'D-1' | '당일';

export type ChecklistItem = {
  id: string;
  phase: Phase;
  title: string;
  href: '#before' | '#payment' | '#apps' | '#transport' | '#local';
};

export const checklist: ChecklistItem[] = [
  {
    id: 'passport',
    phase: 'D-14',
    title: '여권 유효기간·비자 조건 공식 확인',
    href: '#before',
  },
  {
    id: 'payment-test',
    phase: 'D-7',
    title: '소액 결제 테스트',
    href: '#payment',
  },
];`,
          },
        ],
        note: {
          title: 'id는 겹치지 않게',
          text:
            '진행 상태를 저장할 때 id를 열쇠처럼 써요. 그래서 항목이 늘어나도 id가 겹치면 안 됩니다. 화면 문장이 바뀌어도 id는 그대로 두는 편이 안전해요.',
        },
      },
      {
        title: '체크한 개수와 진행률을 계산해요',
        paragraphs: [
          '`checked`에는 체크한 항목의 id만 `true`로 담습니다. 체크할 때마다 새 객체를 만들어 Svelte가 변화를 알아차리게 해요.',
          '완료 개수는 `$derived`로 계산합니다. 화면에서 숫자를 따로 바꿔 주지 않아도 `checked`가 바뀌면 자동으로 다시 계산돼요.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · script에 추가',
            language: 'svelte',
            code: `import { checklist } from '$lib/content';
import type { Phase } from '$lib/content';

const phases: Phase[] = ['D-14', 'D-7', 'D-1', '당일'];
const STORAGE_KEY = 'china-galttae:checklist:v1';

let checked = $state<Record<string, boolean>>({});

const done = $derived(
  checklist.filter((item) => checked[item.id]).length,
);
const percent = $derived(
  checklist.length ? Math.round((done / checklist.length) * 100) : 0,
);

function toggle(id: string) {
  if (checked[id]) {
    const next = { ...checked };
    delete next[id];
    checked = next;
  } else {
    checked = { ...checked, [id]: true };
  }
}`,
          },
        ],
      },
      {
        title: 'localStorage에 저장하고 다시 불러와요',
        paragraphs: [
          '`localStorage`는 새로고침해도 남는 브라우저 저장 공간이에요. 하지만 서버에서 미리 렌더링할 때는 없기 때문에, 읽는 시점을 `onMount`로 늦춰야 합니다.',
          '저장은 `$effect`에서 합니다. 처음 불러오기가 끝나기 전에는 저장하지 않도록 `ready`로 막아요. 그래야 기존 기록을 빈 객체로 덮어쓰지 않습니다.',
          '저장 값은 요청한 대로 `{ 항목id: true }` 형태예요. 체크를 풀면 해당 키를 지워서 `false`가 쌓이지 않게 했어요.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · script에 추가',
            language: 'svelte',
            code: `import { onMount } from 'svelte';

let ready = $state(false);

onMount(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      checked = saved;
    }
  } catch {
    // 저장 값이 망가졌으면 빈 상태로 시작해요.
  }
  ready = true;
});

$effect(() => {
  if (!ready) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  } catch {
    // 저장소를 쓸 수 없어도 화면은 그대로 동작해요.
  }
});`,
          },
        ],
      },
      {
        title: '체크박스와 진행률을 화면에 그려요',
        paragraphs: [
          '`#checklist`라는 앵커를 가진 섹션 안에 네 단계를 그립니다. `<label>`로 체크박스와 글자를 감싸면, 글자를 눌러도 체크할 수 있고 스크린 리더가 이름을 읽어 줘요.',
          '항목 옆의 링크는 관련 섹션으로 이동해요. 진행률은 숫자와 막대를 함께 보여 주고, 완료 개수가 바뀔 때는 `aria-live`로 알려 줍니다.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · 체크리스트 부분',
            language: 'svelte',
            code: `<section id="checklist" aria-labelledby="checklist-title">
  <h2 id="checklist-title">출발 전 체크리스트</h2>
  <p aria-live="polite">{done} / {checklist.length} 완료 · {percent}%</p>

  <div
    role="progressbar"
    aria-label="체크리스트 진행률"
    aria-valuemin="0"
    aria-valuemax={checklist.length}
    aria-valuenow={done}
  >
    <span style={'width: ' + percent + '%'}></span>
  </div>

  {#each phases as phase (phase)}
    <section aria-labelledby={'phase-' + phase}>
      <h3 id={'phase-' + phase}>{phase}</h3>
      <ul>
        {#each checklist.filter((item) => item.phase === phase) as item (item.id)}
          <li>
            <label>
              <input
                type="checkbox"
                checked={Boolean(checked[item.id])}
                onchange={() => toggle(item.id)}
              />
              <span>{item.title}</span>
            </label>
            <a href={item.href}>관련 내용 보기</a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</section>`,
          },
        ],
      },
    ],
    tasks: [
      {
        id: 'china-checklist-data',
        label: 'D-14, D-7, D-1, 당일 네 단계와 모든 항목을 데이터에 넣었어요.',
      },
      {
        id: 'china-checklist-progress',
        label: '체크할 때마다 완료 개수와 진행률이 바뀌어요.',
      },
      {
        id: 'china-checklist-storage',
        label: '체크한 뒤 새로고침해도 상태가 그대로 남고, localStorage에는 true 항목만 저장돼요.',
      },
      {
        id: 'china-checklist-links',
        label: '각 항목의 “관련 내용 보기”를 누르면 알맞은 섹션으로 이동해요.',
      },
    ],
    references: [
      { label: '$state: 바뀌는 값을 화면에 연결하기', href: '#/lesson/svelte-state' },
      { label: '$effect: 새로고침해도 기억하게', href: '#/lesson/svelte-localstorage' },
    ],
  },
  {
    id: 'china-mobile',
    chapterId: 'china-launch',
    title: '모바일과 읽기 편함',
    subtitle: '375px 화면, 로컬 폰트, 모두가 쓰기 편한 구조를 챙겨요.',
    duration: '30분',
    level: '모바일 우선',
    goal:
      '375px에서 가로 스크롤 없이 읽히고, 키보드만으로 체크리스트와 이동을 쓸 수 있다.',
    intro:
      '중국 여행 준비를 하며 이 사이트를 여는 사람은 대부분 폰을 써요. 예쁜 화면보다 손가락으로 누르기 쉽고, 글자가 읽히고, 키보드로도 쓸 수 있는지를 먼저 확인합니다.',
    source: 'china-site-content-draft.md · 9번 출시 전 체크리스트, 프로젝트 요구사항',
    sections: [
      {
        title: '360px보다 조금 넓은 375px에서 확인해요',
        paragraphs: [
          '브라우저 개발자 도구를 열고 화면 너비를 375px로 맞춥니다. 홈과 체크리스트를 위아래로 천천히 내리며 오른쪽으로 넘치는 부분이 있는지 봐요.',
          '가로 스크롤이 생겼을 때 `overflow-x: hidden`으로 숨기지 말고, 넘친 원인을 찾아 고칩니다. 긴 주소, 줄바꿈되지 않는 긴 단어, 고정된 너비, 큰 이미지가 흔한 원인이에요.',
          '글자 크기는 폰에서 읽기 편하게 17px 안팎을 기준으로 잡고, 줄 간격도 넉넉히 둡니다. 한국어는 단어 중간에서 줄이 끊기지 않도록 `word-break: keep-all`을 쓰고, 긴 주소에는 `overflow-wrap: anywhere`를 따로 적용해요.',
        ],
        codeBlocks: [
          {
            label: 'src/app.css',
            language: 'css',
            code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  max-width: 100%;
}

body {
  margin: 0;
  font-size: 17px;
  line-height: 1.65;
  word-break: keep-all;
}

img,
svg {
  max-width: 100%;
  height: auto;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 480px) {
  .hero {
    padding: 38px 18px;
  }

  .hero-actions {
    flex-direction: column;
  }
}`,
          },
        ],
      },
      {
        title: '폰트는 내 사이트에서 직접 불러와요',
        paragraphs: [
          '외부 CDN이나 Google Fonts를 쓰지 않아요. 이미 받아 둔 Pretendard 파일을 프로젝트의 `static/fonts/` 폴더에 복사하고, CSS에서 그 파일을 불러옵니다.',
          '`src/app.css` 파일을 새로 만들고, `src/routes/+layout.svelte`의 `<script>` 맨 위에 `import "../app.css";`를 추가하세요. 정적 폴더에 둔 폰트는 `/fonts/...` 주소로 접근할 수 있어요.',
          'Pretendard의 라이선스 파일도 함께 복사해 둡니다. 학습 사이트에서 쓰던 파일을 그대로 가져와도 돼요.',
        ],
        codeBlocks: [
          {
            label: 'static/fonts/에 둘 파일',
            language: 'text',
            code: `static/fonts/PretendardVariable.woff2
static/fonts/Pretendard-LICENSE.txt`,
          },
          {
            label: 'src/app.css',
            language: 'css',
            code: `@font-face {
  font-family: 'Pretendard Variable';
  src: url('/fonts/PretendardVariable.woff2') format('woff2-variations');
  font-weight: 45 920;
  font-style: normal;
  font-display: swap;
}

:root {
  font-family: 'Pretendard Variable', 'Apple SD Gothic Neo', sans-serif;
}`,
          },
        ],
        note: {
          title: '폰트는 로컬에만',
          text:
            'HTML에 외부 폰트 주소를 넣지 않았는지, 네트워크 탭에서 외부 폰트 요청이 없는지 확인해요. 이미지도 같은 원칙으로 프로젝트 안에 둡니다.',
        },
      },
      {
        title: '키보드와 스크린 리더도 확인해요',
        paragraphs: [
          '마우스 없이 Tab 키만 눌러 처음부터 끝까지 이동해 보세요. 이동 링크와 체크박스가 순서대로 보이고, 현재 위치가 눈에 보이면 좋아요. Enter나 Space로도 체크할 수 있어야 합니다.',
          '링크는 다른 위치나 페이지로 이동할 때 `<a>`를, 동작을 실행할 때 `<button>`을 씁니다. H1은 페이지에 하나, 섹션은 H2, 항목과 단계는 H3로 이어지게 유지하세요.',
          '체크박스는 `<label>`로 글자와 연결하고, URL이 없는 아이콘 버튼을 만든다면 `aria-label`로 이름을 붙입니다. 색만으로 상태를 알리지 않는다는 점도 기억해요.',
          '터치 영역은 최소 44px 정도로 잡고, 체크박스 줄 전체를 누를 수 있게 만듭니다. 화면이 좁다고 글자를 너무 작게 줄이지 않아요.',
        ],
        codeBlocks: [
          {
            label: 'src/app.css · 터치와 포커스',
            language: 'css',
            code: `:focus-visible {
  outline: 3px solid #1d1c19;
  outline-offset: 3px;
}

a,
button {
  min-height: 44px;
}

label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-height: 44px;
  padding: 8px 0;
}`,
          },
        ],
      },
      {
        title: '폰에서 다시 한 번 직접 눌러 봐요',
        paragraphs: [
          '개발자 도구의 기기 모드에서 체크박스를 몇 개 누르고, 새로고침한 뒤 그대로 남아 있는지 확인해 보세요. 버튼과 링크도 손가락으로 누르기 편한지 봅니다.',
          '이 과정은 “다 만들고 나서 예쁘게”가 아니라, 매 단계에서 폰으로 확인하는 습관을 들이는 게 목적이에요. 넘치는 부분을 발견하면 그 자리에서 고칩니다.',
        ],
      },
    ],
    tasks: [
      {
        id: 'china-mobile-width',
        label: '375px에서 홈과 체크리스트에 가로 스크롤이 생기지 않아요.',
      },
      {
        id: 'china-mobile-keyboard',
        label: '키보드 Tab으로 이동하고 체크박스를 Space로 바꿀 수 있으며, 포커스가 보여요.',
      },
      {
        id: 'china-mobile-font',
        label: 'Pretendard를 로컬 파일로 불러왔고, 외부 폰트 요청이 없어요.',
      },
      {
        id: 'china-mobile-headings',
        label: 'H1은 하나, 섹션은 H2, 항목은 H3 순서로 읽히고 체크박스마다 이름이 있어요.',
      },
    ],
    references: [
      { label: 'media query로 반응형 만들기', href: '#/lesson/media-query' },
      { label: 'HTML 태그 & Svelte 기본 사전', href: '#/html' },
    ],
  },
  {
    id: 'china-seo',
    chapterId: 'china-launch',
    title: '검색 정보와 운영 안내',
    subtitle: '공유 미리보기, 사이트맵, 그리고 푸터를 챙겨요.',
    duration: '25분',
    level: '공개할 준비',
    goal:
      'OG 정보, sitemap.xml, robots.txt, 정보 기준일·업데이트 로그·제보 메일 자리·면책 문구를 넣는다.',
    intro:
      '좋은 내용만큼 “이 사이트가 무엇이고, 언제 기준인지”를 분명히 알려 주는 것도 중요해요. 검색 결과와 공유 미리보기에 보여 줄 정보를 정리합니다.',
    source: 'china-site-content-draft.md · 1번 기본 정보, 6번 운영, 8번 개발 메모',
    sections: [
      {
        title: '공유했을 때 보이는 정보를 넣어요',
        paragraphs: [
          '3단계에서 만든 `<svelte:head>`에 Open Graph(OG) 태그를 더합니다. 카카오톡 같은 곳에 링크를 붙였을 때 큰 제목과 설명이 이 문구로 보여요.',
          'title과 description은 이미 넣었어요. 여기서는 `og:title`, `og:description`, `og:type`을 추가합니다. `og:url`과 `og:image`는 실제 배포 주소와 대표 이미지가 준비된 뒤 그 값으로 채워요. 주소를 미리 지어내지 않습니다.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · svelte:head 안에 추가',
            language: 'svelte',
            code: `<meta property="og:title" content="중국갈때 — 중국 가기 전에 확인해야 할 것들" />
<meta
  property="og:description"
  content="중국에 처음 가는 한국인을 위해 결제, 앱, 교통, 준비물을 순서대로 정리했습니다. 2027년 1월 직접 확인한 내용을 기준으로 업데이트합니다."
/>
<meta property="og:type" content="website" />`,
          },
        ],
      },
      {
        title: '검색 엔진에 보여 줄 페이지 목록을 만들어요',
        paragraphs: [
          'sitemap.xml은 사이트에 어떤 페이지가 있는지 알려 주는 파일이에요. 이번 버전은 홈 한 페이지뿐이라 주소도 하나만 들어갑니다.',
          '`static` 폴더에 둔 파일은 빌드할 때 사이트 루트로 그대로 복사돼요. 아래 `YOUR-DOMAIN`은 설명용 자리표시자입니다. 실제 배포 주소를 받은 뒤 빠짐없이 바꾸세요.',
          '`robots.txt`에는 검색 로봇이 사이트를 읽어도 된다는 안내와 사이트맵 위치를 적습니다.',
        ],
        codeBlocks: [
          {
            label: 'static/sitemap.xml',
            language: 'xml',
            code: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://YOUR-DOMAIN/</loc>
  </url>
</urlset>`,
          },
          {
            label: 'static/robots.txt',
            language: 'text',
            code: `User-agent: *
Allow: /
Sitemap: https://YOUR-DOMAIN/sitemap.xml`,
          },
        ],
      },
      {
        title: '푸터에 운영 정보를 둬요',
        paragraphs: [
          '푸터에는 정보 기준일, 업데이트 로그 자리, 제보 이메일 자리, 면책 문구를 둡니다. 기준일은 첫 화면 배지와 같은 “2027년 1월 직접 확인 기준”을 써요.',
          '아직 받을 이메일 주소가 없으면 주소를 만들어내지 말고 “준비 중”으로 둡니다. 실제 주소가 생기면 `mailto:` 링크로 바꿔요. 업데이트 로그도 첫 공개 후 날짜와 바뀐 내용을 기록합니다.',
          '제보 폼과 댓글은 만들지 않아요. 이번 범위는 정적 콘텐츠와 체크리스트까지입니다.',
        ],
        codeBlocks: [
          {
            label: 'src/routes/+page.svelte · 홈 아래',
            language: 'svelte',
            code: `<footer class="site-footer">
  <p><strong>정보 기준일</strong> 2027년 1월 직접 확인 기준</p>
  <p><strong>업데이트 로그</strong> 첫 공개 후 날짜와 바뀐 내용을 기록합니다.</p>
  <p><strong>제보 이메일</strong> 준비 중</p>
  <p>
    이 사이트는 직접 여행하며 확인한 내용과 공식 안내를 구분해서 표시합니다.
    정보는 달라질 수 있으니 공식 안내를 함께 확인하세요.
  </p>
</footer>`,
          },
        ],
      },
      {
        title: '공개한 뒤에 검색 도구에 알려요',
        paragraphs: [
          '사이트를 실제 주소에 올린 뒤에는 네이버 서치어드바이저와 구글 서치 콘솔에 sitemap.xml을 제출합니다. 이 단계는 배포 전에는 할 수 없으니 8단계와 이어서 기억해 두세요.',
          '분석 도구와 광고는 넣지 않아요. 검색 도구에 사이트를 알리는 것과 방문자를 추적하는 것은 다릅니다.',
        ],
      },
    ],
    tasks: [
      {
        id: 'china-seo-og',
        label: 'title, description과 OG title·description·type을 넣었어요.',
      },
      {
        id: 'china-seo-files',
        label: 'static/sitemap.xml과 static/robots.txt를 만들고, 배포 전에 바꿀 YOUR-DOMAIN을 표시해 두었어요.',
      },
      {
        id: 'china-seo-footer',
        label: '푸터에 기준일, 업데이트 로그 자리, 제보 이메일 자리, 면책 문구가 있어요.',
      },
      {
        id: 'china-seo-honest',
        label: '제보 이메일 주소를 지어내지 않았고, 업데이트 로그는 실제 기록 전까지 준비 중으로 두었어요.',
      },
    ],
    references: [],
  },
  {
    id: 'china-launch',
    chapterId: 'china-launch',
    title: '빌드하고 배포하기',
    subtitle: '정적 결과물을 확인하고, 실제 주소에서 다시 시험해요.',
    duration: '30분',
    level: '출시와 그다음',
    goal:
      '`npm run check`와 `npm run build`를 통과시키고, 정적 결과물을 실제 주소에 올려 375px에서 다시 확인한다.',
    intro:
      '마지막은 기능을 더하는 시간이 아니라, 만든 것을 꺼내 놓는 시간이에요. 빌드가 성공해도 실제 주소에서 확인하지 않으면 끝난 게 아닙니다.',
    source: 'china-site-content-draft.md · 8번 개발 메모, 9번 MVP 출시 전 체크리스트',
    sections: [
      {
        title: '타입 검사와 빌드를 실행해요',
        paragraphs: [
          '`npm run check`는 TypeScript와 Svelte 파일의 문제를 찾아줘요. 오류가 있으면 화면을 만들기 전에 고칩니다.',
          '`npm run build`는 정적 사이트를 만들어요. 성공하면 프로젝트 폴더 안에 `build/`가 생기고, 그 안에 `index.html`이 들어 있어요. 이 폴더가 바로 배포할 결과물입니다.',
          '빌드 결과를 내 컴퓨터에서 미리 보고 싶으면 `npm run preview`를 실행합니다. 확인이 끝나면 `Ctrl+C`로 멈춰요.',
        ],
        codeBlocks: [
          {
            label: '터미널 · china-galttae 폴더에서',
            language: 'bash',
            code: `npm run check
npm run build
npm run preview`,
          },
        ],
      },
      {
        title: '정적 호스팅에 올리고 README를 남겨요',
        paragraphs: [
          '정적 파일만 올릴 수 있는 호스팅을 한 곳 고릅니다. 호스팅 설정에 빌드 명령은 `npm run build`, 결과 폴더는 `build`를 적어요. 저장소와 연결해서 자동 배포하거나, 내 컴퓨터에서 만든 `build/` 폴더를 직접 올릴 수 있습니다.',
          '호스팅마다 화면과 설정 이름이 달라서 여기서는 특정 서비스를 정하지 않아요. 대신 실제로 고른 곳의 방법을 README에 적습니다.',
          'README에는 로컬 실행, 검사, 빌드, 미리보기, 배포 방법을 적어 두세요. 몇 달 뒤의 내가 다시 열었을 때 바로 실행할 수 있어야 합니다.',
        ],
        codeBlocks: [
          {
            label: 'README.md · 예시',
            language: 'md',
            code: `# 중국갈때

중국에 처음 가는 한국인을 위한 출발 전 준비 정보 사이트입니다.

## 로컬 실행

    npm install
    npm run dev

## 확인과 빌드

    npm run check
    npm run build
    npm run preview

## 배포

    npm run build

    build/ 폴더를 정적 호스팅에 올립니다.

    (사용한 호스팅 이름과 설정을 여기에 적으세요.)`,
          },
        ],
        note: {
          title: 'YOUR-DOMAIN을 바꾸는 것을 잊지 마세요',
          text:
            '실제 주소가 나오면 sitemap.xml, robots.txt, 필요하면 OG URL에도 그 주소를 넣으세요. 바꾼 뒤 다시 배포해야 검색 도구가 올바른 주소를 읽습니다.',
        },
      },
      {
        title: '출시 전 체크리스트를 하나씩 확인해요',
        paragraphs: [
          '아래 항목은 초안의 MVP 출시 전 체크리스트와 프로젝트 완료 기준을 합친 것이에요. 하나라도 비어 있으면 배포를 미루고, 그 항목만 작게 고칩니다.',
          '특히 폰에서 실제 공개 주소를 직접 열어 보세요. 내 컴퓨터의 개발 서버에서 보이던 것과 다를 수 있어요. 체크박스를 체크하고 새로고침해도 남는지, 링크가 알맞은 섹션으로 가는지도 실제 주소에서 확인합니다.',
        ],
        bullets: [
          '`npm run check`와 `npm run build`가 오류 없이 끝났다.',
          '결제 섹션에 실제로 확인한 항목이 3개 이상 있다.',
          '`[확인 필요]` 항목은 공개 전에 확인하거나 뺐고, 확인하지 않은 내용을 공식이나 직접 확인처럼 쓰지 않았다.',
          '375px 화면에서 가로 스크롤이 없고 읽기 편하다.',
          '체크리스트가 새로고침 후에도 유지되고, 항목 링크가 맞는 섹션으로 간다.',
          'title, description, OG, sitemap.xml, robots.txt가 적용되어 있다.',
          '폰에서 실제 공개 주소가 열린다.',
          '정보 기준일과 업데이트 로그 자리가 보인다.',
          'README에 로컬 실행과 배포 방법이 적혀 있다.',
          '로그인, 서버, 데이터베이스, 댓글, 제보 폼이 없다.',
        ],
      },
      {
        title: '여행 중에는 메모만, 돌아온 뒤에 업데이트해요',
        paragraphs: [
          '출국 전에는 사이트를 더 키우기보다 공개 주소를 확보하고, 실제로 확인한 것을 기록하는 데 집중하세요. 여행 중에는 사이트를 고치지 말고 메모만 합니다.',
          '메모에는 날짜와 도시, 겪은 상황, 막힌 점, 해결 방법, 스크린샷, 출처가 공식인지 직접인지, 넣을 섹션을 적어요. 결제 절차와 앱 화면처럼 바뀌기 쉬운 내용은 날짜와 화면을 함께 남기는 것이 좋습니다.',
          '돌아온 뒤에는 확인한 내용만 `direct`로 바꾸고, 공식 안내를 다시 본 내용은 `official`로 정리합니다. 바꾼 날짜와 내용은 푸터의 업데이트 로그에 남기세요. 그러면 “2027년 1월 직접 확인 기준”이 실제 기록이 됩니다.',
        ],
      },
    ],
    tasks: [
      {
        id: 'china-launch-build',
        label: 'npm run check와 npm run build가 오류 없이 끝났고, build/index.html을 확인했어요.',
      },
      {
        id: 'china-launch-readme',
        label: 'README에 로컬 실행, 검사, 빌드, 미리보기, 실제 사용할 배포 방법을 적었어요.',
      },
      {
        id: 'china-launch-live',
        label: '정적 호스팅에 올리고, 실제 주소의 YOUR-DOMAIN 자리표시자를 모두 바꿨어요.',
      },
      {
        id: 'china-launch-phone',
        label: '폰에서 공개 주소를 열어 375px 화면과 새로고침 후 체크리스트 유지를 확인했어요.',
      },
      {
        id: 'china-launch-review',
        label: '출시 전 체크리스트를 모두 확인했고, 확인하지 않은 정보를 확정처럼 쓰지 않았어요.',
      },
    ],
    references: [
      {
        label: 'SvelteKit 정적 빌드 이해',
        href: '#/build',
        note: '`prerender`와 `adapter-static`이 어떤 파일을 만드는지 다시 확인해요.',
      },
      { label: '학습 기록에서 완료한 단계 돌아보기', href: '#/progress' },
      { label: 'HTML 태그 & Svelte 기본 사전', href: '#/html' },
    ],
  },
];

export const chinaLessons = rawChinaLessons.map((lesson, index) => {
  const chapter = chinaChapters.find((item) => item.id === lesson.chapterId);
  return {
    ...lesson,
    number: index + 1,
    track: 'china',
    kind: 'guide',
    chapterNumber: chapter?.number ?? '',
    chapterTitle: chapter?.title ?? '',
    chapterColor: chapter?.color ?? '#b4412f',
    chapterSoft: chapter?.soft ?? '#f9e4de',
  };
});

export const chinaCurriculum = chinaChapters.map((chapter) => ({
  ...chapter,
  lessons: chinaLessons.filter((lesson) => lesson.chapterId === chapter.id),
}));

export const chinaTotalLessons = chinaLessons.length;

export const chinaTotalMinutes = chinaLessons.reduce((sum, lesson) => {
  const minutes = Number.parseInt(lesson.duration, 10);
  return sum + (Number.isFinite(minutes) ? minutes : 0);
}, 0);
