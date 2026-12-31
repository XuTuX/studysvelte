# HTML 태그 & Svelte 기본 사전

`h1`, `p`, `main` 같은 **HTML 태그**와 `$state`, `{#if}` 같은 **Svelte 문법**을 한곳에 정리했어요. 코딩이 처음이어도 읽을 수 있도록, “이 태그는 무슨 뜻이고 왜 쓰는지”부터 설명합니다.

> 이 문서는 사이트의 **HTML 사전** 페이지에 그대로 보여 주는 원본 파일이에요. `docs/html-svelte-basics.md`

## 0. 먼저 큰 그림: 한 파일 안에 네 가지가 함께 있어요

`.svelte` 파일은 한 덩어리로 보이지만, 사실 역할이 다른 것들이 함께 들어 있어요.

```svelte
<script>
  // JavaScript: 데이터와 동작
  let count = $state(0);
</script>

<!-- HTML: 화면의 구조와 의미 -->
<h1>클릭한 횟수</h1>
<p>지금까지 {count}번 클릭했어요.</p>
<button onclick={() => count += 1}>+1</button>

<style>
  /* CSS: 보이는 모양 */
  h1 { font-size: 29px; }
  button { background: #ff6542; }
</style>
```

| 언어 | 하는 일 | 예 |
| --- | --- | --- |
| **HTML** | 무엇이 있고, 그것이 어떤 의미인지 정해요 | `h1`, `p`, `main`, `button` |
| **CSS** | 그것이 어떻게 보이는지 정해요 | `color`, `padding`, `font-size` |
| **JavaScript** | 그것이 어떻게 동작하는지 정해요 | 변수, 함수, 클릭 처리 |
| **Svelte** | HTML·JS·CSS를 연결하고, 값이 바뀌면 화면을 다시 그려요 | `$state`, `{#if}`, `onclick`, `bind:value` |

Svelte는 HTML을 없애는 도구가 아니에요. **HTML을 더 편하게 쓸 수 있게 해 주는 도구**예요. 브라우저는 결국 Svelte가 만든 결과를 “진짜 HTML 요소”로 받아요.

### 태그 한눈에 보기

| 태그 | 한 줄 뜻 | 주로 쓰는 곳 |
| --- | --- | --- |
| `h1` ~ `h6` | 제목 | 페이지·구역의 제목 |
| `p` | 문단 | 설명 글, 안내 문장 |
| `strong`, `em` | 중요한 글자, 강조 | 문장 안의 강조 |
| `code`, `pre` | 코드 조각, 코드 블록 | 코드 예시 |
| `main` | 핵심 내용 | 페이지의 본문 전체 |
| `header`, `footer` | 머리말, 꼬리말 | 제목·소개 / 요약·저작권 |
| `nav` | 이동 메뉴 | 사이트 메뉴, 목차 |
| `section`, `article` | 주제 구역, 독립된 내용 | 챕터, 카드, 글 |
| `div`, `span` | 의미 없는 상자 | 레이아웃, 글자 일부 꾸미기 |
| `ul`, `ol`, `li` | 목록, 항목 | 할 일 목록, 단계 목록 |
| `button`, `a` | 동작 버튼, 이동 링크 | 누르면 실행 / 다른 곳으로 이동 |
| `form`, `label`, `input` | 입력 묶음, 이름표, 입력칸 | 검색, 로그인, 할 일 추가 |

## 1. 제목과 문단

### h1 ~ h6 — 제목

`h`는 **heading(제목)**의 약자예요. `h1`부터 `h6`까지 있고, 숫자가 커질수록 더 작은 단계의 제목이에요.

```html
<h1>웹 한 조각</h1>        <!-- 페이지의 대표 제목 -->
<h2>Svelte 트랙</h2>       <!-- 큰 구역의 제목 -->
<h3>1. 첫 컴포넌트</h3>    <!-- 그 안의 소제목 -->
```

- `h1`은 “글자를 크게 보여 주는 태그”가 아니라 **“이 페이지에서 가장 중요한 제목”**이라는 의미예요.
- `h2`는 `h1` 아래 구역의 제목, `h3`는 `h2` 아래의 제목이에요.
- 화면에서 작게 보이고 싶으면 CSS로 `font-size`를 바꾸면 돼요. 의미는 그대로 `h1`로 둘 수 있어요.

