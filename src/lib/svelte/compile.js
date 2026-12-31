import { compile } from 'svelte/compiler';
import { installSvelteRuntime } from './runtime.js';

installSvelteRuntime();

export const SVELTE_MAIN_FILE = 'App.svelte';

const RUNTIME_MODULES = {
  svelte: 'svelte',
  'svelte/store': 'store',
  'svelte/transition': 'transition',
  'svelte/easing': 'easing',
  'svelte/animate': 'animate',
  'svelte/motion': 'motion',
  'svelte/internal/client': 'client',
};

const SIDE_EFFECT_MODULES = new Set([
  'svelte/internal/init-operations',
  'svelte/internal/disclose-version',
]);

function cleanMessage(message) {
  return String(message ?? '')
    .replace(/\nhttps:\/\/svelte\.dev\/e\/[a-z0-9_]+/gi, '')
    .trim();
}

function makeCompileError(error, file) {
  const start = error?.start;
  return {
    file: file.name,
    message: cleanMessage(error?.message ?? error),
    line: start?.line ?? null,
    column: typeof start?.column === 'number' ? start.column + 1 : null,
    frame: error?.frame ?? '',
    code: error?.code ?? null,
  };
}

function normalizePath(fromFile, specifier) {
  const baseParts = fromFile.split('/').slice(0, -1);
  const parts = [...baseParts, ...specifier.split('/')];
  const resolved = [];

  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') resolved.pop();
    else resolved.push(part);
  }

  return resolved.join('/');
}

