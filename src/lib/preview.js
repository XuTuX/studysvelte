import pretendardUrl from '../assets/fonts/pretendard/woff2/PretendardVariable.woff2?url';

const PREVIEW_BASE_CSS = `
  @font-face {
    font-family: 'Pretendard Variable';
    font-weight: 45 920;
    font-style: normal;
    font-display: swap;
    src: url('${pretendardUrl}') format('woff2-variations');
  }
  html, body { min-height: 100%; }
  body {
    margin: 0;
    padding: 24px;
    font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif;
    font-size: 18px;
    color: #1f1d1a;
    background-color: #f8f4eb;
    line-height: 1.5;
    word-break: keep-all;
    overflow-wrap: break-word;
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3, h4, p, figure, blockquote { margin: 0; }
  button { font: inherit; }
  img { max-width: 100%; display: block; }
  .preview-root {
    width: 100%;
    min-height: calc(100vh - 48px);
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

/**
 * The learner's CSS is rendered inside a sandboxed iframe. No scripts are
 * allowed there, and closing style tags are escaped so preview edits stay
 * inside the style element.
 */
export function buildPreviewDocument(lesson, css) {
  const safeCss = String(css ?? '').replace(/<\/style/gi, '<\\/style');
  return [
    '<!doctype html>',
    '<html lang="ko">',
    '<head>',
    '<meta charset="utf-8" />',
    `<style>${PREVIEW_BASE_CSS}</style>`,
    `<style>${safeCss}</style>`,
    '</head>',
    '<body>',
    `<div class="preview-root">${lesson.html}</div>`,
    '</body>',
    '</html>',
  ].join('\n');
}
