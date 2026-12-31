/**
 * A small, dependency-free CSS reader used by the lesson checklists.
 * It is intentionally not a full browser engine: it understands top-level
 * rules, declaration blocks and @media rules, which is everything the
 * lessons need. The live preview is always rendered by the real browser.
 */

const PROPERTY_ALIASES = {
  'background-color': ['background-color', 'background'],
};

const COLOR_PROPERTIES = new Set([
  'color',
  'background',
  'background-color',
  'border',
  'border-color',
  'border-top',
  'border-right',
  'border-bottom',
  'border-left',
  'border-top-color',
  'border-right-color',
  'border-bottom-color',
  'border-left-color',
  'outline',
  'outline-color',
  'box-shadow',
  'text-shadow',
  'text-decoration-color',
  'fill',
  'stroke',
  'caret-color',
  'accent-color',
  'column-rule-color',
]);

const NAMED_COLORS = {
  white: '#ffffff',
  black: '#000000',
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  yellow: '#ffff00',
  orange: '#ffa500',
  coral: '#ff7f50',
  tomato: '#ff6347',
  gold: '#ffd700',
  pink: '#ffc0cb',
  purple: '#800080',
  gray: '#808080',
  grey: '#808080',
  silver: '#c0c0c0',
  navy: '#000080',
  teal: '#008080',
  lime: '#00ff00',
  maroon: '#800000',
  olive: '#808000',
  aqua: '#00ffff',
  cyan: '#00ffff',
  fuchsia: '#ff00ff',
  magenta: '#ff00ff',
  transparent: '#00000000',
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function hexPair(number) {
  return clamp(Math.round(number), 0, 255).toString(16).padStart(2, '0');
}

function expandHex(value) {
  const raw = value.slice(1).toLowerCase();
  if (raw.length === 3 || raw.length === 4) {
    return `#${[...raw].map((char) => char + char).join('')}`;
  }
  return `#${raw}`;
}

function parseAlpha(token) {
  const text = token.trim();
  if (!text) return 1;
  const number = text.endsWith('%') ? Number.parseFloat(text) / 100 : Number.parseFloat(text);
  return clamp(Number.isFinite(number) ? number : 1, 0, 1);
}

function rgbToHex(fn) {
  const inner = fn.slice(fn.indexOf('(') + 1, -1).trim();
  if (!inner) return fn;

  let colorParts;
  let alpha = 1;

  if (inner.includes(',')) {
    const parts = inner.split(',').map((part) => part.trim());
    if (parts.length < 3) return fn;
    colorParts = parts.slice(0, 3);
    if (parts[3]) alpha = parseAlpha(parts[3]);
  } else {
    const [rgbPart, alphaPart] = inner.split('/');
    colorParts = rgbPart.trim().split(/\s+/);
    if (colorParts.length < 3) return fn;
    if (alphaPart) alpha = parseAlpha(alphaPart);
  }

  const channels = colorParts.slice(0, 3).map((part) => {
    const number = part.endsWith('%')
      ? (Number.parseFloat(part) / 100) * 255
      : Number.parseFloat(part);
    return Number.isFinite(number) ? number : 0;
  });

  const base = `#${channels.map(hexPair).join('')}`;
  if (alpha >= 1) return base;
  return `${base}${hexPair(alpha * 255)}`;
}

function normalizeColors(value) {
  let output = value.replace(/#[0-9a-f]{3,8}\b/gi, (match) => expandHex(match));
  output = output.replace(/rgba?\([^)]*\)/gi, (match) => rgbToHex(match));
  output = output.replace(
    /\b(white|black|red|green|blue|yellow|orange|coral|tomato|gold|pink|purple|gray|grey|silver|navy|teal|lime|maroon|olive|aqua|cyan|fuchsia|magenta|transparent)\b/gi,
    (match) => NAMED_COLORS[match.toLowerCase()] ?? match,
  );
  return output;
}

export function normalizeCssValue(property, rawValue) {
  const prop = String(property ?? '').trim().toLowerCase();
  let value = String(rawValue ?? '').trim();

  value = value.replace(/!\s*important\s*$/i, '').trim();
  value = value.toLowerCase();
  value = value.replace(/\s+/g, ' ');
  value = value.replace(/\s*,\s*/g, ',');
  value = value.replace(/\s*\/\s*/g, '/');
  value = value.replace(/\s*\(\s*/g, '(').replace(/\s*\)\s*/g, ')');

  // Make decimal notation consistent: .25 -> 0.25 and 0.250 -> 0.25
  value = value.replace(/(^|[^\d.])\.(\d+)/g, '$10.$2');
  value = value.replace(/(\d+\.\d*?[1-9])0+(?=[a-z%]|\b|$)/g, '$1');
  value = value.replace(/(\d+)\.0+(?=[a-z%]|\b|$)/g, '$1');

  if (COLOR_PROPERTIES.has(prop)) {
    value = normalizeColors(value);
  }

  return value;
}

export function stripCssComments(css) {
  return String(css ?? '').replace(/\/\*[\s\S]*?\*\//g, ' ');
}

function splitTopLevel(input, delimiter) {
  const parts = [];
  let start = 0;
  let depth = 0;
  let quote = null;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];

    if (quote) {
      if (char === '\\') i += 1;
      else if (char === quote) quote = null;
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '(' || char === '[' || char === '{') {
      depth += 1;
    } else if (char === ')' || char === ']' || char === '}') {
      depth = Math.max(0, depth - 1);
    } else if (char === delimiter && depth === 0) {
      parts.push(input.slice(start, i).trim());
      start = i + 1;
    }
  }

  parts.push(input.slice(start).trim());
  return parts.filter(Boolean);
}

