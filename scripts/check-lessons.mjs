import assert from 'node:assert/strict';
import { compile } from 'svelte/compiler';
import {
  chapters as cssChapters,
  curriculum as cssCurriculum,
  lessons as cssLessons,
  totalLessons as cssTotalLessons,
} from '../src/lib/data/lessons.js';
import {
  svelteChapters,
  svelteCurriculum,
  svelteLessons,
  svelteTotalLessons,
} from '../src/lib/data/svelteLessons.js';
import {
  chinaChapters,
  chinaCurriculum,
  chinaLessons,
  chinaTotalLessons,
} from '../src/lib/data/chinaCourse.js';
import { chinaCheatsheet } from '../src/lib/data/chinaCheatsheet.js';
import { staticBuildGuide } from '../src/lib/data/staticBuild.js';
import { evaluateLessonChecks } from '../src/lib/utils/validation.js';
import { evaluateSvelteLessonChecks } from '../src/lib/utils/svelteValidation.js';
import { tracks, allLessons } from '../src/lib/data/courses.js';

let failures = 0;

function problem(scope, message) {
  failures += 1;
  console.error(`   - [${scope}] ${message}`);
}

function checkIdentity(label, chapters, lessons, curriculum, totalLessons, expected) {
  assert.equal(new Set(chapters.map((chapter) => chapter.id)).size, chapters.length, `${label} chapter ids must be unique`);
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, lessons.length, `${label} lesson ids must be unique`);
  assert.equal(totalLessons, expected, `${label} should contain ${expected} lessons`);
  assert.equal(
    curriculum.reduce((sum, chapter) => sum + chapter.lessons.length, 0),
    lessons.length,
    `${label} curriculum should include every lesson exactly once`,
  );
}

checkIdentity('CSS', cssChapters, cssLessons, cssCurriculum, cssTotalLessons, 12);
checkIdentity('Svelte', svelteChapters, svelteLessons, svelteCurriculum, svelteTotalLessons, 12);
checkIdentity('중국갈때', chinaChapters, chinaLessons, chinaCurriculum, chinaTotalLessons, 8);
assert.equal(tracks.length, 3, 'three learning tracks should be registered');
assert.equal(tracks[0].id, 'china', 'the China project course is the default track');
assert.equal(allLessons.length, cssLessons.length + svelteLessons.length + chinaLessons.length, 'allLessons should include all three tracks');
assert.equal(new Set(allLessons.map((lesson) => lesson.id)).size, allLessons.length, 'lesson ids must be unique across tracks');

console.log('— CSS lessons —');
for (const lesson of cssLessons) {
  const heading = `Lesson ${String(lesson.number).padStart(2, '0')} · ${lesson.title}`;
  const problems = [];
  const requiredStrings = ['id', 'chapterId', 'title', 'subtitle', 'duration', 'level', 'mission', 'html', 'starterCss', 'solutionCss', 'takeaway'];
  for (const key of requiredStrings) {
    if (typeof lesson[key] !== 'string' || !lesson[key].trim()) problems.push(`missing ${key}`);
  }
  if (!lesson.idea?.title || !Array.isArray(lesson.idea?.text) || !lesson.idea.text.length) problems.push('missing idea content');
  if (!Array.isArray(lesson.hints) || lesson.hints.length < 2) problems.push('needs at least two hints');
  if (!Array.isArray(lesson.checks) || lesson.checks.length < 3) problems.push('needs at least three checks');
  if (new Set(lesson.checks.map((check) => check.id)).size !== lesson.checks.length) problems.push('check ids must be unique');
  for (const check of lesson.checks) {
    if (typeof check.test !== 'function') problems.push(`check ${check.id} is not a function`);
    if (!check.label) problems.push(`check ${check.id} has no label`);
  }
  const solutionResults = evaluateLessonChecks(lesson, lesson.solutionCss);
  const failedSolution = solutionResults.filter((result) => !result.passed);
  if (failedSolution.length) problems.push(`solution fails: ${failedSolution.map((result) => result.id).join(', ')}`);
  const starterResults = evaluateLessonChecks(lesson, lesson.starterCss);
  if (starterResults.every((result) => result.passed)) problems.push('starter code already passes every check');
  if (/TODO/.test(lesson.solutionCss)) problems.push('solution still contains TODO');
  if (problems.length) {
    console.error(`✗ ${heading}`);
    for (const item of problems) problem('CSS', item);
  } else {
    console.log(`✓ ${heading}  (${starterResults.filter((result) => !result.passed).length}/${lesson.checks.length} checks left at start)`);
  }
}

