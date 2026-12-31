# 웹 한 조각

**Svelte를 배우며 ‘중국갈때’ MVP를 직접 만드는 프로젝트형 학습 사이트**입니다. Svelte 5 + Vite로 만들었고, 서버나 로그인 없이 브라우저에서 바로 학습할 수 있어요.

> 이 저장소는 **학습 사이트**입니다. 실제 ‘중국갈때’ 서비스는 기본 트랙의 8단계를 따라 **별도의 SvelteKit 폴더**에서 만듭니다. 이 저장소에는 실제 서비스 구현이 포함되어 있지 않으며, 강의에서 그 구현 순서와 코드를 가르칩니다.

- **중국갈때 프로젝트 코스 (기본)** — 출국 전에 배포할 정적 사이트를 만드는 8단계
- **Svelte 트랙** — 첫 컴포넌트부터 할 일 앱 완성까지, 12개 실습 레슨
- **CSS 트랙** — 선택자와 박스 모델부터 반응형까지, 12개 실습 레슨
- **HTML 사전** — HTML 태그, 속성, Svelte 문법을 처음부터 자세히 읽는 참고 자료
- **정적 빌드 참고** — Svelte·SvelteKit·Vite의 역할부터 `build/` 폴더가 만들어지는 흐름까지 설명하는 개념 페이지

‘중국갈때’ 코스는 **가이드형**이에요. 지금 보고 있는 사이트 안에서 코드를 실행하는 대신, 실제 프로젝트 폴더에서 직접 파일을 만들고, 단계별 할 일을 체크하며 진행합니다. Svelte·CSS 트랙은 기존처럼 브라우저에서 코드를 실제로 컴파일하고 실행합니다.

![중국갈때 프로젝트 코스 홈](docs/home.png)

## 무엇이 있나요?

- **중국갈때 8단계** — 프로젝트 준비, `content.ts` 데이터 설계, 홈 카피, 다섯 섹션과 배지, D-day 체크리스트, 모바일·로컬 폰트·접근성, SEO와 운영 안내, 정적 빌드와 배포
- **단계별 직접 해보기** — 체크한 할 일과 완료한 단계를 브라우저에 저장하고, 새로고침 후에도 이어서 볼 수 있어요
- **Svelte 12개 실습 레슨** — 컴포넌트, `$state`, `$derived`, `{#if}`, `{#each}`, `bind:value`, `$props()`, 콜백 props, `class:`, `$effect`, 접근성, `transition:fade`, 최종 할 일 앱
- **CSS 12개 실습 레슨** — 선택자, 색과 글자, 박스 모델, Flexbox, Grid, position, 가상 요소, transition, media query, 프로필 카드
- **실시간 Svelte 실행 미리보기** — 브라우저 안에서 Svelte 컴파일러가 코드를 컴파일하고, 결과를 Shadow DOM 안에 격리해서 보여 줘요. 오류가 나면 원인과 해당 줄을 표시해요
- **HTML 태그 & Svelte 기본 사전** — `h1`, `p`, `main`, `button`, `label` 같은 태그의 의미부터 `aria-*`, 룬과 블록까지 설명한 긴 참고 문서
- **정적 빌드 참고** — 소스가 프리렌더와 `adapter-static`을 거쳐 `build/`의 정적 파일이 되는 6단계, 개발·빌드·배포 후의 차이, 체크박스와 `localStorage`가 브라우저에서 동작하는 시점
- **세 트랙 진행 관리** — 트랙마다 진행률을 따로 계산하고, 완료한 레슨·작성 중인 코드·가이드 할 일을 브라우저에 자동 저장해요
- **치트시트** — 중국갈때 만들기 15개, Svelte 22개, CSS 24개. 검색, 카테고리 필터, 코드 복사, 연결된 레슨 이동
- **Pretendard 로컬 폰트** — 외부 CDN이나 Google Fonts 없이 사이트에 번들한 가변 폰트를 쓰고, 작은 글자를 조금 키워 읽기 편하게 다듬었어요
- **반응형 UI** — 좁은 화면에서는 사이드 레일이 드로어가 되고, 레슨 작업대와 가이드가 세로로 쌓여요

![중국갈때 5단계 가이드 화면](docs/lesson.png)

<p>
  <img src="docs/mobile.png" alt="모바일 중국갈때 가이드 화면" width="300" />
</p>

## 실행하기

Node.js `^20.19.0` 또는 `>=22.12.0`이 필요해요.

```bash
npm install
npm run dev
```

터미널에 표시되는 주소(기본 `http://localhost:5173`)를 브라우저에서 열면 됩니다.

