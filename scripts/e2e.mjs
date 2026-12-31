import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { lessons as cssLessons } from '../src/lib/data/lessons.js';
import { svelteLessons } from '../src/lib/data/svelteLessons.js';
import { chinaLessons } from '../src/lib/data/chinaCourse.js';
import { staticBuildGuide } from '../src/lib/data/staticBuild.js';

const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:5173';
const CHROME_PATH =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = path.join(ROOT, '.screenshots');
const SELECT_ALL = process.platform === 'darwin' ? 'Meta+A' : 'Control+A';

await mkdir(SHOTS, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-gpu-sandbox'],
});

const step = (label) => console.log(`• ${label}`);

function watchErrors(page, bucket, label) {
  page.on('console', (message) => {
    if (message.type() === 'error') bucket.push(`${label} console: ${message.text()}`);
  });
  page.on('pageerror', (error) => bucket.push(`${label} pageerror: ${error.message}`));
}

async function expectNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  assert.ok(metrics.scrollWidth <= metrics.innerWidth + 1, `${label} overflows: ${JSON.stringify(metrics)}`);
}

async function expectAllGoalsPassed(page) {
  await page.waitForFunction(() => {
    const items = [...document.querySelectorAll('.goal-list li')];
    return items.length > 0 && items.every((item) => item.classList.contains('passed'));
  }, null, { timeout: 15000 });
}

async function shadowText(page) {
  return page.evaluate(() => {
    const host = document.querySelector('.svelte-preview-host');
    const mount = host?.shadowRoot?.querySelector('.preview-mount');
    return mount?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  });
}

async function waitForSveltePreview(page) {
  await page.waitForFunction(() => {
    const host = document.querySelector('.svelte-preview-host');
    const status = document.querySelector('.preview-status');
    const mount = host?.shadowRoot?.querySelector('.preview-mount');
    return Boolean(
      status?.textContent?.includes('실행 중') &&
        mount &&
        mount.children.length > 0,
    );
  }, null, { timeout: 15000 });
  await page.waitForTimeout(220);
}

async function waitForPreviewItemCount(page, count) {
  await page.waitForFunction(
    (expected) =>
      document.querySelector('.svelte-preview-host')?.shadowRoot?.querySelectorAll('.todo-list .item')
        .length === expected,
    count,
    { timeout: 4000 },
  );
}

async function loadSvelteSolution(page) {
  await page.getByRole('button', { name: /^정답 보기$/ }).click();
  await page.getByRole('button', { name: '에디터에 넣기' }).click();
  await expectAllGoalsPassed(page);
  await waitForSveltePreview(page);
}

async function confirmSuccess(page) {
  await page.getByRole('button', { name: /^확인하기$/ }).click();
  await page.locator('.attempt.success').waitFor({ state: 'visible', timeout: 15000 });
  await page.waitForTimeout(350);
}

async function openSvelteLesson(page, lesson, marker = lesson.id) {
  await page.goto(`${BASE_URL}/?e2e=${marker}#/lesson/${lesson.id}`, {
    waitUntil: 'domcontentloaded',
  });
  await page.locator('.lesson-head h1').filter({ hasText: lesson.title }).waitFor();
  await waitForSveltePreview(page);
}

async function openCssLesson(page, lesson, marker = lesson.id) {
  await page.goto(`${BASE_URL}/?e2e=${marker}#/lesson/${lesson.id}`, {
    waitUntil: 'domcontentloaded',
  });
  await page.locator('.lesson-head h1').filter({ hasText: lesson.title }).waitFor();
}

async function openChinaLesson(page, lesson, marker = lesson.id) {
  await page.goto(`${BASE_URL}/?e2e=${marker}#/lesson/${lesson.id}`, {
    waitUntil: 'domcontentloaded',
  });
  await page.locator('.guide-head h1').filter({ hasText: lesson.title }).waitFor();
}

async function clearTodoStorage(page) {
  await page.evaluate(() => localStorage.removeItem('svelte-todo-practice'));
}

/* ------------------------------------------------------------------ */
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  permissions: ['clipboard-read', 'clipboard-write'],
});
const page = await context.newPage();
const browserErrors = [];
watchErrors(page, browserErrors, 'desktop');

