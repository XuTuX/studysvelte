import {
  curriculum as cssCurriculum,
  lessons as cssLessons,
  totalLessons as cssTotalLessons,
  totalMinutes as cssTotalMinutes,
} from './lessons.js';
import {
  svelteLessons,
  svelteCurriculum,
  svelteTotalLessons,
  svelteTotalMinutes,
} from './svelteLessons.js';
import {
  chinaLessons,
  chinaCurriculum,
  chinaTotalLessons,
  chinaTotalMinutes,
} from './chinaCourse.js';

const chinaTrack = {
  id: 'china',
  name: '중국갈때',
  label: '중국갈때 트랙',
  kicker: 'CHINA PROJECT',
  title: '중국갈때 MVP 만들기',
  shortDescription: '실제 출국 전에 배포할 정적 사이트를 8단계로 직접 만들어요.',
  description:
    'SvelteKit과 TypeScript로 홈, 다섯 개 정보 섹션, D-day 체크리스트, 검색 정보, 정적 배포까지. 출국 전에 배포할 ‘중국갈때’ MVP를 한 단계씩 직접 만들어요.',
  color: '#b4412f',
  soft: '#f9e4de',
  unit: '단계',
  unitEn: 'STEPS',
  lessons: chinaLessons,
  chapters: chinaCurriculum,
  totalLessons: chinaTotalLessons,
  totalMinutes: chinaTotalMinutes,
};

const svelteTrack = {
  id: 'svelte',
  name: 'Svelte',
  label: 'Svelte 트랙',
  kicker: 'SVELTE TRACK',
  title: 'Svelte로 처음 만드는 웹 앱',
  shortDescription: '할 일 앱을 완성하며 Svelte의 전체 흐름을 익혀요.',
  description:
    '컴포넌트, state, 이벤트, props, 저장까지. 작은 할 일 앱을 직접 완성하면서 Svelte로 웹 앱을 만드는 전체 흐름을 익혀요.',
  color: '#e85532',
  soft: '#ffe7de',
  unit: '레슨',
  unitEn: 'LESSONS',
  lessons: svelteLessons,
  chapters: svelteCurriculum,
  totalLessons: svelteTotalLessons,
  totalMinutes: svelteTotalMinutes,
};

const cssTrack = {
  id: 'css',
  name: 'CSS',
  label: 'CSS 트랙',
  kicker: 'CSS TRACK',
  title: 'CSS 기초 체력',
  shortDescription: '선택자부터 Flexbox, Grid, 반응형까지 직접 써 보며 익혀요.',
  description:
    '선택자와 박스 모델부터 Flexbox, Grid, position, transition, 반응형까지. 화면을 꾸미는 CSS의 기본기를 직접 써 보며 다져요.',
  color: '#405f9b',
  soft: '#e5ebf7',
  unit: '레슨',
  unitEn: 'LESSONS',
  lessons: cssLessons,
  chapters: cssCurriculum,
  totalLessons: cssTotalLessons,
  totalMinutes: cssTotalMinutes,
};

export const tracks = [chinaTrack, svelteTrack, cssTrack];

export const defaultTrackId = 'china';

export const allLessons = [...chinaLessons, ...svelteLessons, ...cssLessons];

export function getTrack(id) {
  return tracks.find((track) => track.id === id) ?? tracks[0];
}

export function findLesson(id) {
  return allLessons.find((lesson) => lesson.id === id) ?? null;
}

export function countCompleted(track, completed) {
  return track.lessons.reduce((count, lesson) => count + (completed?.[lesson.id] ? 1 : 0), 0);
}

export function nextLessonForTrack(track, completed) {
  return track.lessons.find((lesson) => !completed?.[lesson.id]) ?? track.lessons[0];
}