```bash
npm run build
npm run preview
```

## 검증 명령

```bash
# 중국갈때 단계 데이터, CSS·Svelte 레슨, 정적 체크, Svelte 컴파일 가능 여부 검사
npm run test:lessons

# Svelte 타입·접근성·스타일 진단
npm run check

# 실제 Chrome으로 전체 흐름 점검 (dev 서버 실행 중이어야 함)
npm run test:e2e
```

`test:lessons`는 중국갈때 8단계의 필수 문구·구성과 치트시트, 정적 빌드 참고 페이지의 설명 구성을 확인하고, CSS 12개와 Svelte 12개 레슨의 모든 정답 코드가 체크를 통과하는지, 시작 코드가 이미 전부 통과하지는 않는지, Svelte 파일이 실제로 컴파일되는지 확인합니다.

`test:e2e`는 실제 브라우저에서 다음을 확인합니다.

- 중국갈때가 기본 트랙으로 열리고, 세 트랙 탭과 8단계 커리큘럼·치트시트가 표시되는지
- 중국갈때 8단계의 가이드, 코드 예시, 할 일 체크, 완료 저장, 새로고침 후 복원이 동작하는지
- Svelte 레슨 12개의 정답을 에디터에 넣고 실제로 컴파일·실행한 뒤, 주요 상호작용(카운터, 수량 계산, 로그인 토글, 할 일 추가, 완료/삭제, 필터, 빈 상태, localStorage 저장)이 동작하는지
- 컴파일 오류가 표시되고, 고치면 미리보기가 다시 나타나는지
- CSS 레슨 12개의 기존 흐름(정답, 미리보기, 모바일 너비 전환, hover transition)이 그대로 동작하는지
- 세 트랙 전환, 학습 기록 100% 표시, 초기화 대화상자
- Retina(DPR 2)에서 CSS 미리보기 iframe이 올바른 CSS 픽셀 크기로 렌더링되는지
- HTML 사전의 Markdown 렌더링, 표 가로 스크롤, 목차 이동이 동작하는지
- 정적 빌드 참고 페이지의 역할 카드·빌드 단계·FAQ·코스 링크가 표시되는지
- 375px 모바일에서 중국갈때 홈·가이드, HTML 사전, 정적 빌드, Svelte 레슨, 드로어, 세 트랙 전환이 동작하고 가로 넘침이 없는지

기본 Chrome 경로는 macOS용(`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`)입니다. 다른 환경에서는 환경 변수로 지정하세요.

```bash
CHROME_PATH="/path/to/chrome" BASE_URL="http://127.0.0.1:5173" npm run test:e2e
```

## 커리큘럼

### 중국갈때 트랙 — 중국갈때 MVP 만들기

| 챕터 | 단계 |
| --- | --- |
| 01 프로젝트 시작 | SvelteKit 프로젝트 준비 · 콘텐츠를 데이터로 모으기 |
| 02 화면 만들기 | 홈 화면 만들기 · 다섯 섹션과 배지 그리기 |
| 03 체크리스트 | D-day 체크리스트 만들기 |
| 04 출시하기 | 모바일과 읽기 편함 · 검색 정보와 운영 안내 · 빌드하고 배포하기 |

각 단계는 “무엇을 만드는지 → 왜 그렇게 하는지 → 실제로 확인할 일” 순서로 되어 있어요. 초안에 없는 결제·앱·비자 정보를 보충하지 않고, 확인 전에는 `확인 중` 배지로 두는 규칙을 코드 예시에도 적용합니다.

코스에서 사용하는 SvelteKit 3 설정은 실제 생성 프로젝트에서 확인했어요. SvelteKit 3 생성 프로젝트는 `svelte.config.js` 대신 `vite.config.ts`의 `sveltekit({ adapter: adapter() })`로 정적 어댑터를 설정하고, `src/routes/+layout.ts`에 `export const prerender = true;`를 둡니다.

### Svelte 트랙 — Svelte로 처음 만드는 웹 앱

| 챕터 | 레슨 |
| --- | --- |
| 01 Svelte 첫걸음 | Svelte가 뭐예요? 첫 컴포넌트 · `$state` · `$derived` |
| 02 화면 그리기 | `{#if}` · `{#each}` · 입력과 이벤트로 할 일 추가하기 |
| 03 컴포넌트로 나누기 | `$props()` · 콜백 props · `class:`로 완료 상태 꾸미기 |
| 04 진짜 앱으로 완성 | `$effect`와 localStorage · 접근성과 transition · 최종 프로젝트: 할 일 앱 완성 |