step('홈: 중국갈때 프로젝트 코스가 기본, 세 트랙 전환, 8단계 커리큘럼');
await page.goto(`${BASE_URL}/?e2e=home#/`, { waitUntil: 'networkidle' });
await page.locator('.hero h1').waitFor();
await page.waitForTimeout(700);
assert.match(await page.title(), /중국갈때 만들기/);
assert.match(await page.locator('.hero h1').innerText(), /중국갈때/);
assert.equal(await page.locator('.lesson-card').count(), 8);
assert.equal(await page.locator('.rail-lesson').count(), 8);
assert.match(await page.locator('.resume-main').innerText(), /첫 번째 단계부터/);
assert.equal(await page.locator('.home-track-bar .track-tab').count(), 3);
assert.equal(
  await page.locator('.home-track-bar .track-tab').filter({ hasText: '중국갈때' }).getAttribute('aria-pressed'),
  'true',
);
await expectNoHorizontalOverflow(page, 'desktop home');
await page.screenshot({ path: path.join(SHOTS, 'home-china.png') });

await page.locator('.home-track-bar .track-tab').filter({ hasText: 'CSS' }).click();
await page.waitForTimeout(350);
assert.match(await page.locator('.hero h1').innerText(), /CSS/);
assert.equal(await page.locator('.lesson-card').count(), 12);
assert.equal(await page.locator('.home-track-bar .track-tab').filter({ hasText: 'CSS' }).getAttribute('aria-pressed'), 'true');
await page.locator('.home-track-bar .track-tab').filter({ hasText: 'Svelte' }).click();
await page.waitForTimeout(300);
assert.match(await page.locator('.hero h1').innerText(), /Svelte로/);
assert.equal(await page.locator('.lesson-card').count(), 12);
await page.locator('.home-track-bar .track-tab').filter({ hasText: '중국갈때' }).click();
await page.waitForTimeout(300);
assert.match(await page.locator('.hero h1').innerText(), /중국갈때/);
assert.equal(await page.locator('.lesson-card').count(), 8);