function listLocalImports(code) {
  const imports = [];
  const pattern = /(?:from\s+|import\s+)(['"])(\.{1,2}\/[^'"]+)\1/g;
  let match;

  while ((match = pattern.exec(code))) {
    imports.push(match[2]);
  }

  return [...new Set(imports)];
}

function destructureNamedBindings(specifiers) {
  return specifiers
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.replace(/\s+as\s+/g, ': '))
    .join(', ');
}

/**
 * Replace the small, predictable set of Svelte runtime imports in compiler
 * output with references to the runtime object installed on globalThis.
 * Local component imports are left untouched for the next pass.
 */
export function rewriteRuntimeImports(code) {
  let output = code;

  // Side-effect modules are already loaded once by runtime.js.
  output = output.replace(
    /import\s+['"](svelte\/internal\/(?:init-operations|disclose-version))['"]\s*;?/g,
    (match, specifier) => (SIDE_EFFECT_MODULES.has(specifier) ? '' : match),
  );

  output = output.replace(
    /import\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s+['"](svelte(?:\/[^'"]+)?)['"]\s*;?/g,
    (match, localName, moduleName) => {
      const key = RUNTIME_MODULES[moduleName];
      if (!key) return match;
      return `const ${localName} = globalThis.__SVELTE_RUNTIME__[${JSON.stringify(key)}];`;
    },
  );

  output = output.replace(
    /import\s+\{([^}]+)\}\s+from\s+['"](svelte(?:\/[^'"]+)?)['"]\s*;?/g,
    (match, specifiers, moduleName) => {
      const key = RUNTIME_MODULES[moduleName];
      if (!key) return match;
      return `const { ${destructureNamedBindings(specifiers)} } = globalThis.__SVELTE_RUNTIME__[${JSON.stringify(key)}];`;
    },
  );

  output = output.replace(
    /import\s+([A-Za-z_$][\w$]*)\s+from\s+['"](svelte(?:\/[^'"]+)?)['"]\s*;?/g,
    (match, localName, moduleName) => {
      const key = RUNTIME_MODULES[moduleName];
      if (!key) return match;
      return `const ${localName} = globalThis.__SVELTE_RUNTIME__[${JSON.stringify(key)}].default;`;
    },
  );

  output = output.replace(
    /import\s+['"](svelte(?:\/[^'"]+)?)['"]\s*;?/g,
    (match, moduleName) => (SIDE_EFFECT_MODULES.has(moduleName) ? '' : match),
  );

  return output;
}

function replaceLocalImports(code, file, resolveFile) {
  const pattern = /(from\s+|import\s+)(['"])(\.{1,2}\/[^'"]+)\2/g;

  return code.replace(pattern, (match, prefix, quote, specifier) => {
    const resolved = resolveFile(file.name, specifier);
    // resolveFile returns an absolute blob URL for files that succeeded and
    // throws a readable error when a local file is missing.
    return `${prefix}${quote}${resolved}${quote}`;
  });
}

async function moduleFromCode(code) {
  const blob = new Blob([code], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  try {
    const module = await import(/* @vite-ignore */ url);
    return module;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Compile a set of .svelte files. `App.svelte` is mounted by the caller.
 * Files may import each other with relative paths, e.g.
 * `import Card from './Card.svelte';`.
 *
 * Returns either `{ ok: true, App, css, modules }` or a readable compile /
 * runtime error. Nothing in here touches the DOM, so the same function is
 * also used by the lesson checks.
 */
export async function compileSvelteFiles(inputFiles) {
  const files = inputFiles.map((file) => ({
    name: file.name,
    content: String(file.content ?? ''),
  }));
  const byName = new Map(files.map((file) => [file.name, file]));

  if (!byName.has(SVELTE_MAIN_FILE)) {
    return {
      ok: false,
      error: {
        file: SVELTE_MAIN_FILE,
        message: 'App.svelte 파일이 필요해요.',
        line: null,
        column: null,
        frame: '',
        code: 'missing_main_file',
      },
    };
  }

  const compiled = new Map();

  for (const file of files) {
    try {
      const result = compile(file.content, {
        generate: 'client',
        filename: file.name,
        runes: true,
        dev: false,
        css: 'external',
      });
      compiled.set(file.name, {
        code: result.js.code,
        css: result.css?.code ?? '',
        warnings: result.warnings ?? [],
      });
    } catch (error) {
      return { ok: false, error: makeCompileError(error, file) };
    }
  }

  const dependencies = new Map();
  for (const [name, result] of compiled) {
    const deps = [];
    for (const specifier of listLocalImports(result.code)) {
      const target = normalizePath(name, specifier);
      if (!byName.has(target)) {
        return {
          ok: false,
          error: {
            file: name,
            message: `${name}에서 '${specifier}' 파일을 찾을 수 없어요.`,
            line: null,
            column: null,
            frame: '',
            code: 'missing_local_file',
          },
        };
      }
      deps.push(target);
    }
    dependencies.set(name, deps);
  }

  // Dependency-first ordering, with a cycle guard.
  const order = [];
  const visiting = new Set();
  const visited = new Set();

  function visit(name) {
    if (visited.has(name)) return true;
    if (visiting.has(name)) return false;
    visiting.add(name);
    for (const dep of dependencies.get(name) ?? []) {
      if (!visit(dep)) return false;
    }
    visiting.delete(name);
    visited.add(name);
    order.push(name);
    return true;
  }

  for (const name of byName.keys()) {
    if (!visit(name)) {
      return {
        ok: false,
        error: {
          file: name,
          message: '컴포넌트가 서로를 순환해서 불러오고 있어요. import 관계를 정리해 주세요.',
          line: null,
          column: null,
          frame: '',
          code: 'circular_import',
        },
      };
    }
  }

  const moduleUrls = new Map();
  const modules = new Map();

  try {
    for (const name of order) {
      const result = compiled.get(name);
      let code = rewriteRuntimeImports(result.code);

      code = replaceLocalImports(code, { name }, (fromName, specifier) => {
        const target = normalizePath(fromName, specifier);
        const url = moduleUrls.get(target);
        if (!url) throw new Error(`${fromName}에서 '${specifier}' 파일을 찾을 수 없어요.`);
        return url;
      });

      // Keep unmatched Svelte imports visible as a readable error rather than
      // letting the browser fail with an opaque module resolution message.
      const unresolved = code.match(/from\s+['"](svelte(?:\/[^'"]+)?)['"]/);
      if (unresolved) {
        return {
          ok: false,
          error: {
            file: name,
            message: `아직 실행할 수 없는 Svelte 모듈이에요: ${unresolved[1]}`,
            line: null,
            column: null,
            frame: '',
            code: 'unsupported_svelte_import',
          },
        };
      }

      const blob = new Blob([code], { type: 'text/javascript' });
      const url = URL.createObjectURL(blob);
      moduleUrls.set(name, url);
      try {
        const module = await import(/* @vite-ignore */ url);
        modules.set(name, module);
      } finally {
        URL.revokeObjectURL(url);
      }
    }
  } catch (error) {
    return {
      ok: false,
      error: {
        file: null,
        message: cleanMessage(error?.message ?? error),
        line: null,
        column: null,
        frame: '',
        code: 'runtime_import_error',
      },
    };
  }

  const mainModule = modules.get(SVELTE_MAIN_FILE);
  if (!mainModule?.default) {
    return {
      ok: false,
      error: {
        file: SVELTE_MAIN_FILE,
        message: 'App.svelte에서 화면 컴포넌트를 내보내지 못했어요.',
        line: null,
        column: null,
        frame: '',
        code: 'missing_default_export',
      },
    };
  }

  const warnings = [...compiled.values()].flatMap((result) => result.warnings ?? []);

  return {
    ok: true,
    App: mainModule.default,
    css: [...compiled.values()].map((result) => result.css).filter(Boolean).join('\n'),
    modules: Object.fromEntries([...modules.entries()].map(([name, module]) => [name, module])),
    warnings,
  };
}

export function compileSvelteFile(content, filename = SVELTE_MAIN_FILE) {
  return compileSvelteFiles([{ name: filename, content }]);
}