function splitWhitespaceTopLevel(input) {
  const parts = [];
  let current = '';
  let depth = 0;
  let quote = null;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];

    if (quote) {
      current += char;
      if (char === '\\') {
        i += 1;
        current += input[i] ?? '';
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      current += char;
    } else if (char === '(' || char === '[') {
      depth += 1;
      current += char;
    } else if (char === ')' || char === ']') {
      depth = Math.max(0, depth - 1);
      current += char;
    } else if (/\s/.test(char) && depth === 0) {
      if (current) {
        parts.push(current);
        current = '';
      }
    } else {
      current += char;
    }
  }

  if (current) parts.push(current);
  return parts;
}

export function normalizeSelector(selector) {
  return String(selector ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*([>+~])\s*/g, '$1')
    .replace(/:{1,2}before\b/gi, '::before')
    .replace(/:{1,2}after\b/gi, '::after')
    .replace(/:{1,2}first-line\b/gi, '::first-line')
    .replace(/:{1,2}first-letter\b/gi, '::first-letter');
}

export function normalizeMediaQuery(query) {
  return String(query ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*:\s*/g, ':')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')');
}

function readBalancedBlock(css, openingIndex) {
  let depth = 1;
  let quote = null;
  let index = openingIndex + 1;

  while (index < css.length) {
    const char = css[index];

    if (quote) {
      if (char === '\\') index += 1;
      else if (char === quote) quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;
      if (depth === 0) return { block: css.slice(openingIndex + 1, index), end: index + 1 };
    }

    index += 1;
  }

  return { block: css.slice(openingIndex + 1), end: index };
}

function parseDeclarations(block) {
  return splitTopLevel(block, ';').flatMap((chunk) => {
    let depth = 0;
    let quote = null;
    let colonIndex = -1;

    for (let i = 0; i < chunk.length; i += 1) {
      const char = chunk[i];
      if (quote) {
        if (char === '\\') i += 1;
        else if (char === quote) quote = null;
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === '(' || char === '[') {
        depth += 1;
      } else if (char === ')' || char === ']') {
        depth -= 1;
      } else if (char === ':' && depth === 0) {
        colonIndex = i;
        break;
      }
    }

    if (colonIndex <= 0) return [];

    const property = chunk.slice(0, colonIndex).trim().toLowerCase();
    const rawValue = chunk.slice(colonIndex + 1).trim();
    if (!property || !rawValue) return [];

    const important = /!\s*important\s*$/i.test(rawValue);
    const value = rawValue.replace(/!\s*important\s*$/i, '').trim();

    return [{ property, value, important }];
  });
}

function parseRules(css, parentMedia = null) {
  const rules = [];
  let index = 0;

  while (index < css.length) {
    while (index < css.length && /\s/.test(css[index])) index += 1;
    if (index >= css.length) break;
    if (css[index] === ';') {
      index += 1;
      continue;
    }

    const preludeStart = index;
    let quote = null;

    while (index < css.length) {
      const char = css[index];
      if (quote) {
        if (char === '\\') index += 1;
        else if (char === quote) quote = null;
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === '{' || char === ';') {
        break;
      }
      index += 1;
    }

    if (index >= css.length) break;

    if (css[index] === ';') {
      index += 1;
      continue;
    }

    const prelude = css.slice(preludeStart, index).trim();
    const { block, end } = readBalancedBlock(css, index);
    index = end;

    if (!prelude) continue;

    if (prelude.startsWith('@')) {
      if (/^@media\b/i.test(prelude)) {
        const query = normalizeMediaQuery(prelude.replace(/^@media\b/i, ''));
        const combined = parentMedia ? `${parentMedia} and ${query}` : query;
        rules.push(...parseRules(block, combined));
      }
      continue;
    }

    const declarations = parseDeclarations(block);
    if (!declarations.length) continue;

    for (const selector of splitTopLevel(prelude, ',')) {
      rules.push({
        selector: normalizeSelector(selector),
        declarations,
        media: parentMedia,
      });
    }
  }

  return rules;
}

export function parseCss(css) {
  return parseRules(stripCssComments(css));
}

function matchesMedia(rule, option) {
  if (option === undefined) return true;
  if (option === null) return rule.media === null;
  if (option instanceof RegExp) {
    if (!rule.media) return false;
    option.lastIndex = 0;
    return option.test(rule.media);
  }
  if (!rule.media) return false;
  return rule.media.includes(normalizeMediaQuery(option));
}