```css
h1 {
  font-size: 21px;
}
```

이렇게 해도 브라우저와 스크린 리더에게는 여전히 “이 페이지의 대표 제목”이에요. **모양은 CSS, 의미는 태그**가 정한다고 기억해요.

> **주의할 점**
> - 제목 단계를 건너뛰지 마세요. `h1` 다음에 바로 `h3`를 쓰기보다 `h2`를 거치는 게 자연스러워요.
> - 페이지의 대표 제목은 보통 `h1` 하나를 쓰는 것을 권장해요.
> - 글자가 크게 보인다고 본문을 `h1`로 만들면 안 돼요. 문단은 `p`예요.
> - 레슨 미리보기에서 `h1`이 자주 보이는 건 그 미리보기가 **독립된 작은 앱**이기 때문이에요. 실제 페이지 전체에서는 보통 `h1`이 하나예요.

### p — 문단

`p`는 **paragraph(문단)**의 약자예요.

```html
<p>오늘은 Svelte로 할 일 앱을 만들어 볼 거예요.</p>
<p>버튼을 누르면 목록에 새 할 일이 추가돼요.</p>
```

- 사람이 읽는 “문장 덩어리”는 `p`로 써요.
- 브라우저는 기본적으로 `p`를 block 요소로 그리고 위아래에 약간의 여백을 줘요.
- `p` 안에는 `div`, `h1`, `section`처럼 덩어리 요소를 넣을 수 없어요. “문단 안에 큰 구역을 넣는 건 말이 안 된다”고 생각하면 쉬워요.
- `span`, `strong`, `em`, `a`, `code`처럼 글자 흐름 안에 들어가는 요소는 `p` 안에 넣을 수 있어요.

```html
<p>이 글은 <strong>중요한</strong> 문단이에요.</p>
```

> **주의할 점**
> - 여백을 주고 싶다고 빈 `<p></p>`를 여러 개 넣지 마세요. 여백은 CSS의 `margin`으로 줘요.
> - 짧은 라벨은 문단이라기보다 `span`, `label`, `strong`이 더 어울릴 때도 있어요. “독립된 문단인가?”를 기준으로 생각해요.

### strong와 em — 중요한 글자와 강조

```html
<p>저장을 잊지 마세요. <strong>되돌릴 수 없어요.</strong></p>
<p>정말 <em>중요한</em> 부분이에요.</p>
```

- `strong` — 내용이 **정말 중요하다**는 의미. 스크린 리더가 강조해서 읽어 줘요.
- `em` — 문장에서 **강조해서 읽어야 하는 부분**. 말투를 바꾸는 느낌이에요.
- `b`, `i`는 주로 모양만 굵게·기울임으로 바꿀 때 써요. 의미가 있다면 `strong`, `em`을 먼저 생각해요.

### code와 pre — 코드 조각과 코드 블록

```html
<p>Svelte에서는 <code>$state</code>를 써요.</p>

<pre><code>let count = $state(0);</code></pre>
```

- `code` — 글 안에 들어가는 짧은 코드. 보통 고정폭 글꼴로 보여요.
- `pre` — 줄바꿈과 띄어쓰기를 그대로 유지하는 블록. 여러 줄 코드를 보여 줄 때 `code`와 함께 써요.
- 웹페이지에 코드를 “보여 주기만” 할 때는 `code`/`pre`를 써요. 코드를 “실행”하려고 `<script>`를 쓰는 것과는 달라요.

### blockquote와 cite — 인용

```html
<blockquote>
  <p>덜어내는 일이 더 나은 디자인을 만든다.</p>
  <cite>— 디터 람스</cite>
</blockquote>
```

- `blockquote` — 다른 곳에서 인용한 문단 전체
- `cite` — 인용한 글·작품·사람 같은 출처
- 인용문을 꾸미기 위해 `“`를 CSS로 붙일 때는 장식일 뿐이라는 점도 기억해요. 꼭 필요한 정보는 HTML 안에 있어야 해요.