console.log('\n— Svelte lessons —');
for (const lesson of svelteLessons) {
  const heading = `Svelte ${String(lesson.number).padStart(2, '0')} · ${lesson.title}`;
  const problems = [];
  const requiredStrings = ['id', 'chapterId', 'title', 'subtitle', 'duration', 'level', 'mission', 'takeaway'];
  for (const key of requiredStrings) {
    if (typeof lesson[key] !== 'string' || !lesson[key].trim()) problems.push(`missing ${key}`);
  }
  if (!lesson.idea?.title || !Array.isArray(lesson.idea?.text) || !lesson.idea.text.length) problems.push('missing idea content');
  if (!lesson.idea?.snippet) problems.push('missing idea snippet');
  if (!Array.isArray(lesson.hints) || lesson.hints.length < 2) problems.push('needs at least two hints');
  if (!Array.isArray(lesson.checks) || lesson.checks.length < 3) problems.push('needs at least three checks');
  if (!Array.isArray(lesson.files) || lesson.files.length < 1) problems.push('needs at least one file');
  if (!lesson.files?.some((file) => file.name === 'App.svelte')) problems.push('needs an App.svelte entry');
  if (new Set(lesson.checks.map((check) => check.id)).size !== lesson.checks.length) problems.push('check ids must be unique');
  for (const check of lesson.checks) {
    if (typeof check.test !== 'function') problems.push(`check ${check.id} is not a function`);
    if (!check.label) problems.push(`check ${check.id} has no label`);
  }

  let starterCompiled = true;
  for (const file of lesson.files ?? []) {
    for (const kind of ['starter', 'solution']) {
      try {
        compile(file[kind], {
          generate: 'client',
          filename: file.name,
          runes: true,
          dev: false,
          css: 'external',
        });
      } catch (error) {
        problems.push(`${file.name} ${kind} does not compile: ${String(error.message).split('\n')[0]}`);
        if (kind === 'starter') starterCompiled = false;
      }
    }
  }
  if (lesson.files?.every((file) => file.solution === file.starter)) {
    problems.push('starter and solution are identical in every file');
  }
  if (lesson.files?.every((file) => file.solution.includes('TODO'))) problems.push('solution still contains TODO');

  const solutionResults = evaluateSvelteLessonChecks(
    lesson,
    lesson.files.map((file) => ({ name: file.name, content: file.solution })),
  );
  const failedSolution = solutionResults.filter((result) => !result.passed);
  if (failedSolution.length) problems.push(`solution fails checks: ${failedSolution.map((result) => result.id).join(', ')}`);

  let starterPassedAll = false;
  if (starterCompiled) {
    const starterResults = evaluateSvelteLessonChecks(
      lesson,
      lesson.files.map((file) => ({ name: file.name, content: file.starter })),
    );
    starterPassedAll = starterResults.every((result) => result.passed);
    if (starterPassedAll) problems.push('starter already passes every check');
    if (problems.length) {
      console.error(`✗ ${heading}`);
      for (const item of problems) problem('Svelte', item);
    } else {
      console.log(`✓ ${heading}  (${starterResults.filter((result) => !result.passed).length}/${lesson.checks.length} checks left at start, ${lesson.files.length} file${lesson.files.length > 1 ? 's' : ''})`);
    }
  } else if (problems.length) {
    console.error(`✗ ${heading}`);
    for (const item of problems) problem('Svelte', item);
  }
}

console.log('\n— 중국갈때 project steps —');
const chinaCourseText = JSON.stringify(chinaLessons);
const requiredChinaCopy = [
  '중국갈때 — 중국 가기 전에 확인해야 할 것들',
  '중국에 처음 가는 한국인을 위해 결제, 앱, 교통, 준비물을 순서대로 정리했습니다. 2027년 1월 직접 확인한 내용을 기준으로 업데이트합니다.',
  '중국 가기 전에 확인해야 할 것들',
  '결제, 앱, 교통, 준비물을 순서대로. 처음 가는 사람이 꼭 막히는 것만 모았습니다.',
  '2027년 1월 직접 확인 기준',
  'D-14 체크리스트부터 보기',
  '결제부터 보기',
  '도시별 정보는 여행 후 추가됩니다.',
  'src/lib/content.ts',
  'adapter: adapter()',
  'export const prerender = true;',
];
for (const copy of requiredChinaCopy) {
  if (!chinaCourseText.includes(copy)) problem('China course', `missing required project copy or setup: ${copy}`);
}
for (const anchor of ['#before', '#payment', '#apps', '#transport', '#local']) {
  if (!chinaCourseText.includes(anchor)) problem('China course', `missing section anchor ${anchor}`);
}
if (chinaCourseText.includes('**')) problem('China course', 'bold Markdown markers are not rendered by RichText');