function matchesValue(actual, matcher, property) {
  const normalizedActual = normalizeCssValue(property, actual);

  if (matcher instanceof RegExp) {
    matcher.lastIndex = 0;
    return matcher.test(normalizedActual);
  }

  if (typeof matcher === 'function') {
    return Boolean(matcher(normalizedActual));
  }

  return normalizedActual === normalizeCssValue(property, matcher);
}

export function createCssContext(css) {
  const source = String(css ?? '');
  const rules = parseCss(source);

  function declarations(selector, property, options = {}) {
    const selectors = (Array.isArray(selector) ? selector : [selector]).map(normalizeSelector);
    const prop = String(property ?? '').trim().toLowerCase();
    const propertyNames = PROPERTY_ALIASES[prop] ?? [prop];

    return rules
      .filter(
        (rule) =>
          selectors.includes(rule.selector) &&
          matchesMedia(rule, options.media) &&
          (options.topLevel !== true || rule.media === null),
      )
      .flatMap((rule) =>
        rule.declarations
          .filter((declaration) => propertyNames.includes(declaration.property))
          .map((declaration) => ({
            ...declaration,
            selector: rule.selector,
            media: rule.media,
            matches: (matcher) => matchesValue(declaration.value, matcher, prop),
          })),
      );
  }

  return {
    css: source,
    rules,

    declarations,

    hasRule(selector, options = {}) {
      const selectors = (Array.isArray(selector) ? selector : [selector]).map(normalizeSelector);
      return rules.some(
        (rule) => selectors.includes(rule.selector) && matchesMedia(rule, options.media),
      );
    },

    hasDecl(selector, property, options = {}) {
      return declarations(selector, property, options).length > 0;
    },

    matches(selector, property, matcher, options = {}) {
      const matchers = Array.isArray(matcher) ? matcher : [matcher];
      return declarations(selector, property, options).some((declaration) =>
        matchers.some((candidate) => declaration.matches(candidate)),
      );
    },

    value(selector, property, options = {}) {
      const list = declarations(selector, property, options);
      return list.length ? normalizeCssValue(property, list[list.length - 1].value) : null;
    },
  };
}

export function evaluateLessonChecks(lesson, css) {
  let context;

  try {
    context = createCssContext(css);
  } catch {
    return lesson.checks.map((check) => ({ id: check.id, label: check.label, passed: false }));
  }

  return lesson.checks.map((check) => {
    let passed = false;
    try {
      passed = Boolean(check.test(context));
    } catch {
      passed = false;
    }
    return { id: check.id, label: check.label, passed };
  });
}

/**
 * Checks margin / margin-inline / margin-left / margin-right together so
 * `margin: 0 auto`, `margin-inline: auto` and individual auto margins all pass.
 */
export function isHorizontallyCentered(ctx, selector, options = {}) {
  const target = normalizeSelector(selector);
  const relevant = ctx.rules.filter(
    (rule) => rule.selector === target && matchesMedia(rule, options.media),
  );

  let left = null;
  let right = null;
  let inlineStart = null;
  let inlineEnd = null;

  for (const rule of relevant) {
    for (const declaration of rule.declarations) {
      const value = normalizeCssValue(declaration.property, declaration.value);

      if (declaration.property === 'margin') {
        const tokens = splitWhitespaceTopLevel(value);
        if (tokens.length === 1) {
          left = tokens[0];
          right = tokens[0];
        } else if (tokens.length === 2 || tokens.length === 3) {
          left = tokens[1];
          right = tokens[1];
        } else if (tokens.length === 4) {
          right = tokens[1];
          left = tokens[3];
        }
      } else if (declaration.property === 'margin-inline') {
        const tokens = splitWhitespaceTopLevel(value);
        if (tokens.length === 1) {
          inlineStart = tokens[0];
          inlineEnd = tokens[0];
        } else if (tokens.length >= 2) {
          inlineStart = tokens[0];
          inlineEnd = tokens[1];
        }
      } else if (declaration.property === 'margin-inline-start') {
        inlineStart = value;
      } else if (declaration.property === 'margin-inline-end') {
        inlineEnd = value;
      } else if (declaration.property === 'margin-left') {
        left = value;
      } else if (declaration.property === 'margin-right') {
        right = value;
      }
    }
  }

  return (left === 'auto' || inlineStart === 'auto') && (right === 'auto' || inlineEnd === 'auto');
}

export function hasTransitionFor(
  ctx,
  selector,
  propertyNames,
  durationPattern,
  { requireAll = false } = {},
) {
  const transition = ctx.value(selector, 'transition');
  if (!transition) return false;

  const parts = transition.split(',').map((part) => part.trim());
  const covers = (name) =>
    parts.some(
      (part) =>
        (part.startsWith(`${name} `) || part.startsWith('all ')) && durationPattern.test(part),
    );

  // `transition: all .25s ease` is a valid (if broad) way to satisfy this.
  return requireAll ? propertyNames.every(covers) : propertyNames.some(covers);
}