레슨 6부터는 **할 일 앱**을 조금씩 키워 갑니다. 레슨 12를 마치면 할 일 추가, 완료 토글, 삭제, 필터, 빈 상태, localStorage 저장, 접근성 라벨, fade 전환이 모두 들어간 앱이 완성돼요.

### CSS 트랙 — CSS 기초 체력

| 챕터 | 레슨 |
| --- | --- |
| 01 기초 체력 | 선택자와 선언 · 색과 글자 · 박스 모델 |
| 02 배치의 감각 | display와 가운데 정렬 · Flexbox 정렬 · `flex: 1`과 줄 바꿈 · CSS Grid |
| 03 디테일의 차이 | position · 가상 요소 · transition과 transform |
| 04 완성과 반응 | media query · 최종 챌린지(프로필 카드) |

### HTML 사전

사이드바의 **HTML 사전**에서 HTML 태그와 Svelte 문법을 한 문서로 읽을 수 있어요. 원본은 [docs/html-svelte-basics.md](docs/html-svelte-basics.md)이고, 사이트에서는 그 파일을 Markdown으로 렌더링합니다.

### 정적 빌드 참고

사이드바의 **정적 빌드**에서 [정적 빌드 참고 페이지](src/lib/components/StaticBuildView.svelte)를 열 수 있어요. 중국갈때 1단계와 8단계의 참고 자료에서도 연결됩니다.

- Svelte, SvelteKit, Vite가 각각 맡는 역할
- 소스 파일이 컴파일·프리렌더·번들·어댑터를 거쳐 `build/`로 가는 6단계
- `npm run dev`, `npm run build`, `npm run preview`, 배포 후에 무엇이 실행되는지
- `build/index.html`에 들어가는 내용과, JavaScript·`onMount`·localStorage로 체크 상태가 살아나는 순서
- `build/`를 직접 고치면 안 되는 이유, 학습 사이트의 `dist/`와 중국갈때의 `build/` 차이

페이지 내용은 [staticBuild.js](src/lib/data/staticBuild.js)에 정리되어 있습니다.

![정적 빌드 참고 페이지](docs/static-build.png)

## 프로젝트 구조

```text
src/
├─ App.svelte                     # 해시 라우팅, 세 트랙 상태, 진행률 저장, 모바일 레이아웃
├─ app.css                        # 디자인 토큰, 버튼, 타이포그래피, 리셋
├─ main.js
├─ assets/fonts/pretendard/       # Pretendard 가변 폰트와 라이선스
└─ lib/
   ├─ preview.js                  # CSS 미리보기 iframe 문서
   ├─ svelte/
   │  ├─ runtime.js               # Svelte 런타임을 브라우저 전역에 연결
   │  ├─ compile.js               # svelte/compiler로 .svelte 파일 컴파일 + 모듈 실행
   │  └─ verify.js                # 완료 확인용 컴파일·마운트 스모크 테스트
   ├─ data/
   │  ├─ courses.js               # 중국갈때/Svelte/CSS 트랙 메타데이터와 조회 헬퍼
   │  ├─ chinaCourse.js           # 중국갈때 8단계 가이드 콘텐츠와 코드 예시
   │  ├─ chinaCheatsheet.js       # 중국갈때 만들기 치트시트 15개
   │  ├─ staticBuild.js           # SvelteKit 정적 빌드 참고 설명과 FAQ
   │  ├─ svelteLessons.js         # Svelte 12개 레슨 + 파일별 시작/정답 코드 + 체크
   │  ├─ lessons.js               # CSS 12개 레슨 + 체크
   │  ├─ svelteCheatsheet.js      # Svelte 치트시트 22개
   │  └─ cheatsheet.js            # CSS 치트시트 24개
   ├─ utils/
   │  ├─ validation.js            # CSS 파서·정규화·체크 평가
   │  └─ svelteValidation.js      # Svelte 정적 체크 컨텍스트
   └─ components/
      ├─ Sidebar.svelte           # 학습 레일 / 모바일 드로어
      ├─ TrackTabs.svelte         # 중국갈때 ↔ Svelte ↔ CSS 트랙 전환 탭
      ├─ HomeView.svelte
      ├─ LessonView.svelte        # CSS 레슨 화면
      ├─ SvelteLessonView.svelte  # Svelte 레슨 화면 (멀티 파일 탭, 실행 상태, 체크)
      ├─ GuideLessonView.svelte   # 중국갈때 가이드 화면 (코드 예시, 할 일 체크)
      ├─ CodeEditor.svelte        # CodeMirror 6 래퍼 (CSS / Svelte)
      ├─ Preview.svelte           # CSS sandboxed iframe 미리보기
      ├─ SveltePreview.svelte     # Svelte 컴파일 결과 Shadow DOM 미리보기
      ├─ LessonDiagram.svelte     # CSS·Svelte 개념 다이어그램
      ├─ CheatsheetView.svelte
      ├─ ProgressView.svelte
      ├─ HtmlReferenceView.svelte # Markdown 기반 HTML 사전
      ├─ StaticBuildView.svelte   # 정적 빌드 참고 페이지
      ├─ ConfirmDialog.svelte     # 네이티브 <dialog>
      └─ RichText.svelte          # 인라인 코드가 섞인 문장 렌더링
docs/
├─ home.png
├─ lesson.png
├─ mobile.png
├─ static-build.png
└─ html-svelte-basics.md          # HTML 사전 원본
scripts/
├─ check-lessons.mjs              # 세 트랙과 참고 자료 검증
└─ e2e.mjs                        # Playwright(Chrome) 전체 흐름 테스트
```