step('중국갈때 8단계: 가이드, 직접 해보기 체크, 완료 저장');
for (const lesson of chinaLessons) {
  await openChinaLesson(page, lesson, `china-${lesson.id}`);
  assert.equal(await page.locator('.guide-section').count(), lesson.sections.length);
  assert.equal(await page.locator('.task-label').count(), lesson.tasks.length);
  assert.ok((await page.locator('.code-block').count()) > 0, 'a guide step should include code examples');
  assert.match(await page.locator('.rail-progress .rp-top').innerText(), /중국갈때 트랙/);
  const completeButton = page.locator('.task-complete');
  assert.equal(await completeButton.isDisabled(), true);
  const boxes = page.locator('.task-label input');
  for (let index = 0; index < (await boxes.count()); index += 1) {
    await boxes.nth(index).check();
  }
  await page.waitForTimeout(140);
  assert.equal(await completeButton.isDisabled(), false);
  await completeButton.click();
  await page.locator('.task-done').waitFor({ state: 'visible', timeout: 4000 });

  if (lesson.id === chinaLessons[0].id) {
    const completedBeforeReload = await page.evaluate((id) => {
      const saved = JSON.parse(localStorage.getItem('css-han-jogak:completed:v1') ?? '{}');
      return saved[id] !== undefined;
    }, lesson.id);
    assert.equal(completedBeforeReload, true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('.guide-head h1').filter({ hasText: lesson.title }).waitFor();
    await page.locator('.task-done').waitFor({ state: 'visible' });
    assert.equal(await page.locator('.task-label input:checked').count(), lesson.tasks.length);
  }
  console.log(`   ✓ 중국갈때 ${String(lesson.number).padStart(2, '0')} ${lesson.title}`);
}

const chinaCompletedCount = await page.evaluate(
  () =>
    Object.keys(JSON.parse(localStorage.getItem('css-han-jogak:completed:v1') ?? '{}')).filter((id) =>
      id.startsWith('china-'),
    ).length,
);
assert.equal(chinaCompletedCount, 8);
await page.goto(`${BASE_URL}/?e2e=china-progress#/progress`, { waitUntil: 'domcontentloaded' });
await page.locator('.progress-view h1').waitFor();
assert.match(
  await page.locator('.progress-ring').getAttribute('aria-label'),
  /중국갈때 트랙 진행률 100%, 8개 단계 중 8개 완료/,
);
assert.match(await page.locator('.all-done').innerText(), /중국갈때 트랙을 모두 완주했어요/);
await page.screenshot({ path: path.join(SHOTS, 'progress-china-100.png'), fullPage: true });

step('Svelte 레슨 1: 컴파일 → 정답 → 새로고침 유지 → 오류 표시 → 직접 타이핑');
const firstSvelte = svelteLessons[0];
await openSvelteLesson(page, firstSvelte, 'svelte-one');
assert.match(await page.locator('.preview-status').innerText(), /실행 중/);
assert.match(await shadowText(page), /안녕, 여기에 이름!/);
assert.equal(await page.locator('.goal-list li').count(), 4);
await loadSvelteSolution(page);
assert.match(await shadowText(page), /안녕, Svelte!/);
assert.equal(await page.locator('.goal-list li.passed').count(), 4);
await confirmSuccess(page);
assert.match(await page.locator('.attempt.success').innerText(), /좋아요, 레슨 완료!/);
assert.equal(await page.locator('.rail-progress .rp-top strong').innerText().then((text) => text.replace(/\s/g, '')), '1/12');
assert.equal(
  await page.evaluate(() => JSON.parse(localStorage.getItem('css-han-jogak:completed:v1'))['svelte-first-component'] !== undefined),
  true,
);
await expectNoHorizontalOverflow(page, 'desktop svelte lesson');
await page.locator('.workbench').scrollIntoViewIfNeeded();
await page.waitForTimeout(350);
await page.screenshot({ path: path.join(SHOTS, 'svelte-lesson-success.png') });

await page.reload({ waitUntil: 'networkidle' });
await page.locator('.lesson-head h1').filter({ hasText: firstSvelte.title }).waitFor();
await waitForSveltePreview(page);
assert.match(await shadowText(page), /안녕, Svelte!/);
await expectAllGoalsPassed(page);

await page.locator('.reset-btn').click();
await page.waitForTimeout(750);
assert.match(await shadowText(page), /안녕, 여기에 이름!/);
assert.equal(await page.locator('.goal-list li.passed').count(), 1);

await page.locator('.cm-content').click();
await page.keyboard.press(SELECT_ALL);
await page.keyboard.insertText('<script>let name = ;</script><h1>안녕, {name}!</h1>');
await page.locator('.preview-error').waitFor({ state: 'visible', timeout: 8000 });
assert.match(await page.locator('.preview-error').innerText(), /컴파일 오류/);
assert.match(await page.locator('.preview-error').innerText(), /Unexpected token/);
assert.match(await page.locator('.preview-status').innerText(), /오류/);

await page.locator('.cm-content').click();
await page.keyboard.press(SELECT_ALL);
await page.keyboard.insertText("<script>let name = 'Svelte';</script><h1>안녕, {name}!</h1>");
await page.locator('.preview-error').waitFor({ state: 'detached', timeout: 8000 });
await waitForSveltePreview(page);
assert.match(await shadowText(page), /안녕, Svelte!/);
assert.equal(await page.locator('.goal-list li.passed').count(), 4);

step('Svelte 12개 레슨: 정답을 실행하고 주요 상호작용 확인');
const previewShotIds = new Set(['svelte-first-component', 'svelte-state', 'svelte-each', 'svelte-props', 'svelte-a11y-transition', 'svelte-todo-final']);
for (const lesson of svelteLessons) {
  if (['svelte-localstorage', 'svelte-a11y-transition', 'svelte-todo-final'].includes(lesson.id)) {
    await page.goto(`${BASE_URL}/?e2e=clear-${lesson.id}#/`, { waitUntil: 'domcontentloaded' });
    await clearTodoStorage(page);
  }
  await openSvelteLesson(page, lesson, `sv-${lesson.id}`);
  await loadSvelteSolution(page);
  const preview = page.locator('.svelte-preview-host');

  if (lesson.id === 'svelte-first-component') {
    assert.match(await shadowText(page), /안녕, Svelte!/);
  } else if (lesson.id === 'svelte-state') {
    assert.equal(await preview.locator('.count').innerText(), '0');
    await preview.getByRole('button', { name: '+1', exact: true }).click();
    await preview.getByRole('button', { name: '+1', exact: true }).click();
    await preview.getByRole('button', { name: '-1', exact: true }).click();
    await page.waitForTimeout(200);
    assert.equal(await preview.locator('.count').innerText(), '1');
  } else if (lesson.id === 'svelte-derived') {
    assert.equal((await preview.locator('.total-row strong').innerText()).trim(), '4,500원');
    await preview.getByRole('button', { name: '수량 늘리기' }).click();
    await page.waitForTimeout(200);
    assert.equal((await preview.locator('.total-row strong').innerText()).trim(), '9,000원');
  } else if (lesson.id === 'svelte-if') {
    assert.match(await shadowText(page), /로그인이 필요해요/);
    await preview.getByRole('button', { name: '로그인', exact: true }).click();
    await page.waitForTimeout(200);
    assert.match(await shadowText(page), /환영해요, 모리님/);
  } else if (lesson.id === 'svelte-each') {
    assert.match(await shadowText(page), /01 HTML\s*02 CSS\s*03 Svelte/);
  } else if (lesson.id === 'svelte-input-add' || lesson.id === 'svelte-props') {
    await preview.getByLabel('새 할 일').fill('테스트 할 일');
    await preview.getByRole('button', { name: '추가', exact: true }).click();
    await page.waitForTimeout(250);
    assert.match(await shadowText(page), /테스트 할 일/);
    assert.equal(await preview.locator('.todo-list .item').count(), 4);
    assert.equal(await preview.getByLabel('새 할 일').inputValue(), '');
  } else if (lesson.id === 'svelte-callback-props') {
    await preview.getByRole('button', { name: '✓', exact: true }).nth(1).click();
    await page.waitForTimeout(250);
    assert.match(await shadowText(page), /남은 할 일 1개/);
    await preview.getByRole('button', { name: '×', exact: true }).first().click();
    await page.waitForTimeout(250);
    assert.equal(await preview.locator('.todo-list .item').count(), 2);
  } else if (lesson.id === 'svelte-class-done') {
    assert.match(
      await preview.locator('.item.done .text').first().evaluate((element) => getComputedStyle(element).textDecorationLine),
      /line-through/,
    );
    await preview.locator('.check').nth(1).click();
    await page.waitForTimeout(250);
    assert.equal(await preview.locator('.item.done').count(), 2);
  } else if (lesson.id === 'svelte-localstorage') {
    await preview.getByLabel('새 할 일').fill('저장할 할 일');
    await preview.getByRole('button', { name: '추가', exact: true }).click();
    await page.waitForTimeout(350);
    assert.match(
      await page.evaluate(() => localStorage.getItem('svelte-todo-practice') ?? ''),
      /저장할 할 일/,
    );
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('.lesson-head h1').filter({ hasText: lesson.title }).waitFor();
    await waitForSveltePreview(page);
    assert.match(await shadowText(page), /저장할 할 일/);
    await expectAllGoalsPassed(page);
  } else if (lesson.id === 'svelte-a11y-transition') {
    await preview.getByRole('button', { name: 'Svelte 첫 컴포넌트 만들기 완료 취소' }).waitFor();
    await preview.getByRole('button', { name: '$state로 화면 바꿔 보기 완료' }).waitFor();
    assert.equal(await preview.locator('.summary').getAttribute('aria-live'), 'polite');
    await preview.locator('.check').nth(1).click();
    await page.waitForTimeout(450);
    assert.equal(await preview.locator('.item.done').count(), 2);
  } else if (lesson.id === 'svelte-todo-final') {
    assert.equal(await preview.locator('.todo-list .item').count(), 3);
    await preview.getByRole('button', { name: /^완료\s+1$/ }).click();
    await waitForPreviewItemCount(page, 1);
    await preview.getByRole('button', { name: /삭제$/ }).first().click();
    await preview.locator('.empty').waitFor({ state: 'visible', timeout: 4000 });
    assert.match(await preview.locator('.empty').innerText(), /보여 줄 할 일이 없어요/);
    await preview.getByRole('button', { name: /^전체\s+2$/ }).click();
    await waitForPreviewItemCount(page, 2);
  }

  if (previewShotIds.has(lesson.id)) {
    await page.locator('.svelte-preview-panel').screenshot({
      path: path.join(SHOTS, `svelte-preview-${String(lesson.number).padStart(2, '0')}.png`),
    });
  }

  await confirmSuccess(page);
  if (lesson.id === 'svelte-todo-final') {
    assert.match(await page.locator('.attempt.success').innerText(), /12개의 조각을 모두 모았어요/);
    await page.locator('.attempt.success').screenshot({ path: path.join(SHOTS, 'svelte-final-success.png') });
  }
  console.log(`   ✓ Svelte ${String(lesson.number).padStart(2, '0')} ${lesson.title}`);
}

step('학습 기록: Svelte 100%와 트랙 전환');
await page.goto(`${BASE_URL}/?e2e=progress-svelte#/progress`, { waitUntil: 'domcontentloaded' });
await page.locator('.progress-view h1').waitFor();
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /Svelte 트랙 진행률 100%, 12개 레슨 중 12개 완료/);
assert.match(await page.locator('.all-done').innerText(), /Svelte 트랙을 모두 완주했어요/);
await page.screenshot({ path: path.join(SHOTS, 'progress-svelte-100.png'), fullPage: true });
await page.locator('.progress-track-bar .track-tab').filter({ hasText: 'CSS' }).click();
await page.waitForTimeout(350);
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /CSS 트랙 진행률 0%, 12개 레슨 중 0개 완료/);
await page.locator('.progress-track-bar .track-tab').filter({ hasText: 'Svelte' }).click();
await page.waitForTimeout(350);

