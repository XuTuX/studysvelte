/**
 * Small helpers for the Svelte lessons. The lesson checks are deliberately
 * readable closures over each file's source. They verify the learning
 * objective (runes, blocks, bindings, component wiring) while the live
 * SveltePreview and the final check verify that the code actually compiles
 * and mounts.
 */
function extractBlock(source, tagName) {
  const pattern = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  return source.match(pattern)?.[1] ?? '';
}

/**
 * Find opening tags without being fooled by ">" inside a quoted attribute or
 * a Svelte expression such as onclick={() => ...}.
 */
export function findOpeningTags(source, tagName) {
  const lower = String(source ?? '').toLowerCase();
  const needle = `<${String(tagName).toLowerCase()}`;
  const tags = [];
  let index = 0;

  while ((index = lower.indexOf(needle, index)) !== -1) {
    const after = lower[index + needle.length];
    if (after && /[a-z0-9_-]/.test(after)) {
      index += needle.length;
      continue;
    }

    let quote = null;
    let braces = 0;
    let cursor = index + needle.length;

    for (; cursor < source.length; cursor += 1) {
      const char = source[cursor];

      if (quote) {
        if (char === quote && source[cursor - 1] !== '\\') quote = null;
        continue;
      }

      if (char === '"' || char === "'" || char === '`') {
        quote = char;
      } else if (char === '{') {
        braces += 1;
      } else if (char === '}') {
        braces = Math.max(0, braces - 1);
      } else if (char === '>' && braces === 0) {
        break;
      }
    }

    if (cursor >= source.length) break;
    tags.push(source.slice(index, cursor + 1));
    index = cursor + 1;
  }

  return tags;
}

export function createSvelteCheckContext(files) {
  const sourceMap = new Map(
    (files ?? []).map((file) => [file.name, String(file.content ?? '')]),
  );

  return {
    files: sourceMap,

    source(name = 'App.svelte') {
      return sourceMap.get(name) ?? '';
    },

    script(name = 'App.svelte') {
      return extractBlock(this.source(name), 'script');
    },

    markup(name = 'App.svelte') {
      return this.source(name)
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
    },

    style(name = 'App.svelte') {
      const styles = [...this.source(name).matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)];
      return styles.map((match) => match[1]).join('\n');
    },

    tags(tagName, name = 'App.svelte') {
      return findOpeningTags(this.markup(name), tagName);
    },
  };
}

export function evaluateSvelteLessonChecks(lesson, files) {
  const context = createSvelteCheckContext(files);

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