## 설계 메모

### Svelte 코드는 어떻게 브라우저에서 실행되나요?

서버에서 미리 빌드한 결과를 보여 주는 게 아니라, **사용자가 입력한 코드를 브라우저 안에서 그때그때 컴파일**합니다.

1. `svelte/compiler`의 `compile()`로 각 `.svelte` 파일을 클라이언트 JavaScript와 CSS로 바꿔요 (`generate: 'client'`, `runes: true`, `css: 'external'`).
2. 컴파일 결과에 들어 있는 `svelte/internal/client`, `svelte`, `svelte/store`, `svelte/transition` 같은 런타임 import를 `globalThis.__SVELTE_RUNTIME__` 참조로 바꿔요.
3. 로컬 컴포넌트 import(`./TodoItem.svelte`)는 먼저 컴파일한 자식 모듈의 Blob URL로 연결해요. 의존성 순서를 계산하므로 부모·자식 컴포넌트가 함께 동작해요.
4. 변환한 코드를 Blob URL 모듈로 실행하고, 기본 export 컴포넌트를 Shadow DOM 안에 `mount()`해요. 컴포넌트 CSS는 같은 Shadow DOM 안에만 넣기 때문에 사이트 자체의 스타일과 서로 영향을 주지 않아요.
5. 컴파일 오류가 나오면 시작 위치와 코드 프레임을 읽기 쉬운 오류 카드로 보여 주고, 고치면 다시 컴파일해요.

관련 코드: `src/lib/svelte/compile.js`, `src/lib/svelte/runtime.js`, `src/lib/components/SveltePreview.svelte`

> 참고: CSS 미리보기 iframe은 `sandbox="allow-same-origin"`만 허용하고 스크립트 실행 권한은 주지 않아요. `allow-same-origin`을 빼면 Retina/모바일 환경에서 iframe 내부 뷰포트가 절반 크기로 계산되는 Chrome 동작이 있어서, 스크립트는 막되 같은 출처만 허용했습니다. CSS iframe은 스크립트 없이 동작하고, Svelte 미리보기는 별도의 Shadow DOM에서 실행돼요.

### 중국갈때 가이드는 어떻게 동작하나요?

`src/lib/data/chinaCourse.js`의 각 단계는 설명 문단, 코드 예시, 메모, 직접 해보기 할 일을 가집니다. `GuideLessonView.svelte`는 이 데이터를 읽어 코드 예시와 체크박스를 그리고, 체크한 할 일은 다른 트랙의 작성 코드와 같은 로컬 저장소(`drafts`)에 저장해요. 할 일을 모두 체크하면 그 단계를 완료로 표시할 수 있고, 완료 날짜는 `completed`에 저장됩니다.

이 코스는 브라우저 실행 환경이 아니라 **실제 프로젝트 폴더에서 따라 하는 안내**에 맞췄어요. 그래서 SvelteKit 파일을 브라우저에서 실행하지 않고, 복사할 수 있는 코드와 확인 질문을 제공합니다. 강의의 여행 정보 예시는 초안에 있는 항목만 사용하며, 확인되지 않은 내용은 완료로 단정하지 않습니다.

### Svelte 체크는 어떻게 하나요?

`src/lib/utils/svelteValidation.js`가 각 파일의 `<script>`, 마크업, `<style>`을 나눠 읽고, 레슨별 체크 함수에 컨텍스트를 넘겨요. 체크 함수는 “`$state(0)`으로 만들었는가”, “`{#each}`가 `visibleTodos`를 순회하는가”, “`onToggle(todo.id)`를 호출하는가”처럼 배운 목표를 확인합니다.