### small과 br — 작은 정보와 줄바꿈

```html
<p><small>조건은 바뀔 수 있어요.</small></p>
<p>첫째 줄<br />둘째 줄</p>
```

- `small` — 작은 주석, 법적 문구 같은 **부가 정보**
- `br` — 문장 안의 **실제 줄바꿈**. “주소의 두 줄”처럼 줄바꿈 자체가 의미 있을 때 써요.
- 여백을 만들려고 `br`을 여러 번 쓰지 마세요. 여백은 CSS의 `margin`으로 줘요.

## 2. 페이지 구역과 상자

### main — 핵심 내용

`main`은 페이지의 **핵심 내용 전체**를 감싸요.

```html
<main>
  <h1>오늘의 할 일</h1>
  <p>할 일을 추가해 보세요.</p>
</main>
```

- 페이지마다 보통 하나만 써요.
- 반복되는 메뉴, 사이드바, 저작권 문구는 `main` 밖에 둬요.
- 스크린 리더 사용자는 “주요 콘텐츠로 이동” 기능으로 `main`을 바로 찾을 수 있어요.
- 페이지에 진짜 핵심 내용이 하나뿐이라면, 굳이 감싸지 않아도 되지만 감싸 두면 구조가 분명해져요.

### header — 머리말

```html
<header class="app-head">
  <p class="eyebrow">MY SVELTE TASKS</p>
  <h1>오늘의 할 일</h1>
</header>
```

- 페이지나 구역의 **머리말**이에요. 로고, 제목, 소개글이 들어가요.
- `<header>` 안에 꼭 `<h1>`이 있어야 하는 건 아니지만, 제목을 넣으면 구조가 분명해져요.
- 문서 전체의 머리말과, 각 카드/글의 머리말에 모두 쓸 수 있어요.

### footer — 꼬리말

```html
<footer class="summary" aria-live="polite">
  남은 할 일 2개
</footer>
```

- 페이지나 구역의 **꼬리말**이에요. 요약, 저작권, 연락처, 관련 링크가 들어가요.
- 카드나 글이 끝나는 곳에 “남은 할 일 2개” 같은 요약을 둘 때도 어울려요.

### nav — 이동 메뉴

```html
<nav aria-label="주요 메뉴">
  <a href="#/">학습 홈</a>
  <a href="#/cheatsheet">치트시트</a>
</nav>
```

- **이동 링크 모음**이에요. 사이트 메뉴나 페이지 안의 목차에 써요.
- `aria-label`로 “이건 주요 메뉴야”라고 이름을 붙일 수 있어요.

### section — 주제 구역

```html
<section aria-labelledby="progress-title">
  <h2 id="progress-title">챕터별 진행</h2>
  <p>...</p>
</section>
```

- **주제가 같은 구역**이에요. 보통 제목(`h2` 등)을 함께 둬요.
- “어떤 주제의 묶음인가?”라는 의미가 있을 때 써요. 단순히 디자인을 위해 묶는 거라면 `div`가 나아요.

### article — 독립된 내용

```html
<article class="card">
  <h2>프로필 카드</h2>
  <p>혼자서도 하나의 완성된 내용이에요.</p>
</article>
```

- **그 자체로 하나의 완성된 글/카드**예요. 블로그 글, 댓글, 제품 카드처럼 “따로 떼어 놔도 하나의 내용”이면 어울려요.
- 페이지 안의 모든 카드를 무조건 `article`로 해야 하는 건 아니에요. “독립된 내용인가?”를 기준으로 판단해요.

### div — 의미 없는 블록 상자

```html
<div class="filters">
  <button type="button">전체</button>
  <button type="button">할 일</button>
</div>
```

- 특별한 의미가 없는 **블록 상자**예요. 여러 요소를 묶어 레이아웃을 잡을 때 써요.
- 의미 있는 태그(`header`, `main`, `section`, `button` 등)가 있는데도 `div`로 대신 만들면 안 돼요.
- “적당한 의미의 태그가 없을 때 마지막으로 고르는 상자”라고 기억해요.

### span — 의미 없는 인라인 상자