step('사이드바 트랙 전환: Svelte 레슨에서 CSS 트랙으로 이동');
await openSvelteLesson(page, svelteLessons[1], 'nav-track');
await page.locator('.rail-track-tabs .track-tab').filter({ hasText: 'CSS' }).click();
await page.locator('.lesson-head h1').filter({ hasText: cssLessons[0].title }).waitFor({ timeout: 8000 });
assert.match(await page.locator('.rail-chapter-head').first().innerText(), /기초 체력/);
assert.equal(await page.locator('.rail-track-tabs .track-tab').filter({ hasText: 'CSS' }).getAttribute('aria-pressed'), 'true');
await expectNoHorizontalOverflow(page, 'desktop css lesson');

step('CSS 12개 레슨: 기존 트랙 회귀 테스트');
function loadCssSolution(target) {
  return (async () => {
    await target.getByRole('button', { name: /^정답 보기$/ }).click();
    await target.getByRole('button', { name: '에디터에 넣기' }).click();
    await target.waitForFunction(() => {
      const items = [...document.querySelectorAll('.goal-list li')];
      return items.length > 0 && items.every((item) => item.classList.contains('passed'));
    }, null, { timeout: 15000 });
  })();
}

for (const lesson of cssLessons) {
  await openCssLesson(page, lesson, `css-${lesson.id}`);
  await loadCssSolution(page);
  if (lesson.id === 'media-query') {
    const frame = page.frameLocator('iframe.preview-frame');
    await frame.locator('.feature').waitFor();
    await page.waitForTimeout(250);
    assert.equal(await frame.locator('.feature').evaluate((element) => getComputedStyle(element).flexDirection), 'row');
    await page.locator('.preview-panel .device-switch button').filter({ hasText: '모바일' }).click();
    await page.waitForTimeout(350);
    assert.equal(await frame.locator('.feature').evaluate((element) => getComputedStyle(element).flexDirection), 'column');
    await page.locator('.preview-panel .device-switch button').filter({ hasText: '전체' }).click();
    await page.waitForTimeout(250);
  }
  if (lesson.id === 'transition-transform') {
    const frame = page.frameLocator('iframe.preview-frame');
    await frame.locator('.btn').waitFor();
    await frame.locator('.btn').hover();
    await page.waitForTimeout(450);
    assert.notEqual(await frame.locator('.btn').evaluate((element) => getComputedStyle(element).transform), 'none');
  }
  await confirmSuccess(page);
  if (lesson.id === 'selector-declaration') {
    assert.equal(await page.locator('.rail-progress .rp-top strong').innerText().then((text) => text.replace(/\s/g, '')), '1/12');
  }
  console.log(`   ✓ CSS ${String(lesson.number).padStart(2, '0')} ${lesson.title}`);
}

