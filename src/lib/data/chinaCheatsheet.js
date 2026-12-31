export const chinaCheatsheet = {
  eyebrow: 'China project reference',
  title: '중국갈때 만들기 치트시트',
  lead: '실제 프로젝트를 만들 때 자주 꺼내 보는 명령과 코드 조각이에요. 화면의 여행 정보가 아니라, 프로젝트를 굴러가게 하는 최소한의 설정만 모았습니다.',
  categories: [
    { id: 'terminal', label: '터미널 명령', color: '#b4412f', soft: '#f9e4de' },
    { id: 'kit', label: 'SvelteKit 설정', color: '#2d7457', soft: '#e2f0e8' },
    { id: 'content', label: '내용과 상태', color: '#405f9b', soft: '#e5ebf7' },
    { id: 'publish', label: '공개 정보', color: '#a66a16', soft: '#f8ecd5' },
  ],
  items: [
    {
      id: 'terminal-create',
      category: 'terminal',
      title: 'SvelteKit 정적 프로젝트 만들기',
      syntax:
        'npx sv@1.12.1 create china-galttae --template minimal --types ts --add "sveltekit-adapter=adapter:static" --install npm --no-download-check',
      description:
        'SvelteKit + TypeScript + adapter-static 프로젝트를 새 폴더에 만듭니다. 학습 사이트와 다른 폴더에서 실행하세요.',
      keywords: 'create sv sveltekit adapter static typescript 프로젝트 생성 명령',
    },
    {
      id: 'terminal-dev',
      category: 'terminal',
      title: '개발 서버 시작',
      syntax: 'npm run dev',
      description:
        '프로젝트 폴더에서 실행합니다. 5173이 이미 사용 중이면 다음 빈 포트로 열리니 터미널에 표시된 주소를 확인하세요.',
      keywords: 'dev develop 개발 서버 로컬 실행 npm run',
    },
    {
      id: 'terminal-check',
      category: 'terminal',
      title: '타입과 Svelte 오류 검사',
      syntax: 'npm run check',
      description:
        'TypeScript와 Svelte 파일에서 찾은 오류를 보여 줍니다. 코드를 바꾼 뒤에는 빌드보다 먼저 실행하는 습관이 좋아요.',
      keywords: 'check svelte-check typescript 타입 검사 오류',
    },
    {
      id: 'terminal-build',
      category: 'terminal',
      title: '정적 사이트로 빌드',
      syntax: 'npm run build\nnpm run preview',
      description:
        '빌드하면 build/ 폴더에 정적 결과물이 생깁니다. preview로 그 결과를 로컬에서 미리 확인할 수 있어요.',
      keywords: 'build preview static 정적 빌드 결과물 배포',
    },
    {
      id: 'kit-adapter',
      category: 'kit',
      title: 'adapter-static 설정',
      syntax: `import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })]
});`,
      description:
        'SvelteKit 3 생성 프로젝트는 vite.config.ts에서 어댑터를 정합니다. svelte.config.js를 따로 찾지 않아도 돼요.',
      keywords: 'adapter static vite.config sveltekit 어댑터 정적 svelte.config',
    },
    {
      id: 'kit-prerender',
      category: 'kit',
      title: '모든 페이지를 미리 만들기',
      syntax: '// src/routes/+layout.ts\nexport const prerender = true;',
      description:
        '빌드할 때 페이지를 HTML로 미리 만들어 둡니다. 서버에서 렌더링할 필요가 없는 완전한 정적 사이트의 기본 설정이에요.',
      keywords: 'prerender ssg layout.ts 정적 사전 렌더링',
    },
    {
      id: 'kit-css-import',
      category: 'kit',
      title: '전역 CSS 불러오기',
      syntax: `// src/routes/+layout.svelte의 script 안에
import '../app.css';`,
      description:
        'src/app.css를 만들었다면 레이아웃에서 한 번 불러옵니다. 폰트와 기본 스타일을 이 파일에 모아요.',
      keywords: 'app.css layout css import 전역 스타일 폰트',
    },
    {
      id: 'content-types',
      category: 'content',
      title: '콘텐츠 기본 타입',
      syntax: `export type Badge = 'official' | 'direct' | 'checking';

export type InfoItem = {
  id: string;
  title: string;
  summary: string;
  checks: string[];
  badge: Badge;
};`,
      description:
        '항목마다 제목, 한 줄 결론, 확인할 것, 배지를 가진다는 약속을 타입으로 적어 둡니다.',
      keywords: 'type typescript infoitem badge summary checks content.ts',
    },
    {
      id: 'content-badges',
      category: 'content',
      title: '세 가지 배지',
      syntax: `official → '공식 안내 기준'
direct   → '직접 확인'
checking → '확인 중'`,
      description:
        '초안의 표시 기호는 화면에 그대로 내보내지 않습니다. 실제로 확인하기 전에는 checking으로 둡니다.',
      keywords: 'badge official direct checking 공식 직접 확인 중 배지',
    },
    {
      id: 'content-sections',
      category: 'content',
      title: '다섯 섹션 앵커',
      syntax: `#before     출발 전
#payment    결제
#apps       중국에서 쓸 앱
#transport  교통
#local      현지에서`,
      description:
        '섹션 id는 이 다섯 개를 그대로 씁니다. 체크리스트 항목과 CTA의 href도 같은 id로 연결해요.',
      keywords: 'before payment apps transport local section anchor id 섹션 앵커',
    },
    {
      id: 'content-checklist',
      category: 'content',
      title: '체크리스트 항목 모양',
      syntax: `{
  id: 'payment-test',
  phase: 'D-7',
  title: '소액 결제 테스트',
  href: '#payment',
}`,
      description:
        'phase는 D-14, D-7, D-1, 당일 중 하나입니다. id는 저장할 때 열쇠로 쓰므로 겹치지 않게 지어요.',
      keywords: 'checklist dday phase d-14 d-7 d-1 당일 항목',
    },
    {
      id: 'content-storage',
      category: 'content',
      title: '한 항목만 저장하기',
      syntax: `checked = { ...checked, [id]: true };

localStorage.setItem(
  'china-galttae:checklist:v1',
  JSON.stringify(checked),
);`,
      description:
        '체크할 때는 새 객체를 만들어 state를 바꿉니다. 저장은 { 항목id: true } 모양의 객체를 JSON으로 기록해요.',
      keywords: 'localstorage storage 저장 state object record checklist 새로고침',
    },
    {
      id: 'publish-og',
      category: 'publish',
      title: '공유 미리보기 태그',
      syntax: `<meta property="og:title" content="중국갈때 — 중국 가기 전에 확인해야 할 것들" />
<meta property="og:description" content="..." />
<meta property="og:type" content="website" />`,
      description:
        'OG title과 description, type을 svelte:head에 넣습니다. og:url과 og:image는 실제 배포 주소와 이미지가 생긴 뒤 채워요.',
      keywords: 'og opengraph meta 공유 title description head seo',
    },
    {
      id: 'publish-sitemap',
      category: 'publish',
      title: 'sitemap.xml',
      syntax: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://YOUR-DOMAIN/</loc>
  </url>
</urlset>`,
      description:
        '이번 버전은 홈 한 페이지뿐이라 주소 하나만 넣습니다. YOUR-DOMAIN은 배포 후 실제 주소로 바꿔요.',
      keywords: 'sitemap xml 검색 seo static loc domain',
    },
    {
      id: 'publish-robots',
      category: 'publish',
      title: 'robots.txt',
      syntax: `User-agent: *
Allow: /
Sitemap: https://YOUR-DOMAIN/sitemap.xml`,
      description:
        '검색 로봇이 사이트를 읽어도 된다고 알리고, 사이트맵 위치를 함께 적습니다.',
      keywords: 'robots txt sitemap 검색 크롤링 공개',
    },
  ],
};