for (const lesson of chinaLessons) {
  const heading = `중국갈때 ${String(lesson.number).padStart(2, '0')} · ${lesson.title}`;
  const problems = [];
  const requiredStrings = ['id', 'chapterId', 'title', 'subtitle', 'duration', 'level', 'goal', 'intro', 'source'];
  for (const key of requiredStrings) {
    if (typeof lesson[key] !== 'string' || !lesson[key].trim()) problems.push(`missing ${key}`);
  }
  if (lesson.track !== 'china') problems.push('track should be china');
  if (lesson.kind !== 'guide') problems.push('kind should be guide');
  if (!lesson.chapterTitle || !lesson.chapterColor || !lesson.chapterSoft) problems.push('chapter metadata is missing');
  if (!Array.isArray(lesson.tasks) || lesson.tasks.length < 3) problems.push('needs at least three hands-on tasks');
  if (new Set((lesson.tasks ?? []).map((task) => task.id)).size !== (lesson.tasks ?? []).length) problems.push('task ids must be unique');
  for (const task of lesson.tasks ?? []) {
    if (!task.id || !task.label) problems.push('a task is missing an id or label');
  }
  if (!Array.isArray(lesson.sections) || lesson.sections.length < 3) problems.push('needs at least three teaching sections');
  let codeCount = 0;
  for (const section of lesson.sections ?? []) {
    if (!section.title) problems.push('a section has no title');
    if (!Array.isArray(section.paragraphs) || !section.paragraphs.length) problems.push(`section "${section.title}" has no paragraphs`);
    if (section.note && (!section.note.title || !section.note.text)) problems.push('a note is missing a title or text');
    for (const block of section.codeBlocks ?? []) {
      codeCount += 1;
      if (!block.label || !block.language || !block.code) problems.push('a code block is incomplete');
    }
  }
  if (!codeCount) problems.push('needs at least one concrete code example');
  if (problems.length) {
    console.error(`✗ ${heading}`);
    for (const item of problems) problem('China course', item);
  } else {
    console.log(`✓ ${heading}  (${lesson.sections.length} sections, ${codeCount} code examples, ${lesson.tasks.length} hands-on tasks)`);
  }
}

assert.equal(chinaCheatsheet.items.length, 15, 'China project cheatsheet should contain 15 reference items');
const cheatsheetCategoryIds = new Set(chinaCheatsheet.categories.map((category) => category.id));
assert.equal(new Set(chinaCheatsheet.items.map((item) => item.id)).size, chinaCheatsheet.items.length, 'China cheatsheet item ids must be unique');
for (const item of chinaCheatsheet.items) {
  assert.ok(cheatsheetCategoryIds.has(item.category), `unknown cheatsheet category: ${item.category}`);
  for (const key of ['title', 'syntax', 'description', 'keywords']) {
    if (typeof item[key] !== 'string' || !item[key].trim()) problem('China cheatsheet', `${item.id} is missing ${key}`);
  }
}
console.log(`✓ 중국갈때 만들기 치트시트 (${chinaCheatsheet.items.length} items, ${chinaCheatsheet.categories.length} categories)`);

assert.equal(staticBuildGuide.roles.length, 3, 'static build guide should explain Svelte, SvelteKit, and Vite');
assert.equal(staticBuildGuide.flow.length, 6, 'static build guide should have six build steps');
assert.equal(staticBuildGuide.moments.length, 3, 'static build guide should separate dev, build, and deploy');
assert.ok(staticBuildGuide.faqs.length >= 6, 'static build guide should answer common confusions');
const buildGuideText = JSON.stringify(staticBuildGuide);
for (const copy of [
  'prerender = true',
  'adapter-static',
  'build/',
  'localStorage',
  'onMount',
  'npm run build',
  'npm run preview',
  'dist/',
  'Vite 개발 서버',
]) {
  if (!buildGuideText.includes(copy)) problem('Static build guide', `missing key explanation: ${copy}`);
}
for (const role of staticBuildGuide.roles) {
  if (!role.id || !role.name || !role.role || !role.text) problem('Static build guide', 'a role card is incomplete');
}
for (const step of staticBuildGuide.flow) {
  if (!step.id || !step.number || !step.title || !step.text) problem('Static build guide', 'a build step is incomplete');
  if (step.code && (!step.code.label || !step.code.language || !step.code.code)) {
    problem('Static build guide', `code example in step ${step.id} is incomplete`);
  }
}
for (const fact of staticBuildGuide.project.facts) {
  if (!fact.title || !fact.text) problem('Static build guide', 'a project fact is incomplete');
}
for (const faq of staticBuildGuide.faqs) {
  if (!faq.question || !faq.answer) problem('Static build guide', 'a FAQ entry is incomplete');
}
if (staticBuildGuide.project.runtime.length !== 4) problem('Static build guide', 'runtime flow should have four steps');
if (staticBuildGuide.verify.steps.length !== 3) problem('Static build guide', 'verification section should have three steps');
console.log(`✓ 정적 빌드 참고 (${staticBuildGuide.flow.length} build steps, ${staticBuildGuide.faqs.length} FAQ entries)`);

if (failures) {
  console.error(`\n${failures} lesson problem(s) need attention.`);
  process.exit(1);
}

console.log(`\nAll ${chinaLessons.length} China project steps, ${cssLessons.length} CSS lessons, and ${svelteLessons.length} Svelte lessons are valid.`);
console.log('Every CSS/Svelte solution compiles and passes its own checks; every starter still has work to do.');