step('학습 기록: 세 트랙 100%, 초기화 대화상자');
await page.goto(`${BASE_URL}/?e2e=progress-css#/progress`, { waitUntil: 'domcontentloaded' });
await page.locator('.progress-view h1').waitFor();
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /CSS 트랙 진행률 100%, 12개 레슨 중 12개 완료/);
await page.locator('.progress-track-bar .track-tab').filter({ hasText: 'Svelte' }).click();
await page.waitForTimeout(350);
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /Svelte 트랙 진행률 100%, 12개 레슨 중 12개 완료/);
await page.screenshot({ path: path.join(SHOTS, 'progress-both-100.png'), fullPage: true });

await page.getByRole('button', { name: '학습 기록 초기화' }).click();
await page.locator('dialog.confirm-dialog[open]').waitFor();
await page.getByRole('dialog').getByRole('button', { name: '취소' }).click();
await page.locator('dialog.confirm-dialog').waitFor({ state: 'detached' });
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /100%/);
await page.getByRole('button', { name: '학습 기록 초기화' }).click();
await page.getByRole('dialog').getByRole('button', { name: '모두 삭제' }).click();
await page.locator('dialog.confirm-dialog').waitFor({ state: 'detached' });
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /Svelte 트랙 진행률 0%, 12개 레슨 중 0개 완료/);
await page.locator('.progress-track-bar .track-tab').filter({ hasText: 'CSS' }).click();
await page.waitForTimeout(350);
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /CSS 트랙 진행률 0%, 12개 레슨 중 0개 완료/);
await page.locator('.progress-track-bar .track-tab').filter({ hasText: '중국갈때' }).click();
await page.waitForTimeout(350);
assert.match(await page.locator('.progress-ring').getAttribute('aria-label'), /중국갈때 트랙 진행률 0%, 8개 단계 중 0개 완료/);
await page.locator('.progress-track-bar .track-tab').filter({ hasText: 'CSS' }).click();
await page.waitForTimeout(350);
assert.equal(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('css-han-jogak:completed:v1'))).length), 0);