```html
<button type="button">
  전체 <span>3</span>
</button>
```

- 글자 일부를 감싸는 **인라인 상자**예요. 버튼 안의 숫자만 색을 바꾸거나 꾸밀 때 써요.
- “문단 전체”, “제목” 같은 의미는 없어요.

### div와 span의 차이

- `div`는 기본적으로 **block** 요소라서 한 줄 전체를 차지해요.
- `span`은 기본적으로 **inline** 요소라서 글자처럼 흐름 안에 들어가요.
- CSS의 `display`로 모양은 바꿀 수 있지만, **의미는 둘 다 “의미 없음”**이에요.

## 3. 목록: ul, ol, li

할 일 목록처럼 **여러 항목이 나열되는 것**은 목록 태그로 만들어요.

```html
<ul>
  <li>첫 컴포넌트 만들기</li>
  <li>$state로 화면 바꾸기</li>
  <li>할 일 앱 완성하기</li>
</ul>
```

- `ul` — unordered list, **순서가 중요하지 않은** 목록
- `ol` — ordered list, **순서가 중요한** 목록 (1, 2, 3…)
- `li` — list item, 목록의 한 항목

스크린 리더는 “목록, 항목 3개”처럼 읽어 줘요. 사용자는 목록 안을 빠르게 돌아다닐 수 있어요. `div`로 만들면 그냥 글자 더미로 들려요.

> **주의할 점**
> - `ul`과 `ol`의 바로 아래 자식은 `li`여야 해요. `ul` 안에 `div`를 바로 넣으면 목록 구조가 어색해져요.
> - 할 일 앱에서는 `{#each}`로 반복하면서 `<li>`를 만들어요. `TodoItem.svelte` 컴포넌트의 **루트 태그가 `<li>`**라서 `<ul>` 안에 넣었을 때 “목록의 항목” 구조가 유지돼요.

```svelte
<ul class="todo-list">
  {#each visibleTodos as todo (todo.id)}
    <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
  {/each}
</ul>
```

## 4. 동작과 이동: button, a

### button — 동작을 실행하는 버튼

```html
<button type="button" onclick={() => (filter = 'all')}>전체</button>
<button type="submit">추가</button>
```

- **어떤 동작을 실행**할 때 써요.
- 키보드의 Enter·Space로 누를 수 있고, 스크린 리더가 “버튼”이라고 읽어요.
- 폼 안의 `button`은 기본값이 `type="submit"`이에요. 그래서 제출용이 아니면 `type="button"`을 명시하는 습관이 좋아요.
- 비활성화할 때는 `disabled` 속성을 써요.

### a — 다른 곳으로 이동하는 링크

```html
<a href="/about">소개 페이지로 이동</a>
<a href="#curriculum">커리큘럼으로 이동</a>
```

- **다른 페이지나 위치로 이동**할 때 써요.
- `href`가 있어야 키보드로 접근할 수 있고 “링크”로 인식돼요.
- `href` 없이 `onclick`만 붙인 `<a>`는 링크답지 않아요. 동작을 실행하는 거라면 `button`을 써요.

### div에 onclick을 붙이면?

```html
<div onclick={() => count += 1}>+1</div>
```

화면에서는 눌리는 것처럼 보여도 키보드로 접근할 수 없고, 스크린 리더가 “버튼”이라고 알려 주지 않아요. Svelte는 이런 코드에 대해 접근성 경고도 띄워요. **동작이면 `button`, 이동이면 `a`**를 기억해요.

## 5. 입력과 폼: form, label, input

### form — 입력과 제출을 묶는 영역

```svelte
<form class="composer" onsubmit={handleSubmit}>
  <label class="sr-only" for="new-todo">새 할 일</label>
  <input id="new-todo" bind:value={draft} />
  <button class="add" type="submit">추가</button>
</form>
```

- 텍스트 입력창에서 Enter를 누르면 폼이 제출돼요.
- `onsubmit`에서 `event.preventDefault()`를 불러야 페이지가 새로고침되지 않아요.

```js
function handleSubmit(event) {
  event.preventDefault();
  addTodo();
}
```

### label — 입력칸의 이름표

