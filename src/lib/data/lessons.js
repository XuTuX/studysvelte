import { hasTransitionFor, isHorizontallyCentered } from '../utils/validation.js';

export const chapters = [
  {
    id: 'basics',
    number: '01',
    title: '기초 체력',
    subtitle: '문법과 박스 모델',
    description: '선택자와 색, 글자, 여백까지. 화면을 이루는 가장 작은 단위를 다져요.',
    color: '#e85532',
    soft: '#ffe7de',
    icon: 'basics',
  },
  {
    id: 'layout',
    number: '02',
    title: '배치의 감각',
    subtitle: 'Flexbox와 Grid',
    description: '요소를 나란히 놓고, 공간을 나누고, 격자에 맞춰 정리해요.',
    color: '#2d7457',
    soft: '#e2f0e8',
    icon: 'layout',
  },
  {
    id: 'detail',
    number: '03',
    title: '디테일의 차이',
    subtitle: '겹치고, 장식하고, 움직이기',
    description: 'position과 가상 요소, transition으로 화면에 표정을 더해요.',
    color: '#a66a16',
    soft: '#f8ecd5',
    icon: 'detail',
  },
  {
    id: 'finish',
    number: '04',
    title: '완성과 반응',
    subtitle: '반응형 그리고 한 장의 완성',
    description: '미디어 쿼리로 반응형을 만들고, 배운 것을 모아 프로필 카드를 완성해요.',
    color: '#405f9b',
    soft: '#e5ebf7',
    icon: 'finish',
  },
];