step('치트시트: CSS ↔ Svelte ↔ 중국갈때, 검색, 카테고리, 복사');
await page.goto(`${BASE_URL}/?e2e=sheet#/cheatsheet`, { waitUntil: 'domcontentloaded' });
await page.locator('.sheet-view h1').waitFor();
assert.match(await page.locator('.sheet-head h1').innerText(), /CSS 치트시트/);
assert.equal(await page.locator('.cheat-card').count(), 24);
await page.locator('#cheatsheet-search').fill('flex');
await page.waitForTimeout(150);
assert.ok((await page.locator('.cheat-card').count()) < 24);
await page.locator('.search-clear').click();
await page.waitForTimeout(100);
await page.locator('.cat-chip').filter({ hasText: 'Grid' }).click();
await page.waitForTimeout(100);
assert.equal(await page.locator('.cheat-card').count(), 2);
await page.locator('.reset-filter').click();
await page.waitForTimeout(100);
const copyButton = page.locator('.copy-btn').first();
await copyButton.click();
await page.waitForTimeout(150);
assert.match(await copyButton.innerText(), /복사됨/);
assert.ok((await page.evaluate(() => navigator.clipboard.readText())).length > 0);
await page.locator('.sheet-track-bar .track-tab').filter({ hasText: 'Svelte' }).click();
await page.waitForTimeout(400);
assert.match(await page.locator('.sheet-head h1').innerText(), /Svelte 치트시트/);
assert.equal(await page.locator('.cheat-card').count(), 22);
assert.ok((await page.locator('.cat-chip').allInnerTexts()).some((text) => text.includes('JavaScript 기초')));
await page.locator('#cheatsheet-search').fill('state');
await page.waitForTimeout(150);
assert.ok((await page.locator('.cheat-card').count()) > 0);
assert.match(await page.locator('.cheat-card').first().innerText(), /state/i);
await expectNoHorizontalOverflow(page, 'svelte cheatsheet');
await page.screenshot({ path: path.join(SHOTS, 'cheatsheet-svelte.png'), fullPage: true });

await page.locator('.sheet-track-bar .track-tab').filter({ hasText: '중국갈때' }).click();
await page.waitForTimeout(400);
assert.match(await page.locator('.sheet-head h1').innerText(), /중국갈때 만들기 치트시트/);
assert.equal(await page.locator('.cheat-card').count(), 15);
assert.ok((await page.locator('.cat-chip').allInnerTexts()).some((text) => text.includes('터미널 명령')));
await page.locator('#cheatsheet-search').fill('localStorage');
await page.waitForTimeout(150);
assert.ok((await page.locator('.cheat-card').count()) > 0);
assert.match(await page.locator('.cheat-card').first().innerText(), /localStorage/i);
await page.locator('.search-clear').click();
await page.waitForTimeout(150);
await expectNoHorizontalOverflow(page, 'china cheatsheet');
await page.screenshot({ path: path.join(SHOTS, 'cheatsheet-china.png'), fullPage: true });

step('HTML 사전: Markdown 렌더, 표 가로 스크롤, 목차 이동');
await page.locator('.rail-nav a').filter({ hasText: 'HTML 사전' }).click();
await page.locator('.reference-article .markdown-body h1').waitFor();
assert.match(
  await page.locator('.reference-article .markdown-body h1').innerText(),
  /HTML 태그 & Svelte 기본 사전/,
);
assert.ok((await page.locator('.toc-btn').count()) >= 10);
assert.ok((await page.locator('.markdown-body .table-scroll table').count()) > 0);
await page.locator('#ref-section-1').waitFor();
await page.locator('.toc-btn').filter({ hasText: '제목과 문단' }).click();
await page.waitForTimeout(800);
const htmlHeadingBox = await page.locator('#ref-section-1').boundingBox();
assert.ok(htmlHeadingBox && htmlHeadingBox.y > -20 && htmlHeadingBox.y < 500);
await expectNoHorizontalOverflow(page, 'html reference');
await page.screenshot({ path: path.join(SHOTS, 'html-reference.png') });