```html
<label for="new-todo">새 할 일</label>
<input id="new-todo" />
```

- `label`의 `for`와 `input`의 `id`가 같아야 서로 연결돼요.
- 라벨을 누르면 입력창에 포커스가 가요.
- 스크린 리더가 입력창을 “새 할 일, 입력창”처럼 읽어 줘요.

### input — 사용자가 입력하는 칸

```html
<input id="new-todo" type="text" bind:value={draft} />
<input type="checkbox" bind:checked={done} />
```

- `type="text"` — 글자 입력
- `type="checkbox"` — 체크박스
- `type="email"` — 이메일 형식 힌트
- `bind:value={draft}` — 입력값을 Svelte의 `draft`와 양방향 연결
- `bind:checked` — 체크박스의 체크 여부를 state와 연결

### placeholder — 입력 전에 보이는 힌트

```html
<input placeholder="할 일을 입력하고 Enter" />
```

`placeholder`는 **입력하기 전에만 보이는 힌트**예요. 글자를 입력하면 사라지고, 스크린 리더에 따라 이름을 제대로 읽지 못할 수 있어요. 그래서 진짜 이름은 `label`로 따로 붙여야 해요.

우리 할 일 앱에서는 라벨을 화면에서 숨겼어요.

```html
<label class="sr-only" for="new-todo">새 할 일</label>
<input id="new-todo" ... />
```

`.sr-only`는 “화면에서는 숨기지만 스크린 리더에는 남겨 두는” 스타일이에요. 시각적으로는 placeholder가 안내 역할을 하고, 접근성에는 label이 제 역할을 해요.

## 6. 속성과 접근성

### class — 스타일·그룹 이름

```html
<button class="filter active">전체</button>
```

- 여러 요소에 같은 이름을 붙여 CSS로 꾸밀 때 써요.
- `class`는 **의미가 아니라 스타일·그룹 이름**이에요. `class="eyebrow"`라고 해서 그 요소가 “작은 제목”이 되는 건 아니에요. 실제 의미는 태그가 정해요.
- 이름은 자유롭게 지을 수 있지만 `filters`, `composer`, `item`처럼 역할을 알 수 있는 이름이 좋아요.
- Svelte의 `class:active={조건}`은 조건에 따라 클래스를 붙였다 떼는 문법이에요.

### id — 문서 안의 유일한 이름

```html
<label for="new-todo">새 할 일</label>
<input id="new-todo" />
```

- 문서 안에서 **유일한 이름**이에요.
- `label`과 `input`을 연결하거나, 페이지 안 특정 위치로 이동할 때 써요.
- 같은 `id`를 여러 요소에 쓰면 안 돼요. 스타일용이라면 보통 `class`를 써요.

### type — 버튼·입력의 종류

```html
<button type="submit">추가</button>
<button type="button">전체</button>
<input type="text" />
```

특히 폼 안의 버튼은 기본이 `submit`이라서, 제출용이 아니면 `type="button"`을 꼭 챙기는 습관이 좋아요.

### aria-label — 보이지 않는 이름

```html
<button aria-label="Svelte 첫 컴포넌트 만들기 삭제">×</button>
```

- 화면에 글자가 없거나 더 자세한 이름이 필요할 때 써요.
- 화면에는 `×`만 보이지만 스크린 리더는 “Svelte 첫 컴포넌트 만들기 삭제, 버튼”이라고 읽어요.
- 할 일이 여러 개일 때 “어떤 할 일을 삭제하는지”까지 알려 주는 게 중요해요.
- 눈에 보이는 글자가 이미 충분한 이름을 하고 있다면 `aria-label`로 덮어쓰지 않아요.

### aria-live — 바뀐 내용을 알려 주기

```html
<footer class="summary" aria-live="polite">남은 할 일 2개</footer>
```

- 내용이 바뀌었을 때 스크린 리더가 “잠깐 읽던 걸 멈추지 않고, 적당한 틈에 읽어 줘”라는 뜻이에요.
- 할 일을 완료하면 “남은 할 일 2개”가 “1개”로 바뀌는데, 스크린 리더 사용자는 이 변화를 자동으로 알 수 없어요. `aria-live`가 그 변화를 알려 줘요.