const rawLessons = [
  {
    id: 'selector-declaration',
    chapterId: 'basics',
    title: '선택자와 선언',
    subtitle: '꾸밀 대상을 고르고, 속성과 값을 적어요.',
    duration: '4분',
    level: '입문',
    idea: {
      title: 'CSS는 "어디를, 어떻게"로 말해요',
      text: [
        'CSS 규칙은 꾸밀 대상을 고르는 선택자와, 어떤 모습으로 바꿀지 적는 선언 블록으로 이루어져요. `.badge`처럼 점(.)으로 시작하는 선택자는 `class="badge"`인 요소를 모두 찾아요.',
        '선언은 `속성: 값;` 형태로 써요. 여러 선언을 한 블록에 넣을 때는 세미콜론(;)으로 구분하고, 마지막에도 세미콜론을 붙이는 습관을 들이면 좋아요.',
      ],
      snippet: '.badge {\n  color: #ffffff;\n  background-color: #ff6a3d;\n}',
      caption: '선택자 { 속성: 값; }',
      diagram: 'anatomy',
    },
    mission: '`.badge`를 오렌지색 알약 모양 배지로 꾸며 보세요. 중괄호 안에 다섯 가지 선언을 직접 입력하면 돼요.',
    tip: '세미콜론을 빠뜨리면 다음 선언이 앞의 값에 붙어 버릴 수 있어요. 한 줄마다 `;`로 마무리하는 습관을 들여 보세요.',
    html: '<div class="badge">오늘의 추천</div>',
    starterCss: `.badge {
  /* TODO: 글자색을 #ffffff로 */

  /* TODO: 배경색을 #ff6a3d로 */

  /* TODO: 안쪽 여백을 8px 14px로 */

  /* TODO: 모서리를 999px만큼 둥글게 */

  /* TODO: 글자 두께를 700으로 */
}`,
    solutionCss: `.badge {
  color: #ffffff;
  background-color: #ff6a3d;
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: 700;
}`,
    checks: [
      {
        id: 'badge-color',
        label: '`.badge`에 글자색 `#ffffff` 주기',
        test: (ctx) => ctx.matches('.badge', 'color', '#ffffff'),
      },
      {
        id: 'badge-bg',
        label: '배경색 `#ff6a3d` 주기',
        test: (ctx) => ctx.matches('.badge', 'background-color', '#ff6a3d'),
      },
      {
        id: 'badge-padding',
        label: '안쪽 여백 `padding: 8px 14px` 주기',
        test: (ctx) => ctx.matches('.badge', 'padding', '8px 14px'),
      },
      {
        id: 'badge-radius',
        label: '모서리를 충분히 둥글게 만들기',
        test: (ctx) => ctx.matches('.badge', 'border-radius', /^(?:999|9999)px$/),
      },
      {
        id: 'badge-weight',
        label: '글자 두께 `font-weight: 700` 주기',
        test: (ctx) => ctx.matches('.badge', 'font-weight', '700'),
      },
    ],
    hints: [
      '선언은 `.badge { }` 중괄호 안에 `속성: 값;` 형태로 써요. 세미콜론을 빠뜨리면 다음 선언까지 이어질 수 있어요.',
      '`color`는 글자색, `background-color`는 배경색이에요. 여백은 `padding: 8px 14px;`, 둥근 모서리는 `border-radius: 999px;`, 두께는 `font-weight: 700;`으로 쓸 수 있어요.',
    ],
    takeaway: '선택자로 대상을 고르고, 중괄호 안에 속성과 값을 적는다.',
  },

  {
    id: 'color-and-type',
    chapterId: 'basics',
    title: '색과 글자로 분위기 만들기',
    subtitle: 'color, font-size, line-height로 읽기 좋은 글을 꾸며요.',
    duration: '5분',
    level: '입문',
    idea: {
      title: '같은 글도 어떻게 칠하느냐에 따라 달라져요',
      text: [
        '`color`는 글자색, `background-color`는 배경색이에요. 색을 정할 때는 글자와 배경의 대비를 함께 생각해요. 밝은 배경에는 어두운 글자, 어두운 배경에는 밝은 글자가 읽기 편해요.',
        '`font-size`로 크기를 정하고, `line-height`로 줄 사이의 숨을 줘요. 단위 없는 `line-height: 1.6`은 글자 크기에 비례해서 움직여서 여러 크기의 글에 두루 쓰기 좋아요.',
      ],
      snippet: '.eyebrow {\n  color: #d4552f;\n  font-size: 12px;\n  letter-spacing: 2px;\n}',
      caption: '작은 라벨에는 자간(letter-spacing)을 더하면 또렷해져요.',
    },
    mission: '디자인 노트의 작은 라벨, 제목, 본문에 색과 크기, 줄 높이를 지정해 보세요. 각 값은 아래 목표에서 확인할 수 있어요.',
    tip: '`font-weight`는 100부터 900까지의 숫자로도 쓸 수 있어요. 400은 보통, 700은 굵게에 가까워요.',
    html: `<article class="note">
  <p class="eyebrow">DESIGN NOTE</p>
  <h2 class="title">여백은 소음이다</h2>
  <p class="body">좋은 화면은 무엇을 더할지보다, 무엇을 덜어낼지 고민하는 데서 시작해요. 글자 사이의 여유도 마찬가지예요.</p>
</article>`,
    starterCss: `.note {
  box-sizing: border-box;
  width: 100%;
  max-width: 420px;
  padding: 28px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 20px;
  box-shadow: 6px 6px 0 #ffd66b;
}

.eyebrow {
  margin-bottom: 10px;
  font-weight: 700;
  /* TODO: color #d4552f, font-size 12px, letter-spacing 2px */
}

.title {
  margin-bottom: 12px;
  color: #1f1d1a;
  /* TODO: font-size 32px, line-height 1.2 */
}

.body {
  /* TODO: color #625b51, font-size 15px, line-height 1.7 */
}`,
    solutionCss: `.note {
  box-sizing: border-box;
  width: 100%;
  max-width: 420px;
  padding: 28px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 20px;
  box-shadow: 6px 6px 0 #ffd66b;
}

.eyebrow {
  margin-bottom: 10px;
  font-weight: 700;
  color: #d4552f;
  font-size: 12px;
  letter-spacing: 2px;
}

.title {
  margin-bottom: 12px;
  color: #1f1d1a;
  font-size: 32px;
  line-height: 1.2;
}

.body {
  color: #625b51;
  font-size: 15px;
  line-height: 1.7;
}`,
    checks: [
      {
        id: 'eyebrow-color',
        label: '`.eyebrow`에 글자색 `#d4552f` 주기',
        test: (ctx) => ctx.matches('.eyebrow', 'color', '#d4552f'),
      },
      {
        id: 'eyebrow-size',
        label: '`.eyebrow` 크기 `12px`, 자간 `2px` 주기',
        test: (ctx) =>
          ctx.matches('.eyebrow', 'font-size', '12px') &&
          ctx.matches('.eyebrow', 'letter-spacing', '2px'),
      },
      {
        id: 'title-rhythm',
        label: '`.title` 크기 `32px`, 줄 높이 `1.2` 주기',
        test: (ctx) =>
          ctx.matches('.title', 'font-size', '32px') &&
          ctx.matches('.title', 'line-height', '1.2'),
      },
      {
        id: 'body-color',
        label: '`.body`에 글자색 `#625b51` 주기',
        test: (ctx) => ctx.matches('.body', 'color', '#625b51'),
      },
      {
        id: 'body-rhythm',
        label: '`.body` 크기 `15px`, 줄 높이 `1.7` 주기',
        test: (ctx) =>
          ctx.matches('.body', 'font-size', '15px') &&
          ctx.matches('.body', 'line-height', '1.7'),
      },
    ],
    hints: [
      '`color`, `font-size`, `line-height`는 모두 속성 이름이에요. 각각 `color: #625b51;`처럼 값과 함께 써 주세요.',
      '`line-height`에는 단위를 붙이지 않아도 돼요. `.body { color: #625b51; font-size: 15px; line-height: 1.7; }`처럼 한 블록에 모아 쓸 수 있어요.',
    ],
    takeaway: '색과 크기, 줄 높이를 함께 조절하면 글의 분위기와 읽기 흐름이 달라진다.',
  },

  {
    id: 'box-model',
    chapterId: 'basics',
    title: '박스 모델, 여백까지 내 영역',
    subtitle: 'padding · border · margin을 구분해서 카드의 크기를 잡아요.',
    duration: '6분',
    level: '입문',
    idea: {
      title: '모든 요소는 네 겹의 상자예요',
      text: [
        '내용(content)을 감싸는 안쪽 여백이 `padding`, 그 바깥의 선이 `border`, 그리고 요소와 이웃 사이의 바깥 여백이 `margin`이에요.',
        '기본 상태에서 `width`는 내용 영역의 너비예요. `box-sizing: border-box`를 쓰면 `width` 안에 padding과 border까지 포함돼서, 최종 크기를 예측하기 쉬워져요.',
      ],
      snippet: '.profile {\n  width: 260px;\n  padding: 28px;\n  border: 2px solid #1f1d1a;\n  box-sizing: border-box;\n}',
      caption: '안쪽 여백은 padding, 바깥 여백은 margin.',
      diagram: 'box-model',
    },
    mission: '프로필 카드에 크기와 안쪽 여백, 테두리, 둥근 모서리, 배경색을 입혀 보세요.',
    tip: '개발자 도구의 Elements 패널에서 요소를 선택하면, 박스 모델을 색깔 있는 사각형으로 직접 확인할 수 있어요.',
    html: `<div class="profile">
  <div class="avatar">🎨</div>
  <h3>모리</h3>
  <p>CSS를 그리는 사람</p>
</div>`,
    starterCss: `.avatar {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  margin: 0 auto 12px;
  background-color: #ffd66b;
  border-radius: 50%;
  font-size: 30px;
}

.profile h3 {
  margin-bottom: 6px;
  font-size: 20px;
}

.profile p {
  color: #6a6257;
  font-size: 14px;
}

.profile {
  text-align: center;
  /* TODO: box-sizing: border-box; width: 260px; */

  /* TODO: padding: 28px; */

  /* TODO: border: 2px solid #1f1d1a; */

  /* TODO: border-radius: 24px; */

  /* TODO: background-color: #fff7e8; */

  /* TODO: margin: 24px auto; */
}`,
    solutionCss: `.avatar {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  margin: 0 auto 12px;
  background-color: #ffd66b;
  border-radius: 50%;
  font-size: 30px;
}

.profile h3 {
  margin-bottom: 6px;
  font-size: 20px;
}

.profile p {
  color: #6a6257;
  font-size: 14px;
}

.profile {
  text-align: center;
  box-sizing: border-box;
  width: 260px;
  padding: 28px;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  background-color: #fff7e8;
  margin: 24px auto;
}`,
    checks: [
      {
        id: 'profile-size',
        label: '`width: 260px`와 `box-sizing: border-box` 적용',
        test: (ctx) =>
          ctx.matches('.profile', 'width', '260px') &&
          ctx.matches('.profile', 'box-sizing', 'border-box'),
      },
      {
        id: 'profile-padding',
        label: '안쪽 여백 `padding: 28px` 주기',
        test: (ctx) => ctx.matches('.profile', 'padding', '28px'),
      },
      {
        id: 'profile-border',
        label: '테두리 `border: 2px solid #1f1d1a` 주기',
        test: (ctx) => ctx.matches('.profile', 'border', '2px solid #1f1d1a'),
      },
      {
        id: 'profile-radius',
        label: '모서리 `border-radius: 24px` 주기',
        test: (ctx) => ctx.matches('.profile', 'border-radius', '24px'),
      },
      {
        id: 'profile-bg',
        label: '배경색 `#fff7e8` 주기',
        test: (ctx) => ctx.matches('.profile', 'background-color', '#fff7e8'),
      },
      {
        id: 'profile-center',
        label: '좌우 `auto` 여백으로 카드 가운데 정렬하기',
        test: (ctx) =>
          ctx.matches('.profile', 'margin', '24px auto') || isHorizontallyCentered(ctx, '.profile'),
      },
    ],
    hints: [
      '`padding`은 상자 안쪽, `margin`은 상자 바깥쪽 여백이에요. `.profile`의 배경색을 칠해 보면 padding이 어디까지 칠해지는지 눈으로 확인할 수 있어요.',
      '`box-sizing: border-box;`를 먼저 쓰고 `width: 260px;`를 주면, padding 28px과 border 2px을 더해도 카드 전체 너비가 260px로 유지돼요.',
    ],
    takeaway: 'content → padding → border → margin의 순서로 상자의 크기를 생각한다.',
  },

  {
    id: 'display-and-center',
    chapterId: 'layout',
    title: 'block, inline, 그리고 가운데 정렬',
    subtitle: 'display의 성질을 알고 margin: auto로 요소를 중앙에 놓아요.',
    duration: '6분',
    level: '초급',
    idea: {
      title: '요소마다 기본 성질이 달라요',
      text: [
        '`div`, `h2`, `p` 같은 block 요소는 한 줄을 통째로 차지해서 `width`와 세로 여백이 먹혀요. `span` 같은 inline 요소는 글자처럼 흐르고, `width`나 세로 `margin`이 적용되지 않아요.',
        '`display: inline-block`은 글자처럼 나란히 있으면서도 `width`, `padding`, `margin`을 쓸 수 있게 해 줘요. block 요소를 가운데로 보내려면 `width`를 정하고 좌우 `margin`을 `auto`로 줍니다. 글자와 inline 요소는 부모의 `text-align: center`로 가운데로 모여요.',
      ],
      snippet: '.hero {\n  width: 360px;\n  margin: 0 auto;\n  text-align: center;\n}\n.cta { display: inline-block; }',
      caption: 'block은 width + auto margin, inline은 text-align으로 정렬해요.',
    },
    mission: '클래스 소개 카드를 가운데로 옮기고, 안에 있는 버튼에 `display` 성질을 부여해 여백이 제대로 먹히게 해 보세요.',
    tip: '`display`에는 `inline`, `block`, `inline-block`, `flex`, `grid`, `none` 등이 있어요. 레슨을 진행하면서 하나씩 만나게 될 거예요.',
    html: `<section class="hero">
  <span class="pill">WEEKEND CLASS</span>
  <h2>주말엔 CSS</h2>
  <p>두 시간이면 충분해요. 직접 써 보며 익히는 입문 클래스.</p>
  <span class="cta">신청하기</span>
</section>`,
    starterCss: `.hero {
  max-width: 100%;
  padding: 28px 24px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  box-shadow: 6px 6px 0 #ffd66b;
  /* TODO: width: 360px; */
  /* TODO: margin: 0 auto;로 가운데 정렬 */
  /* TODO: text-align: center; */
}

.pill {
  display: inline-block;
  padding: 4px 10px;
  background-color: #1f1d1a;
  color: #ffffff;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.hero h2 {
  margin: 14px 0 8px;
  font-size: 34px;
  letter-spacing: -1px;
}

.hero p {
  margin-bottom: 18px;
  color: #6a6257;
  font-size: 15px;
  line-height: 1.6;
}

.cta {
  margin-top: 4px;
  padding: 12px 22px;
  background-color: #ff6a3d;
  color: #1f1d1a;
  font-weight: 700;
  border-radius: 12px;
  /* TODO: display: inline-block; */
}`,
    solutionCss: `.hero {
  max-width: 100%;
  padding: 28px 24px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  box-shadow: 6px 6px 0 #ffd66b;
  width: 360px;
  margin: 0 auto;
  text-align: center;
}

.pill {
  display: inline-block;
  padding: 4px 10px;
  background-color: #1f1d1a;
  color: #ffffff;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.hero h2 {
  margin: 14px 0 8px;
  font-size: 34px;
  letter-spacing: -1px;
}

.hero p {
  margin-bottom: 18px;
  color: #6a6257;
  font-size: 15px;
  line-height: 1.6;
}

.cta {
  margin-top: 4px;
  padding: 12px 22px;
  background-color: #ff6a3d;
  color: #1f1d1a;
  font-weight: 700;
  border-radius: 12px;
  display: inline-block;
}`,
    checks: [
      {
        id: 'hero-width',
        label: '`.hero`에 `width: 360px` 주기',
        test: (ctx) => ctx.matches('.hero', 'width', '360px'),
      },
      {
        id: 'hero-center',
        label: '좌우 `auto` 여백으로 가운데 정렬하기',
        test: (ctx) => isHorizontallyCentered(ctx, '.hero'),
      },
      {
        id: 'hero-text-align',
        label: '글자와 inline 요소를 `text-align: center`로 모으기',
        test: (ctx) => ctx.matches('.hero', 'text-align', 'center'),
      },
      {
        id: 'cta-inline-block',
        label: '`.cta`에 `display: inline-block` 적용하기',
        test: (ctx) => ctx.matches('.cta', 'display', 'inline-block'),
      },
    ],
    hints: [
      '`.hero`에 `width: 360px; margin: 0 auto;`를 주면 block 요소가 가로 공간에서 가운데로 와요. 그다음 `text-align: center;`로 안의 글자와 inline 요소를 모아 주세요.',
      '`.cta`는 지금 `span`, 즉 inline 요소예요. `display: inline-block;`을 주면 `margin-top`과 위아래 padding이 제대로 반영돼요.',
    ],
    takeaway: 'block은 width와 auto margin으로, inline은 text-align으로 정렬한다. inline-block은 두 성질을 섞어 쓴다.',
  },

  {
    id: 'flexbox-alignment',
    chapterId: 'layout',
    title: 'Flexbox로 한 줄에 나란히',
    subtitle: 'display: flex, justify-content, align-items로 배치를 조종해요.',
    duration: '7분',
    level: '초급',
    idea: {
      title: '부모에게 "너는 Flex 컨테이너야"라고 말해요',
      text: [
        '`display: flex`를 준 요소는 Flex 컨테이너가 되고, 바로 안의 자식들이 가로 방향(기본 주축)으로 나란히 놓여요. 이때 자식들을 Flex 아이템이라고 불러요.',
        '`justify-content`는 주축 방향, `align-items`는 반대 방향(교차축) 정렬을 담당해요. `gap`은 아이템 사이의 간격을 만들어서, 마지막 아이템 뒤에 불필요한 여백을 남기지 않아요.',
      ],
      snippet: '.nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}',
      caption: '주축은 justify-content, 교차축은 align-items.',
      diagram: 'flex',
    },
    mission: '내비게이션 바의 브랜드와 메뉴를 양끝에 놓고, 메뉴 항목들도 한 줄로 정렬해 보세요.',
    tip: '`justify-content`의 `space-between`은 첫 아이템과 마지막 아이템을 양끝에 붙이고, 남는 공간을 사이에 똑같이 나눠요.',
    html: `<nav class="nav">
  <div class="brand"><span class="brand-dot"></span>Soda</div>
  <div class="menu"><span>Home</span><span>Work</span><span>About</span></div>
</nav>`,
    starterCss: `.nav {
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  padding: 18px 22px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 16px;
  /* TODO: display: flex; */
  /* TODO: justify-content: space-between; */
  /* TODO: align-items: center; */
  /* TODO: gap: 16px; */
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 18px;
}

.brand-dot {
  flex: 0 0 14px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: #ff6a3d;
}

.menu {
  /* TODO: display: flex; */
  /* TODO: gap: 18px; */
  font-size: 14px;
  font-weight: 600;
}`,
    solutionCss: `.nav {
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  padding: 18px 22px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 18px;
}

.brand-dot {
  flex: 0 0 14px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: #ff6a3d;
}

.menu {
  display: flex;
  gap: 18px;
  font-size: 14px;
  font-weight: 600;
}`,
    checks: [
      {
        id: 'nav-flex',
        label: '`.nav`에 `display: flex` 적용하기',
        test: (ctx) => ctx.matches('.nav', 'display', 'flex'),
      },
      {
        id: 'nav-between',
        label: '브랜드와 메뉴를 양끝으로: `justify-content: space-between`',
        test: (ctx) => ctx.matches('.nav', 'justify-content', 'space-between'),
      },
      {
        id: 'nav-center',
        label: '세로 가운데 정렬: `align-items: center`',
        test: (ctx) => ctx.matches('.nav', 'align-items', 'center'),
      },
      {
        id: 'nav-gap',
        label: '브랜드와 메뉴 사이에 `gap: 16px` 주기',
        test: (ctx) => ctx.matches('.nav', 'gap', '16px'),
      },
      {
        id: 'menu-flex',
        label: '`.menu`도 `display: flex`로 한 줄에 놓기',
        test: (ctx) => ctx.matches('.menu', 'display', 'flex'),
      },
      {
        id: 'menu-gap',
        label: '메뉴 항목 사이에 `gap: 18px` 주기',
        test: (ctx) => ctx.matches('.menu', 'gap', '18px'),
      },
    ],
    hints: [
      '`display: flex;`는 정렬할 자식들이 아니라, 그 자식들을 감싸는 부모 `.nav`에 적어요.',
      '`.nav`에는 `display: flex; justify-content: space-between; align-items: center; gap: 16px;`를, `.menu`에는 `display: flex; gap: 18px;`를 써 보세요.',
    ],
    takeaway: 'Flex 컨테이너에 display: flex를 주고, 주축은 justify-content, 교차축은 align-items로 정렬한다.',
  },

  {
    id: 'flex-grow-wrap',
    chapterId: 'layout',
    title: '남는 공간은 flex: 1에게',
    subtitle: 'flex: 1로 공간을 나누고, flex-wrap으로 줄을 바꿔요.',
    duration: '6분',
    level: '초급',
    idea: {
      title: '공간을 채우고, 넘치면 다음 줄로',
      text: [
        'Flex 아이템에 `flex: 1`을 주면 남는 공간을 차지하려고 늘어나요. 제목에 `flex: 1`을 주면 옆의 상태 배지가 자연스럽게 오른쪽 끝으로 밀려요.',
        '아이템이 한 줄에 다 들어가지 않을 때 기본값은 "찌그러뜨리기"예요. `flex-wrap: wrap`을 주면 아이템의 크기를 유지한 채 다음 줄로 넘어가요. 태그 목록처럼 개수가 유동적일 때 유용해요.',
      ],
      snippet: '.top {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.title { flex: 1; }',
      caption: 'flex: 1은 "남는 공간을 내가 다 쓸게"라는 뜻이에요.',
    },
    mission: '할 일 카드의 제목이 남는 공간을 차지하게 하고, 태그들이 카드 너비에 맞춰 다음 줄로 넘어가도록 만들어 보세요.',
    tip: '`flex: 1`은 `flex-grow: 1`, `flex-shrink: 1`, `flex-basis: 0%`를 한 번에 쓴 것과 같아요. 짧게 쓰는 습관을 들여 보세요.',
    html: `<article class="task">
  <div class="top">
    <span class="dot"></span>
    <h3 class="title">Flexbox 정리하기</h3>
    <span class="status">진행 중</span>
  </div>
  <div class="tags">
    <span>#display</span>
    <span>#flex</span>
    <span>#gap</span>
    <span>#wrap</span>
    <span>#justify</span>
    <span>#align</span>
    <span>#grow</span>
  </div>
</article>`,
    starterCss: `.task {
  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  padding: 22px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 20px;
  box-shadow: 6px 6px 0 #ffd66b;
}

.top {
  /* TODO: display: flex; */
  /* TODO: align-items: center; */
  /* TODO: gap: 10px; */
  margin-bottom: 16px;
}

.dot {
  flex: 0 0 12px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #ff6a3d;
}

.title {
  margin: 0;
  font-size: 18px;
  /* TODO: flex: 1; */
}

.status {
  flex-shrink: 0;
  padding: 4px 10px;
  background-color: #fff0d0;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #8a5a15;
}

.tags {
  /* TODO: display: flex; */
  /* TODO: flex-wrap: wrap; */
  gap: 8px;
}

.tags span {
  padding: 5px 10px;
  background-color: #f1ede4;
  border-radius: 8px;
  font-size: 12px;
  color: #5b554c;
  white-space: nowrap;
}`,
    solutionCss: `.task {
  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  padding: 22px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 20px;
  box-shadow: 6px 6px 0 #ffd66b;
}

.top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.dot {
  flex: 0 0 12px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #ff6a3d;
}

.title {
  margin: 0;
  font-size: 18px;
  flex: 1;
}

.status {
  flex-shrink: 0;
  padding: 4px 10px;
  background-color: #fff0d0;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #8a5a15;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tags span {
  padding: 5px 10px;
  background-color: #f1ede4;
  border-radius: 8px;
  font-size: 12px;
  color: #5b554c;
  white-space: nowrap;
}`,
    checks: [
      {
        id: 'top-flex',
        label: '`.top`에 `display: flex` 적용하기',
        test: (ctx) => ctx.matches('.top', 'display', 'flex'),
      },
      {
        id: 'top-align',
        label: '`.top`에 `align-items: center` 적용하기',
        test: (ctx) => ctx.matches('.top', 'align-items', 'center'),
      },
      {
        id: 'top-gap',
        label: '`.top`에 `gap: 10px` 주기',
        test: (ctx) => ctx.matches('.top', 'gap', '10px'),
      },
      {
        id: 'title-grow',
        label: '`.title`이 남는 공간을 차지하도록 `flex: 1` 주기',
        test: (ctx) =>
          ctx.matches('.title', 'flex', /^1(?:\s|$)/) ||
          ctx.matches('.title', 'flex-grow', '1'),
      },
      {
        id: 'tags-flex',
        label: '`.tags`에 `display: flex` 적용하기',
        test: (ctx) => ctx.matches('.tags', 'display', 'flex'),
      },
      {
        id: 'tags-wrap',
        label: '태그가 넘치면 다음 줄로 가도록 `flex-wrap: wrap` 주기',
        test: (ctx) => ctx.matches('.tags', 'flex-wrap', 'wrap'),
      },
    ],
    hints: [
      '`.top`에 `display: flex; align-items: center; gap: 10px;`를 주고, `.title`에 `flex: 1;`을 더해 보세요. 제목이 남는 너비를 모두 차지하면서 상태 배지가 오른쪽 끝으로 밀려요.',
      '`.tags`에는 `display: flex; flex-wrap: wrap; gap: 8px;`을 주면 돼요. `flex-wrap`의 기본값은 `nowrap`이라는 점을 기억해요.',
    ],
    takeaway: 'flex: 1로 남는 공간을 채우고, flex-wrap: wrap으로 넘치는 아이템을 다음 줄로 보낸다.',
  },

  {
    id: 'css-grid',
    chapterId: 'layout',
    title: 'CSS Grid로 바둑판 만들기',
    subtitle: 'grid-template-columns와 gap으로 일정한 격자를 만들어요.',
    duration: '7분',
    level: '중급',
    idea: {
      title: '행과 열을 한 번에 그려요',
      text: [
        'Flexbox가 한 방향으로 줄 세우는 도구라면, Grid는 행과 열을 함께 다루는 2차원 배치 도구예요. 컨테이너에 `display: grid`를 주고 `grid-template-columns`로 열의 너비를 정해요.',
        '`repeat(3, 1fr)`은 "같은 너비의 열을 3개"라는 뜻이에요. `1fr`은 사용 가능한 공간을 똑같이 나눈 한 조각이고, `gap`은 행과 열 사이 모두에 간격을 줘요.',
      ],
      snippet: '.gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}',
      caption: 'repeat(3, 1fr) = 1fr 1fr 1fr',
      diagram: 'grid',
    },
    mission: '지금은 2열로 놓인 갤러리를 3개의 같은 너비 열로 바꾸고, 타일 사이에 12px의 간격을 넣어 보세요.',
    tip: '`gap`은 Grid와 Flexbox 모두에서 쓸 수 있어요. 예전에는 `grid-gap`을 썼지만, 지금은 `gap`으로 통일됐어요.',
    html: `<section class="gallery">
  <div class="tile t1">01</div>
  <div class="tile t2">02</div>
  <div class="tile t3">03</div>
  <div class="tile t4">04</div>
  <div class="tile t5">05</div>
  <div class="tile t6">06</div>
</section>`,
    starterCss: `.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  /* TODO: 위 값을 repeat(3, 1fr)로 바꿔 3열로 만들기 */
  /* TODO: gap: 12px; */
  width: 100%;
  max-width: 420px;
}

.tile {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 10;
  border-radius: 18px;
  font-size: 26px;
  font-weight: 800;
  color: #1f1d1a;
}

.t1 { background-color: #ffd66b; }
.t2 { background-color: #ffb199; }
.t3 { background-color: #b9d8c5; }
.t4 { background-color: #a9bfe8; }
.t5 { background-color: #ffd66b; }
.t6 { background-color: #ffb199; }`,
    solutionCss: `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  width: 100%;
  max-width: 420px;
}

.tile {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 10;
  border-radius: 18px;
  font-size: 26px;
  font-weight: 800;
  color: #1f1d1a;
}

.t1 { background-color: #ffd66b; }
.t2 { background-color: #ffb199; }
.t3 { background-color: #b9d8c5; }
.t4 { background-color: #a9bfe8; }
.t5 { background-color: #ffd66b; }
.t6 { background-color: #ffb199; }`,
    checks: [
      {
        id: 'grid-display',
        label: '`.gallery`에 `display: grid` 적용하기',
        test: (ctx) => ctx.matches('.gallery', 'display', 'grid'),
      },
      {
        id: 'grid-columns',
        label: '`grid-template-columns`로 3개의 같은 너비 열 만들기',
        test: (ctx) =>
          ctx.matches(
            '.gallery',
            'grid-template-columns',
            /^(?:repeat\(3,(?:1fr|minmax\(0,1fr\))\)|1fr 1fr 1fr)$/,
          ),
      },
      {
        id: 'grid-gap',
        label: '타일 사이에 `gap: 12px` 주기',
        test: (ctx) => ctx.matches('.gallery', 'gap', '12px'),
      },
    ],
    hints: [
      '`.gallery`의 `grid-template-columns: 1fr 1fr;`를 `repeat(3, 1fr)`으로 바꿔 보세요. 열이 세 개가 되면 타일들이 2줄로 재배치돼요.',
      '`gap: 12px;`은 `.gallery` 블록 안에 넣어요. `grid-template-columns`는 Grid 컨테이너인 `.gallery`에만 적용된다는 점도 기억해요.',
    ],
    takeaway: 'Grid 컨테이너에 열의 형태를 정의하고, gap으로 행과 열 사이의 간격을 만든다.',
  },

  {
    id: 'position-absolute',
    chapterId: 'detail',
    title: 'position으로 한 겹 위에 올리기',
    subtitle: 'relative 부모와 absolute 자식으로 원하는 자리에 배지를 얹어요.',
    duration: '6분',
    level: '중급',
    idea: {
      title: '기준점이 있어야 자유롭게 떠 있어요',
      text: [
        '`position: relative`는 요소를 원래 흐름에 그대로 두면서, 자신을 기준점으로 만들어요. `position: absolute`를 준 자식은 흐름에서 빠져서 가장 가까운 "position이 지정된" 조상을 기준으로 `top`, `right`, `bottom`, `left`만큼 떨어져요.',
        '그래서 부모에 `position: relative`가 없으면 자식은 더 위쪽, 결국 브라우저 창을 기준으로 붙어 버려요. "부모 relative, 자식 absolute"를 한 쌍으로 기억해 두면 좋아요.',
      ],
      snippet: '.poster { position: relative; }\n.label {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n}',
      caption: 'relative는 기준점, absolute는 그 기준점 위로 띄우기.',
      diagram: 'position',
    },
    mission: '포스터 카드의 오른쪽 위 모서리에 BEST 배지를 띄워 보세요.',
    tip: '`absolute` 요소는 문서의 흐름에서 빠지기 때문에, 다른 내용이 그 자리를 채울 수 있어요. 레이아웃을 밀지 않고 겹쳐 놓을 때 아주 유용해요.',
    html: `<article class="poster">
  <div class="art"><span>SLOW<br>SUNDAY</span></div>
  <span class="label">BEST</span>
  <div class="caption">
    <h3>느린 일요일의 기록</h3>
    <p>읽고, 쓰고, 다시 그려 보는 주말.</p>
  </div>
</article>`,
    starterCss: `.poster {
  /* TODO: position: relative; */
  box-sizing: border-box;
  width: 300px;
  max-width: 100%;
  background-color: #fffdf8;
  border: 2px solid #1f1d1a;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 6px 6px 0 #1f1d1a;
}

.art {
  height: 150px;
  display: grid;
  place-items: center;
  background-color: #ff6a3d;
  color: #1f1d1a;
  font-size: 42px;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -2px;
  text-align: center;
}

.label {
  /* TODO: position: absolute; */
  /* TODO: top: 14px; */
  /* TODO: right: 14px; */
  padding: 5px 10px;
  background-color: #ffd66b;
  color: #1f1d1a;
  border: 2px solid #1f1d1a;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
}

.caption {
  padding: 18px 20px 22px;
}

.caption h3 {
  margin: 0 0 6px;
  font-size: 18px;
}

.caption p {
  margin: 0;
  color: #6a6257;
  font-size: 13px;
  line-height: 1.6;
}`,
    solutionCss: `.poster {
  position: relative;
  box-sizing: border-box;
  width: 300px;
  max-width: 100%;
  background-color: #fffdf8;
  border: 2px solid #1f1d1a;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 6px 6px 0 #1f1d1a;
}

.art {
  height: 150px;
  display: grid;
  place-items: center;
  background-color: #ff6a3d;
  color: #1f1d1a;
  font-size: 42px;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -2px;
  text-align: center;
}

.label {
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 5px 10px;
  background-color: #ffd66b;
  color: #1f1d1a;
  border: 2px solid #1f1d1a;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
}

.caption {
  padding: 18px 20px 22px;
}

.caption h3 {
  margin: 0 0 6px;
  font-size: 18px;
}

.caption p {
  margin: 0;
  color: #6a6257;
  font-size: 13px;
  line-height: 1.6;
}`,
    checks: [
      {
        id: 'poster-relative',
        label: '`.poster`에 `position: relative`로 기준점 만들기',
        test: (ctx) => ctx.matches('.poster', 'position', 'relative'),
      },
      {
        id: 'label-absolute',
        label: '`.label`에 `position: absolute` 적용하기',
        test: (ctx) => ctx.matches('.label', 'position', 'absolute'),
      },
      {
        id: 'label-top',
        label: '배지를 위에서 `14px` 띄우기',
        test: (ctx) => ctx.matches('.label', 'top', '14px'),
      },
      {
        id: 'label-right',
        label: '배지를 오른쪽에서 `14px` 띄우기',
        test: (ctx) => ctx.matches('.label', 'right', '14px'),
      },
    ],
    hints: [
      '`.poster`에 `position: relative;`를 줘야 `.label`이 브라우저 창이 아니라 포스터를 기준으로 위치를 잡아요.',
      '`.label`에 `position: absolute; top: 14px; right: 14px;`를 쓰면, 포스터의 오른쪽 위에서 14px씩 떨어진 자리에 떠요.',
    ],
    takeaway: '절대 위치 요소는 가장 가까운 "position이 지정된" 조상을 기준점으로 삼는다.',
  },

  {
    id: 'pseudo-element',
    chapterId: 'detail',
    title: '가상 요소로 디테일 얹기',
    subtitle: '::before로 내용 앞에 장식을 만들고 content로 채워요.',
    duration: '5분',
    level: '중급',
    idea: {
      title: 'HTML에 없던 요소를 CSS로 만들어요',
      text: [
        '`::before`와 `::after`는 실제 HTML 태그 없이 요소의 앞이나 뒤에 가상의 상자를 만들어요. 이 상자는 `content` 속성으로 내용을 넣어야 화면에 나타나요.',
        '가상 요소도 일반 요소처럼 `position`, `font-size`, `color` 등을 쓸 수 있어요. 다만 CSS로 만든 장식은 스크린 리더가 읽지 못할 수 있으니, 꼭 필요한 정보는 HTML에 직접 넣는 것이 좋아요.',
      ],
      snippet: '.quote::before {\n  content: "“";\n  position: absolute;\n  top: 8px;\n  left: 18px;\n  color: #ff6a3d;\n}',
      caption: 'content가 없으면 ::before는 아무것도 그리지 않아요.',
    },
    mission: '인용문 카드의 왼쪽 위에 큰따옴표 장식을 `::before` 가상 요소로 얹어 보세요.',
    tip: '`::before`는 콜론 두 개를 쓰는 것이 표준이에요. 예전 코드에서는 `:before`처럼 콜론 하나를 쓰기도 했지만, 가상 클래스(`:hover`)와 구분하기 위해 두 개를 씁니다.',
    html: `<blockquote class="quote">
  <p>덜어내는 일이 더 나은 디자인을 만든다.</p>
  <cite>— 디터 람스</cite>
</blockquote>`,
    starterCss: `.quote {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 380px;
  padding: 72px 32px 28px;
  background-color: #1f1d1a;
  color: #fff8eb;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 6px 6px 0 #ffd66b;
}

.quote p {
  margin: 0 0 18px;
  font-size: 19px;
  line-height: 1.6;
  font-weight: 600;
}

.quote cite {
  display: block;
  color: #c7bfb2;
  font-size: 13px;
  font-style: normal;
  letter-spacing: 0.02em;
}

.quote::before {
  /* TODO: content: "“"; */
  /* TODO: position: absolute; */
  /* TODO: top: 8px; */
  /* TODO: left: 18px; */
  /* TODO: color: #ff6a3d; */
  font-family: Georgia, "Times New Roman", serif;
  font-size: 88px;
  font-weight: 700;
  line-height: 1;
}`,
    solutionCss: `.quote {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 380px;
  padding: 72px 32px 28px;
  background-color: #1f1d1a;
  color: #fff8eb;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 6px 6px 0 #ffd66b;
}

.quote p {
  margin: 0 0 18px;
  font-size: 19px;
  line-height: 1.6;
  font-weight: 600;
}

.quote cite {
  display: block;
  color: #c7bfb2;
  font-size: 13px;
  font-style: normal;
  letter-spacing: 0.02em;
}

.quote::before {
  content: "“";
  position: absolute;
  top: 8px;
  left: 18px;
  color: #ff6a3d;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 88px;
  font-weight: 700;
  line-height: 1;
}`,
    checks: [
      {
        id: 'pseudo-content',
        label: '`.quote::before`에 `content`로 장식 문자 넣기',
        test: (ctx) => {
          const value = ctx.value('.quote::before', 'content');
          return Boolean(value) && !['none', 'normal', '""', "''"].includes(value);
        },
      },
      {
        id: 'pseudo-absolute',
        label: '가상 요소에 `position: absolute` 적용하기',
        test: (ctx) => ctx.matches('.quote::before', 'position', 'absolute'),
      },
      {
        id: 'pseudo-position',
        label: '`top: 8px`, `left: 18px`로 위치 잡기',
        test: (ctx) =>
          ctx.matches('.quote::before', 'top', '8px') &&
          ctx.matches('.quote::before', 'left', '18px'),
      },
      {
        id: 'pseudo-color',
        label: '따옴표 장식에 `color: #ff6a3d` 주기',
        test: (ctx) => ctx.matches('.quote::before', 'color', '#ff6a3d'),
      },
    ],
    hints: [
      '`.quote::before { }` 블록 안에 `content: "“";`를 먼저 넣어 보세요. `content`가 있어야 가상 요소가 화면에 나타나요.',
      '`.quote`에는 이미 `position: relative`가 있어요. 가상 요소에 `position: absolute; top: 8px; left: 18px; color: #ff6a3d;`를 주면 인용문 위에 장식처럼 떠요.',
    ],
    takeaway: '::before/::after로 장식 요소를 만들고, content와 위치 속성으로 원하는 자리에 놓는다.',
  },

  {
    id: 'transition-transform',
    chapterId: 'detail',
    title: 'transition과 transform으로 움직임 만들기',
    subtitle: '호버했을 때 부드럽게 반응하는 버튼을 만들어요.',
    duration: '6분',
    level: '중급',
    idea: {
      title: '변화가 일어날 때, 스르륵 이어 주기',
      text: [
        '`:hover`는 마우스가 요소 위에 올라왔을 때의 상태를 정의해요. `transform`으로 요소를 움직이거나(`translate`), 키우거나(`scale`), 돌릴 수(`rotate`) 있어요. `transform`은 레이아웃을 밀지 않고 시각적으로만 변형해요.',
        '`transition`은 속성이 바뀔 때 그 변화를 얼마나 오래, 어떤 리듬으로 보여 줄지 정해요. 기준 상태인 `.btn`에 `transition`을 쓰고, 변한 상태인 `.btn:hover`에 최종 값을 적어요.',
      ],
      snippet: '.btn {\n  transition: transform 0.25s ease, background-color 0.25s ease;\n}\n.btn:hover {\n  transform: translateY(-4px);\n  background-color: #ff6a3d;\n}',
      caption: 'transition은 "변하기 전" 상태에, 최종 모습은 :hover에 써요.',
    },
    mission: '버튼에 0.25초의 부드러운 전환을 넣고, 마우스를 올리면 살짝 떠오르며 오렌지색으로 바뀌게 해 보세요.',
    tip: '실제 서비스에서는 `@media (prefers-reduced-motion: reduce)`로 움직임을 줄이는 배려도 잊지 마세요.',
    html: `<div class="card">
  <span class="hint">버튼 위에 마우스를 올려 보세요</span>
  <button class="btn" type="button">둘러보기 <span class="arrow">→</span></button>
</div>`,
    starterCss: `.card {
  display: grid;
  justify-items: center;
  gap: 22px;
  padding: 36px;
  text-align: center;
}

.hint {
  color: #6a6257;
  font-size: 13px;
}

.btn {
  padding: 14px 24px;
  background-color: #1f1d1a;
  color: #fff8eb;
  border: 2px solid #1f1d1a;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  /* TODO: transition: transform 0.25s ease, background-color 0.25s ease; */
}

.btn:hover {
  /* TODO: transform: translateY(-4px); */
  /* TODO: background-color: #ff6a3d; */
  /* TODO: color: #1f1d1a; */
}

.arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}

.btn:hover .arrow {
  transform: translateX(4px);
}`,
    solutionCss: `.card {
  display: grid;
  justify-items: center;
  gap: 22px;
  padding: 36px;
  text-align: center;
}

.hint {
  color: #6a6257;
  font-size: 13px;
}

.btn {
  padding: 14px 24px;
  background-color: #1f1d1a;
  color: #fff8eb;
  border: 2px solid #1f1d1a;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.btn:hover {
  transform: translateY(-4px);
  background-color: #ff6a3d;
  color: #1f1d1a;
}

.arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}

.btn:hover .arrow {
  transform: translateX(4px);
}`,
    checks: [
      {
        id: 'btn-transition',
        label: '`transition`으로 transform과 background-color를 0.25s 동안 이어 주기',
        test: (ctx) =>
          hasTransitionFor(ctx, '.btn', ['transform', 'background-color'], /(?:^|\s)(?:0\.25s|250ms)(?:\s|$)/, {
            requireAll: true,
          }),
      },
      {
        id: 'btn-hover-rule',
        label: '`.btn:hover` 상태 규칙 만들기',
        test: (ctx) => ctx.hasRule('.btn:hover'),
      },
      {
        id: 'btn-hover-transform',
        label: '호버 시 `transform: translateY(-4px)`로 떠오르게 하기',
        test: (ctx) => ctx.matches('.btn:hover', 'transform', 'translatey(-4px)'),
      },
      {
        id: 'btn-hover-bg',
        label: '호버 시 배경색을 `#ff6a3d`로 바꾸기',
        test: (ctx) => ctx.matches('.btn:hover', 'background-color', '#ff6a3d'),
      },
      {
        id: 'btn-hover-color',
        label: '호버 시 글자색을 `#1f1d1a`로 바꾸기',
        test: (ctx) => ctx.matches('.btn:hover', 'color', '#1f1d1a'),
      },
    ],
    hints: [
      '`transition`은 변하기 전 상태인 `.btn`에 써요. `.btn:hover`에 쓰면 마우스를 올리는 순간에는 이미 변한 뒤라 전환이 안 보일 수 있어요.',
      '`.btn`에 `transition: transform 0.25s ease, background-color 0.25s ease;`를 쓰고, `.btn:hover`에 `transform: translateY(-4px); background-color: #ff6a3d; color: #1f1d1a;`를 적어 보세요.',
    ],
    takeaway: 'transition은 기준 상태에, 변한 모습은 :hover에. transform으로 레이아웃을 밀지 않고 움직인다.',
  },

  {
    id: 'media-query',
    chapterId: 'finish',
    title: 'media query로 반응형 만들기',
    subtitle: '좁은 화면에서는 방향을 바꿔, 어느 크기에서도 편하게.',
    duration: '7분',
    level: '중급',
    idea: {
      title: '화면의 너비에 따라 다른 규칙을 적용해요',
      text: [
        '`@media (max-width: 380px)`는 "뷰포트 너비가 380px 이하일 때"라는 조건을 만들어요. 그 안에 쓴 규칙은 조건을 만족할 때만 적용돼요.',
        '기본 상태에서는 `.feature`가 가로로 나란히 있어요. 좁은 화면에서 `flex-direction: column`을 주면 주축이 세로로 바뀌어 내용이 위아래로 쌓여요. `align-items: stretch`는 아이템이 가로 너비를 꽉 채우게 해요. 미리보기에서 ‘모바일’을 눌러 360px 화면을 확인해 보세요.',
      ],
      snippet: '@media (max-width: 380px) {\n  .feature {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}',
      caption: '기본은 데스크톱, 조건이 맞을 때만 덮어쓰기.',
    },
    mission: '미리보기에서 모바일을 눌렀을 때 카드가 세로로 쌓이도록, 380px 이하용 media query를 완성해 보세요.',
    tip: '브레이크포인트는 특정 기기 크기가 아니라, "내 콘텐츠가 어색해지는 지점"을 기준으로 잡는 것이 좋아요.',
    previewHint: '미리보기 도구막대에서 ‘모바일’을 눌러 360px 화면을 확인해 보세요.',
    html: `<section class="feature">
  <div class="copy">
    <span class="eyebrow">RESPONSIVE</span>
    <h2>작은 화면에도<br>자연스럽게</h2>
    <p>화면이 좁아지면 콘텐츠가 세로로 쌓이도록 만들어 보세요.</p>
  </div>
  <div class="visual"><span>360°</span></div>
</section>`,
    starterCss: `.feature {
  display: flex;
  align-items: center;
  gap: 24px;
  box-sizing: border-box;
  width: 100%;
  max-width: 640px;
  padding: 28px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  box-shadow: 6px 6px 0 #ffd66b;
}

.copy {
  flex: 1;
}

.eyebrow {
  color: #d4552f;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.copy h2 {
  margin: 10px 0;
  font-size: 28px;
  line-height: 1.25;
}

.copy p {
  color: #6a6257;
  font-size: 14px;
  line-height: 1.65;
}

.visual {
  flex: 0 0 130px;
  height: 150px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background-color: #ff6a3d;
  color: #1f1d1a;
  font-size: 26px;
  font-weight: 900;
}

/* TODO: 380px 이하에서 .feature를 세로로 쌓아 보세요 */
@media (max-width: 380px) {
  /* .feature { ... } 규칙을 여기에 작성하세요 */
}`,
    solutionCss: `.feature {
  display: flex;
  align-items: center;
  gap: 24px;
  box-sizing: border-box;
  width: 100%;
  max-width: 640px;
  padding: 28px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  box-shadow: 6px 6px 0 #ffd66b;
}

.copy {
  flex: 1;
}

.eyebrow {
  color: #d4552f;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.copy h2 {
  margin: 10px 0;
  font-size: 28px;
  line-height: 1.25;
}

.copy p {
  color: #6a6257;
  font-size: 14px;
  line-height: 1.65;
}

.visual {
  flex: 0 0 130px;
  height: 150px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background-color: #ff6a3d;
  color: #1f1d1a;
  font-size: 26px;
  font-weight: 900;
}

@media (max-width: 380px) {
  .feature {
    flex-direction: column;
    align-items: stretch;
  }
}`,
    checks: [
      {
        id: 'media-query-exists',
        label: '`@media (max-width: 380px)` 규칙 만들기',
        test: (ctx) =>
          ctx.hasRule('.feature', { media: 'max-width:380px' }) ||
          ctx.matches('.feature', 'flex-direction', 'column', { media: 'max-width:380px' }),
      },
      {
        id: 'media-column',
        label: '380px 이하에서 `.feature`를 세로로: `flex-direction: column`',
        test: (ctx) => ctx.matches('.feature', 'flex-direction', 'column', { media: 'max-width:380px' }),
      },
      {
        id: 'media-stretch',
        label: '세로로 쌓였을 때 너비를 꽉 채우도록 `align-items: stretch`',
        test: (ctx) => ctx.matches('.feature', 'align-items', 'stretch', { media: 'max-width:380px' }),
      },
    ],
    hints: [
      '`@media (max-width: 380px) { }` 중괄호 안에 `.feature { ... }` 규칙을 하나 더 만들어요.',
      '`.feature`의 기본 `display: flex` 방향은 `row`예요. 미디어 쿼리 안에서 `flex-direction: column; align-items: stretch;`를 주면 좁은 화면에서 세로로 쌓이고, `.visual`도 가로로 꽉 차요.',
    ],
    takeaway: 'media query로 조건을 만들고, 좁은 화면에서 flex-direction을 바꿔 반응형 레이아웃을 만든다.',
  },

  {
    id: 'profile-card',
    chapterId: 'finish',
    title: '최종 챌린지 · 프로필 카드 완성하기',
    subtitle: '배운 조각을 모아, 움직임이 살아 있는 프로필 카드를 완성해요.',
    duration: '12분',
    level: '도전',
    idea: {
      title: '지금까지 배운 것을 한 장에 담아요',
      text: [
        '박스 모델로 여백을 잡고, Grid로 통계를 나누고, position과 transform으로 아바타를 겹쳐요. 마지막으로 box-shadow와 transition으로 카드에 표정을 더해요.',
        '정답은 하나가 아니에요. 목표 체크리스트를 통과하고 미리보기가 자연스럽다면, 그것이 좋은 답이에요. 완성한 뒤에는 색이나 간격을 바꿔 보면서 변화를 관찰해 보세요.',
      ],
      snippet: '.card:hover {\n  transform: translateY(-6px);\n}\n.stats {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}',
      caption: '오늘 배운 조각을 모두 꺼내 쓰는 시간이에요.',
    },
    mission: '프로필 카드의 빈 부분을 채워 완성하세요. 그림자, 호버 움직임, 아바타 가운데 정렬, 3열 통계 격자가 핵심이에요.',
    tip: '완성한 뒤에는 `box-shadow`의 오프셋이나 `border-radius` 숫자를 바꿔 보세요. 숫자를 바꾸면 결과가 어떻게 달라지는지 관찰하는 것이 다음 실력으로 이어져요.',
    html: `<article class="card">
  <div class="cover"></div>
  <div class="avatar">🎨</div>
  <h2>모리</h2>
  <p class="role">CSS 연습생</p>
  <div class="stats">
    <div><strong>12</strong><span>레슨</span></div>
    <div><strong>4</strong><span>챕터</span></div>
    <div><strong>1</strong><span>목표</span></div>
  </div>
  <button class="follow" type="button">팔로우</button>
</article>`,
    starterCss: `.card {
  position: relative;
  box-sizing: border-box;
  width: 300px;
  max-width: 100%;
  padding: 108px 24px 24px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  text-align: center;
  overflow: hidden;
  /* TODO: box-shadow: 8px 8px 0 #ff6a3d; */
  /* TODO: transform에 0.25s ease transition 주기 */
}

.card:hover {
  /* TODO: transform: translateY(-6px); */
}

.cover {
  position: absolute;
  inset: 0 0 auto;
  height: 72px;
  border-radius: 22px 22px 0 0;
  background: repeating-linear-gradient(45deg, #ffd66b 0 14px, #ffe7a8 14px 28px);
}

.avatar {
  position: absolute;
  top: 32px;
  left: 50%;
  /* TODO: transform: translateX(-50%); */
  box-sizing: border-box;
  width: 76px;
  height: 76px;
  display: grid;
  place-items: center;
  background-color: #ff6a3d;
  border: 4px solid #ffffff;
  border-radius: 50%;
  font-size: 34px;
  line-height: 1;
  z-index: 1;
}

.card h2 {
  margin: 0;
  font-size: 23px;
  letter-spacing: -0.02em;
}

.role {
  margin: 4px 0 0;
  color: #766e62;
  font-size: 13px;
}

.stats {
  /* TODO: display: grid; */
  /* TODO: grid-template-columns: repeat(3, 1fr); */
  /* TODO: gap: 8px; */
  margin: 18px 0;
  padding: 12px 6px;
  background-color: #fff7e8;
  border-radius: 16px;
}

.stats div {
  display: grid;
  gap: 2px;
}

.stats strong {
  color: #1f1d1a;
  font-size: 18px;
}

.stats span {
  color: #7a7266;
  font-size: 11px;
}

.follow {
  width: 100%;
  padding: 12px 18px;
  background-color: #ff6a3d;
  color: #1f1d1a;
  border: none;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.follow:hover {
  background-color: #1f1d1a;
  color: #fff8eb;
}`,
    solutionCss: `.card {
  position: relative;
  box-sizing: border-box;
  width: 300px;
  max-width: 100%;
  padding: 108px 24px 24px;
  background-color: #ffffff;
  border: 2px solid #1f1d1a;
  border-radius: 24px;
  text-align: center;
  overflow: hidden;
  box-shadow: 8px 8px 0 #ff6a3d;
  transition: transform 0.25s ease;
}

.card:hover {
  transform: translateY(-6px);
}

.cover {
  position: absolute;
  inset: 0 0 auto;
  height: 72px;
  border-radius: 22px 22px 0 0;
  background: repeating-linear-gradient(45deg, #ffd66b 0 14px, #ffe7a8 14px 28px);
}

.avatar {
  position: absolute;
  top: 32px;
  left: 50%;
  transform: translateX(-50%);
  box-sizing: border-box;
  width: 76px;
  height: 76px;
  display: grid;
  place-items: center;
  background-color: #ff6a3d;
  border: 4px solid #ffffff;
  border-radius: 50%;
  font-size: 34px;
  line-height: 1;
  z-index: 1;
}

.card h2 {
  margin: 0;
  font-size: 23px;
  letter-spacing: -0.02em;
}

.role {
  margin: 4px 0 0;
  color: #766e62;
  font-size: 13px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 18px 0;
  padding: 12px 6px;
  background-color: #fff7e8;
  border-radius: 16px;
}

.stats div {
  display: grid;
  gap: 2px;
}

.stats strong {
  color: #1f1d1a;
  font-size: 18px;
}

.stats span {
  color: #7a7266;
  font-size: 11px;
}

.follow {
  width: 100%;
  padding: 12px 18px;
  background-color: #ff6a3d;
  color: #1f1d1a;
  border: none;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.follow:hover {
  background-color: #1f1d1a;
  color: #fff8eb;
}`,
    checks: [
      {
        id: 'card-shadow',
        label: '`.card`에 `box-shadow: 8px 8px 0 #ff6a3d`로 쨍한 그림자 넣기',
        test: (ctx) => ctx.matches('.card', 'box-shadow', /^8px 8px 0(?: 0)? #ff6a3d$/),
      },
      {
        id: 'card-transition',
        label: '`.card`에 transform을 0.25s 동안 잇는 `transition` 주기',
        test: (ctx) =>
          hasTransitionFor(ctx, '.card', ['transform'], /(?:^|\s)(?:0\.25s|250ms)(?:\s|$)/),
      },
      {
        id: 'card-hover',
        label: '`.card:hover`에서 `transform: translateY(-6px)`로 살짝 띄우기',
        test: (ctx) => ctx.matches('.card:hover', 'transform', 'translatey(-6px)'),
      },
      {
        id: 'avatar-center',
        label: '`.avatar`에 `transform: translateX(-50%)`로 정확히 가운데 정렬',
        test: (ctx) => ctx.matches('.avatar', 'transform', 'translatex(-50%)'),
      },
      {
        id: 'stats-grid',
        label: '`.stats`에 `display: grid` 적용하기',
        test: (ctx) => ctx.matches('.stats', 'display', 'grid'),
      },
      {
        id: 'stats-columns',
        label: '`.stats`를 `repeat(3, 1fr)`으로 3열 나누기',
        test: (ctx) =>
          ctx.matches(
            '.stats',
            'grid-template-columns',
            /^(?:repeat\(3,(?:1fr|minmax\(0,1fr\))\)|1fr 1fr 1fr)$/,
          ),
      },
      {
        id: 'stats-gap',
        label: '`.stats`에 `gap: 8px` 주기',
        test: (ctx) => ctx.matches('.stats', 'gap', '8px'),
      },
    ],
    hints: [
      '`.card`에 `box-shadow: 8px 8px 0 #ff6a3d; transition: transform 0.25s ease;`를 넣고, `.card:hover`에 `transform: translateY(-6px);`를 써 보세요.',
      '`.avatar`는 `left: 50%`까지 되어 있어요. 자기 너비의 절반만큼 왼쪽으로 당기는 `transform: translateX(-50%);`를 더하면 정확히 가운데에 와요. `.stats`에는 `display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;`를 주세요.',
    ],
    takeaway: '작은 속성들이 모여 하나의 완성된 UI가 된다. 숫자를 바꾸며 결과를 관찰하자.',
  },
];

export const lessons = rawLessons.map((lesson, index) => {
  const chapter = chapters.find((item) => item.id === lesson.chapterId);
  return {
    ...lesson,
    number: index + 1,
    track: 'css',
    kind: 'css',
    chapterNumber: chapter?.number ?? '',
    chapterTitle: chapter?.title ?? '',
    chapterColor: chapter?.color ?? '#e85532',
    chapterSoft: chapter?.soft ?? '#ffe7de',
  };
});

export const curriculum = chapters.map((chapter) => ({
  ...chapter,
  lessons: lessons.filter((lesson) => lesson.chapterId === chapter.id),
}));

export const totalLessons = lessons.length;

export const totalMinutes = lessons.reduce((sum, lesson) => {
  const minutes = Number.parseInt(lesson.duration, 10);
  return sum + (Number.isFinite(minutes) ? minutes : 0);
}, 0);