step('정적 빌드: Svelte·SvelteKit·Vite의 역할과 build 흐름');
await page.locator('.rail-nav a').filter({ hasText: '정적 빌드' }).click();
await page.locator('.build-head h1').waitFor();
assert.match(await page.locator('.build-head h1').innerText(), /SvelteKit은 어떻게 정적 파일이 될까/);
assert.equal((await page.locator('.rail-nav a.active').innerText()).trim(), '정적 빌드');
assert.equal(await page.locator('.role-card').count(), staticBuildGuide.roles.length);
assert.equal(await page.locator('.flow-step').count(), staticBuildGuide.flow.length);
assert.equal(await page.locator('.moment-card').count(), staticBuildGuide.moments.length);
assert.equal(await page.locator('.fact-card').count(), staticBuildGuide.project.facts.length);
assert.equal(await page.locator('.faq-item').count(), staticBuildGuide.faqs.length);
assert.match(await page.locator('.summary-banner').innerText(), /build\//);
assert.match(await page.locator('.project-section').innerText(), /onMount/);
assert.equal(await page.locator('.next-actions a').first().getAttribute('href'), '#/lesson/china-setup');
assert.equal(await page.locator('.next-actions a').last().getAttribute('href'), '#/lesson/china-launch');
await page.locator('.faq-item').first().locator('summary').click();
assert.equal(await page.locator('.faq-item').first().getAttribute('open'), '');
await expectNoHorizontalOverflow(page, 'static build reference');
await page.screenshot({ path: path.join(SHOTS, 'static-build-reference.png'), fullPage: true });

step('Retina(DPR 2): CSS 미리보기 iframe 배율 확인');
const retinaContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
const retinaPage = await retinaContext.newPage();
watchErrors(retinaPage, browserErrors, 'retina');
await retinaPage.goto(`${BASE_URL}/?retina=1#/lesson/media-query`, { waitUntil: 'domcontentloaded' });
await retinaPage.locator('.lesson-head h1').waitFor();
await loadCssSolution(retinaPage);
await retinaPage.waitForTimeout(450);
const retinaFrame = retinaPage.frameLocator('iframe.preview-frame');
const iframeOuter = await retinaPage.locator('iframe.preview-frame').evaluate((element) => element.getBoundingClientRect().width);
const iframeInner = await retinaFrame.locator('body').evaluate(() => window.innerWidth);
assert.ok(Math.abs(iframeOuter - iframeInner) <= 3, `iframe CSS-pixel mismatch: ${iframeOuter} vs ${iframeInner}`);
assert.ok(iframeInner > 380);
assert.equal(await retinaFrame.locator('.feature').evaluate((element) => getComputedStyle(element).flexDirection), 'row');
await retinaPage.locator('.preview-panel .device-switch button').filter({ hasText: '모바일' }).click();
await retinaPage.waitForTimeout(350);
assert.equal(await retinaFrame.locator('.feature').evaluate((element) => getComputedStyle(element).flexDirection), 'column');
await retinaContext.close();

step('모바일(375px): 중국갈때 가이드, HTML 사전, 정적 빌드, Svelte 레슨, 드로어, 세 트랙 전환, 가로 넘침 없음');
const mobileContext = await browser.newContext({
  viewport: { width: 375, height: 812 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mobilePage = await mobileContext.newPage();
const mobileErrors = [];
watchErrors(mobilePage, mobileErrors, 'mobile');

await mobilePage.goto(`${BASE_URL}/?e2e=mobile-home#/`, { waitUntil: 'networkidle' });
await mobilePage.locator('.hero h1').waitFor();
await mobilePage.waitForTimeout(900);
assert.equal(await mobilePage.locator('.mobile-bar').isVisible(), true);
assert.equal(await mobilePage.locator('#course-rail').isVisible(), false);
assert.match(await mobilePage.locator('.hero h1').innerText(), /중국갈때/);
assert.equal(await mobilePage.locator('.home-track-bar .track-tab').count(), 3);
await expectNoHorizontalOverflow(mobilePage, 'mobile home');
await mobilePage.screenshot({ path: path.join(SHOTS, 'mobile-home-china.png') });

await mobilePage.locator('.menu-btn').click();
await mobilePage.locator('#course-rail.open').waitFor();
await mobilePage.waitForTimeout(450);
assert.notEqual(await mobilePage.locator('.app-main').getAttribute('inert'), null);
await mobilePage.locator('.rail-track-tabs .track-tab').filter({ hasText: 'CSS' }).click();
await mobilePage.waitForTimeout(300);
assert.match(await mobilePage.locator('.rail-progress .rp-top').innerText(), /CSS 트랙/);
await mobilePage.locator('.rail-track-tabs .track-tab').filter({ hasText: 'Svelte' }).click();
await mobilePage.waitForTimeout(300);
assert.match(await mobilePage.locator('.rail-progress .rp-top').innerText(), /Svelte 트랙/);
await mobilePage.locator('.rail-track-tabs .track-tab').filter({ hasText: '중국갈때' }).click();
await mobilePage.waitForTimeout(300);
assert.match(await mobilePage.locator('.rail-progress .rp-top').innerText(), /중국갈때 트랙/);
await mobilePage.locator('.rail-close').click();
await mobilePage.waitForTimeout(400);
assert.equal(await mobilePage.locator('#course-rail').isVisible(), false);
assert.equal(await mobilePage.locator('.app-main').getAttribute('inert'), null);

await mobilePage.goto(`${BASE_URL}/?e2e=mobile-china-guide#/lesson/china-checklist`, { waitUntil: 'domcontentloaded' });
await mobilePage.locator('.guide-head h1').filter({ hasText: 'D-day 체크리스트 만들기' }).waitFor();
await mobilePage.waitForTimeout(500);
assert.equal(
  await mobilePage.locator('.guide-layout').evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length),
  1,
);
assert.equal(
  await mobilePage.locator('.guide-side').evaluate((element) => getComputedStyle(element).position),
  'static',
);
assert.equal(await mobilePage.locator('.task-label').count(), 4);
await expectNoHorizontalOverflow(mobilePage, 'mobile china guide');
await mobilePage.screenshot({ path: path.join(SHOTS, 'mobile-china-guide.png') });

await mobilePage.goto(`${BASE_URL}/?e2e=mobile-html#/html`, { waitUntil: 'networkidle' });
await mobilePage.locator('.reference-article .markdown-body h1').waitFor();
await mobilePage.waitForTimeout(350);
assert.equal(await mobilePage.locator('.toc-mobile').isVisible(), true);
assert.match(await mobilePage.locator('.toc-mobile summary').innerText(), /목차/);
await expectNoHorizontalOverflow(mobilePage, 'mobile html reference');
await mobilePage.screenshot({ path: path.join(SHOTS, 'mobile-html-reference.png') });

await mobilePage.goto(`${BASE_URL}/?e2e=mobile-build#/build`, { waitUntil: 'networkidle' });
await mobilePage.locator('.build-head h1').waitFor();
await mobilePage.waitForTimeout(350);
assert.equal(await mobilePage.locator('.flow-step').count(), 6);
assert.match(await mobilePage.locator('.scope-note').innerText(), /중국갈때/);
await mobilePage.locator('.faq-item').first().locator('summary').click();
assert.equal(await mobilePage.locator('.faq-item').first().getAttribute('open'), '');
await expectNoHorizontalOverflow(mobilePage, 'mobile static build reference');
await mobilePage.screenshot({ path: path.join(SHOTS, 'mobile-static-build.png') });

await mobilePage.goto(`${BASE_URL}/?e2e=mobile-lesson#/lesson/svelte-state`, { waitUntil: 'domcontentloaded' });
await mobilePage.locator('.lesson-head h1').filter({ hasText: '$state' }).waitFor();
await waitForSveltePreview(mobilePage);
await mobilePage.waitForTimeout(500);
assert.equal(await mobilePage.locator('.workbench-grid').evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length), 1);
await expectNoHorizontalOverflow(mobilePage, 'mobile svelte lesson');
await mobilePage.screenshot({ path: path.join(SHOTS, 'mobile-svelte-lesson.png') });
await loadSvelteSolution(mobilePage);
const mobilePreview = mobilePage.locator('.svelte-preview-host');
await mobilePreview.getByRole('button', { name: '+1', exact: true }).click();
await mobilePage.waitForTimeout(250);
assert.equal(await mobilePreview.locator('.count').innerText(), '1');
await mobilePage.locator('.preview-body').scrollIntoViewIfNeeded();
await mobilePage.waitForTimeout(350);
await mobilePage.screenshot({ path: path.join(SHOTS, 'mobile-svelte-preview.png') });
await confirmSuccess(mobilePage);

await mobilePage.locator('.menu-btn').click();
await mobilePage.locator('#course-rail.open').waitFor();
await mobilePage.waitForTimeout(350);
await mobilePage.locator('.rail-track-tabs .track-tab').filter({ hasText: 'CSS' }).click();
await mobilePage.locator('.lesson-head h1').filter({ hasText: cssLessons[0].title }).waitFor({ timeout: 8000 });
await mobilePage.waitForTimeout(400);
assert.equal(await mobilePage.locator('#course-rail').isVisible(), false);
console.log('   ✓ mobile checks complete');
await mobileContext.close();

assert.deepEqual(browserErrors, [], `browser errors on desktop/retina: ${browserErrors.join('\n')}`);
assert.deepEqual(mobileErrors, [], `browser errors on mobile: ${mobileErrors.join('\n')}`);

await context.close();
await browser.close();
console.log('\nAll China project + Svelte + CSS + reference browser checks passed.');