체크리스트에는 **컴파일·실행 체크**가 하나 더 붙어요. 미리보기에서 컴파일이 성공해야 체크가 켜지고, `확인하기`를 누르면 코드를 한 번 더 컴파일하고 **실제로 마운트했다가 정리하는 스모크 테스트**까지 통과해야 레슨이 완료됩니다.

### CSS 채점은 어떻게 하나요?

`src/lib/utils/validation.js`에 외부 의존성 없는 작은 CSS 리더를 직접 구현했습니다. 주석을 제거하고 최상위 규칙과 `@media` 중첩 규칙을 읽어 선언을 모은 뒤 레슨별 체크에 넘겨요. 색상 표기(`#fff`, `white`, `rgb(...)`), `1fr 1fr 1fr`과 `repeat(3, 1fr)`, `margin: 0 auto`와 `margin-inline: auto`, `:before`와 `::before` 같은 동등한 표현을 인식합니다.

### 데이터 저장

이 학습 사이트는 모든 기록을 브라우저의 localStorage에만 저장해요.

- 완료 기록: `localStorage["css-han-jogak:completed:v1"]` (세 트랙 공통, 레슨·단계별 키)
- 작성 중인 코드·가이드 할 일: `localStorage["css-han-jogak:drafts:v1"]` (CSS는 문자열, Svelte는 파일명 맵, 중국갈때 가이드는 할 일 id 맵)
- 마지막 선택 트랙: `localStorage["css-han-jogak:track:v2"]`

마지막 트랙 키는 새 기본 코스에 맞춰 `v2`로 올렸어요. 이전 버전의 `v1` 트랙 선택은 읽지 않으므로, 업데이트 후 처음 열면 중국갈때가 기본으로 열립니다. 완료 기록과 작성 중인 코드는 그대로 남아요.

서버로 전송하지 않으며, 학습 기록 화면의 초기화 버튼으로 세 트랙의 완료 기록·코드·가이드 할 일을 모두 지울 수 있어요.

> 강의에서 실제 프로젝트에 사용하는 체크리스트 저장 키(`china-galttae:checklist:v1`)는 이 학습 사이트의 기록 키와 별개입니다.

## 새 단계·레슨 추가하기

### 중국갈때 가이드 단계

`src/lib/data/chinaCourse.js`의 `rawChinaLessons`에 단계 객체를 추가합니다. `chapterId`, `title`, `subtitle`, `duration`, `level`, `goal`, `intro`, `source`, 설명 `sections`, 코드 예시 `codeBlocks`, 직접 해보기 `tasks`를 채우고, 필요하면 `references`로 참고 레슨을 연결하세요. `npm run test:lessons`가 필수 문구·구성·치트시트를 검증합니다.

### Svelte 레슨

1. `src/lib/data/svelteLessons.js`의 `rawSvelteLessons`에 레슨 객체를 추가합니다.
2. `files` 배열에 `{ name, starter, solution }`을 적습니다. 진입 파일은 `App.svelte`여야 하고, 자식 컴포넌트는 상대 경로로 import할 수 있어요.
3. `checks` 배열에 `test(ctx)` 함수를 작성합니다. `ctx.script()`, `ctx.markup()`, `ctx.style()`, `ctx.tags()`를 사용할 수 있어요.
4. `npm run test:lessons`를 실행하면 정답 파일이 모두 컴파일되고 체크를 통과하는지 확인합니다.

### CSS 레슨

`src/lib/data/lessons.js`의 `rawLessons`에 레슨을 추가하고 `npm run test:lessons`로 검증합니다. 문법은 기존 레슨을 참고하세요.

## 기술 스택

- [Svelte 5](https://svelte.dev/) (runes) + [Vite](https://vite.dev/)
- 강의 대상: [SvelteKit 3](https://svelte.dev/docs/kit) + TypeScript + `@sveltejs/adapter-static`
- `svelte/compiler` — 브라우저 내 Svelte 컴파일
- [CodeMirror 6](https://codemirror.net/) + `@codemirror/lang-css` + `@replit/codemirror-lang-svelte`
- [Lucide](https://lucide.dev/) 아이콘
- [marked](https://marked.js.org/) — HTML 사전 Markdown 렌더링
- Pretendard 가변 폰트 로컬 번들 (SIL Open Font License 1.1, 라이선스 전문은 `src/assets/fonts/pretendard/LICENSE.txt`)
- [Fontsource](https://fontsource.org/) — JetBrains Mono 번들
- Playwright Core (개발용 브라우저 점검)
# studysvelte