### aria-pressed와 role — 상태와 그룹

```svelte
<div class="filters" role="group" aria-label="할 일 필터">
  <button type="button" aria-pressed={filter === 'all'}>전체</button>
</div>
```

- `aria-pressed` — 켜고 끌 수 있는 버튼의 현재 상태를 알려 줘요. “전체” 필터가 선택되어 있는지 스크린 리더에게 알려요.
- `role="group"` — 여러 컨트롤을 하나의 그룹으로 묶어요. `aria-label`을 함께 주면 “할 일 필터 그룹”이라고 읽혀요.
- `role`은 “HTML 태그로 의미를 다 표현할 수 없을 때” 보완하는 도구예요. `div`에 `role="button"`을 붙이는 것보다 진짜 `button`을 쓰는 게 훨씬 좋아요.

### sr-only — 눈에는 안 보이지만 읽히는 글자

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
```

- 시각적으로는 보이지 않지만 스크린 리더에는 남아 있는 텍스트를 만들 때 써요.
- 입력창의 `label`처럼 “화면에는 없어도 접근성에는 꼭 필요한 이름”에 사용해요.
- `display: none`은 스크린 리더에서도 사라지므로 이 용도로 쓰면 안 돼요.

## 7. Svelte 문법과 HTML의 차이

HTML 태그와 Svelte가 추가하는 문법을 정리하면 이래요.

| 코드 | 누가 처리하나요? | 의미 |
| --- | --- | --- |
| `<h1>`, `<p>`, `<button>` | HTML | 구조와 의미 |
| `<script>` 블록 | Svelte | 컴포넌트의 JavaScript |
| `<style>` 블록 | Svelte | 컴포넌트 전용 CSS |
| `{name}` | Svelte | 값을 화면에 넣기 |
| `$state(0)` | Svelte | 바뀌는 값 만들기 |
| `$derived(...)` | Svelte | 계산되는 값 만들기 |
| `$effect(() => ...)` | Svelte | 값이 바뀔 때 실행할 일 |
| `$props()` | Svelte | 부모가 준 값 받기 |
| `{#if}`, `{#each}` | Svelte | 조건부 렌더링, 반복 렌더링 |
| `onclick={...}` | Svelte | 이벤트에 함수 연결 |
| `bind:value={draft}` | Svelte | 입력값과 state 연결 |
| `class:done={todo.done}` | Svelte | 조건에 따라 클래스 붙이기 |
| `transition:fade` | Svelte | 나타남·사라짐 전환 |
| `<TodoItem />` | Svelte 컴포넌트 | 대문자로 시작하는 내 컴포넌트 |
| `<h1>`, `<p>`처럼 소문자 | HTML 요소 | 브라우저가 아는 기본 태그 |

### { } — 값을 화면에 넣기

```svelte
<script>
  let name = 'Svelte';
</script>

<h1>안녕, {name}!</h1>
```

- 중괄호 안에는 JavaScript 값을 넣을 수 있어요. 변수, 계산식, 함수 호출 결과 모두 가능해요.
- `{name}`은 Svelte 문법이지만, 그것을 감싸는 `<h1>`은 HTML 태그예요. Svelte가 `name`의 값을 HTML 텍스트로 바꿔 넣어 줘요.

### script와 룬 — $state, $derived, $effect, $props

```svelte
<script>
  let count = $state(0);
  let double = $derived(count * 2);
  let { title = '제목' } = $props();
</script>

<h2>{title}: {count}의 두 배는 {double}</h2>
```

- `$state` — 화면에 보이고 **바뀌는 값**. 바뀌면 Svelte가 화면을 다시 그려요.
- `$derived` — 다른 state에서 **계산되는 값**. 원본이 바뀌면 자동으로 다시 계산돼요.
- `$props` — 부모 컴포넌트가 넘겨준 값. 기본값을 지정할 수도 있어요.
- `$effect` — 안에서 읽은 state가 바뀔 때마다 실행할 일. 저장, 로그, 외부 동기화 등에 써요.

```svelte
$effect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
});
```

### {#if}와 {#each} — 조건과 반복

```svelte
{#if loggedIn}
  <p>환영해요!</p>
{:else}
  <p>로그인이 필요해요.</p>
{/if}

<ul>
  {#each todos as todo, index (todo.id)}
    <li>{index + 1}. {todo.text}</li>
  {/each}
</ul>
```

- `{#if}` — 조건이 참일 때만 안의 내용을 화면에 그려요. 거짓이면 **아예 만들지 않아요**.
- `{:else}` — 조건이 거짓일 때 보여 줄 내용
- `{#each 배열 as 항목, 인덱스 (키)}` — 배열을 돌면서 반복해요. `index`는 0부터 시작해요.
- `(todo.id)`처럼 괄호 안에 키를 주면 항목을 더 정확히 구분해요.

### onclick과 onsubmit — 이벤트

```svelte
<button type="button" onclick={() => count += 1}>+1</button>

<form onsubmit={handleSubmit}>
  <button type="submit">보내기</button>
</form>
```

- `onclick` — 클릭했을 때 실행할 함수
- `onsubmit` — 폼을 제출했을 때 실행할 함수
- `onsubmit`에서는 `event.preventDefault()`로 페이지 새로고침을 막아요. Svelte 5에서는 `on:click` 대신 `onclick`처럼 일반 속성 이름을 써요.

### bind:value — 양방향 입력

```svelte
<input bind:value={draft} />
```

- 사용자가 입력하면 `draft`가 바뀌고, 코드에서 `draft = ''`로 비우면 입력창도 비워져요.
- “입력창의 값”과 “state”를 한 줄로 연결하는 Svelte 문법이에요.
- 체크박스에는 `bind:checked`를 써요.

### class:done — 조건부 클래스

```svelte
<li class="item" class:done={todo.done}>
  <span class="text">{todo.text}</span>
</li>
```

- `todo.done`이 참이면 `done` 클래스가 붙고, 거짓이면 떨어져요.
- JavaScript로 `classList.add/remove`를 직접 하지 않아도 돼요.

### transition:fade — 움직임

```svelte
<script>
  import { fade } from 'svelte/transition';
</script>

<li transition:fade>...</li>
```

- 요소가 나타나고 사라질 때 부드럽게 투명도가 바뀌어요.
- `fade` 말고도 `slide`, `scale`, `fly` 같은 전환을 `svelte/transition`에서 가져올 수 있어요.

### TodoItem — 내가 만든 컴포넌트

```svelte
<script>
  import TodoItem from './TodoItem.svelte';
</script>

<ul>
  {#each todos as todo (todo.id)}
    <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
  {/each}
</ul>
```

- 소문자로 시작하는 태그는 “브라우저가 아는 HTML 요소”예요.
- 대문자로 시작하는 이름은 “내가 만든 컴포넌트”예요. Svelte가 그 컴포넌트의 HTML로 펼쳐 줘요.
- `{todo}`는 `todo={todo}`를 줄여 쓴 표현이에요.
- `<TodoItem>` 컴포넌트의 루트 태그가 `<li>`이므로 `<ul>` 안에 넣으면 올바른 목록 구조가 돼요.

### style — 컴포넌트에만 적용되는 CSS

```svelte
<style>
  .item {
    background: #fffdf8;
  }
</style>
```

Svelte는 이 스타일을 이 컴포넌트에만 적용되도록 범위를 좁혀요. 다른 컴포넌트에 같은 `.item` 클래스가 있어도 서로 영향을 주지 않아요. 그래서 컴포넌트별로 스타일을 편하게 나눌 수 있어요. `:global(...)`을 쓰면 전역으로 적용할 수 있지만, 꼭 필요할 때만 쓰는 게 좋아요.

## 8. 할 일 앱 코드 한 줄씩 해석하기

레슨 12의 코드를 축약하면 이런 구조예요.

```svelte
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
    <input id="new-todo" bind:value={draft} placeholder="할 일을 입력하고 Enter" />
    <button class="add" type="submit">추가</button>
  </form>

  <div class="filters" role="group" aria-label="할 일 필터">
    <button
      type="button"
      class:active={filter === 'all'}
      aria-pressed={filter === 'all'}
      onclick={() => (filter = 'all')}
    >
      전체 <span>{todos.length}</span>
    </button>
  </div>

  <ul class="todo-list">
    {#each visibleTodos as todo (todo.id)}
      <TodoItem {todo} onToggle={toggleTodo} onRemove={removeTodo} />
    {/each}
  </ul>

  {#if visibleTodos.length === 0}
    <p class="empty">보여 줄 할 일이 없어요.</p>
  {/if}

  <footer class="summary" aria-live="polite">
    남은 할 일 {todos.filter((todo) => !todo.done).length}개
  </footer>
</main>
```

| 코드 | 왜 이 태그를 썼나요? |
| --- | --- |
| `<main>` | 이 앱의 핵심 내용 전체 |
| `<header>` | 앱의 머리말(제목·뱃지) |
| `<div>` | eyebrow와 h1을 묶는 레이아웃용 상자. 의미가 없어서 div |
| `<p class="eyebrow">` | “MY SVELTE TASKS”라는 짧은 문단. 스타일은 CSS로 작게 |
| `<h1>` | 앱의 대표 제목 “오늘의 할 일” |
| `<p class="lead">` | 제목 아래 설명 문단 |
| `<form>` | 입력과 “추가” 버튼을 하나의 제출 단위로 묶음 |
| `<label class="sr-only">` | 화면에는 안 보이지만 입력창의 이름을 제공 |
| `<input>` | 사용자가 할 일을 입력하는 칸. `bind:value`로 state와 연결 |
| `<button type="submit">` | 폼을 제출하는 동작 버튼 |
| `<div role="group">` | 필터 버튼들을 한 그룹으로 묶음 |
| `<button type="button">` | 필터를 바꾸는 동작. 폼 제출이 아니므로 type 명시 |
| `<span>` | 버튼 안의 숫자만 따로 꾸미기 |
| `<ul>` | 할 일 목록. 순서가 중요하지 않은 목록 |
| `<li>` (TodoItem 안) | 목록의 한 항목 |
| `<p class="empty">` | 목록이 비었을 때 보여 주는 안내 문단 |
| `<footer aria-live>` | 남은 개수 요약. 바뀐 내용을 스크린 리더가 알 수 있게 |

## 9. 자주 하는 실수 체크리스트

- [ ] 글자가 커 보이게 하려고 `h1`을 남발하지 않았나요? 모양은 CSS로, 의미는 제목 단계대로.
- [ ] `div`에 `onclick`만 붙여 버튼처럼 만들지 않았나요? 진짜 `button`을 쓰고 `type`을 명시해요.
- [ ] `placeholder`만 있고 `label`이 없지 않나요? 진짜 이름은 `label`로, 필요하면 `.sr-only`로 숨겨요.
- [ ] 폼 안의 버튼에 `type`을 안 적지 않았나요? 제출이 아니면 `type="button"`이에요.
- [ ] `ul` 안에 `li`가 아닌 요소를 바로 넣지 않았나요?
- [ ] 제목 단계를 건너뛰지 않았나요? `h1 → h2 → h3` 순서로.
- [ ] 이동할 곳이 없는데 `<a href="#">`를 쓰지 않았나요? 동작이면 `button`, 이동이면 진짜 `href`가 있는 `a`.
- [ ] 접근성 속성으로 HTML 태그를 대신하려 하지 않았나요? 먼저 올바른 HTML 태그, 부족한 정보만 `aria-*`로 보완.
- [ ] 여백을 만들려고 빈 `<p>`나 `<br>`을 반복하지 않았나요? 여백은 CSS `margin`으로.
- [ ] 클래스 이름이 “무슨 역할인지” 알 수 있게 지어졌나요?

## 마지막 정리

> **`h1`, `p`, `main`, `button` 같은 태그는 “이것이 무엇인지”를 정하고, Svelte는 그 위에 “값이 바뀌면 어떻게 다시 그릴지”를 더해 줘요.**

Svelte를 배울 때도 HTML 태그의 의미를 함께 알아 두면, **보기 좋은 화면을 넘어서 모두가 쓰기 편하고 오래 유지되는 앱**을 만들 수 있어요.
