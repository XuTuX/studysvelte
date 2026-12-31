import { flushSync, mount, unmount } from 'svelte';
import { compileSvelteFiles } from './compile.js';

/**
 * Compile the files, mount the App once into a detached node, flush effects,
 * and unmount again. This catches runtime errors before a lesson is marked
 * complete. It is used only on an explicit "확인하기" click, not while typing.
 */
export async function verifySvelteFiles(files) {
  const compiled = await compileSvelteFiles(files);
  if (!compiled.ok) return compiled;

  const target = document.createElement('div');
  let instance;

  try {
    flushSync(() => {
      instance = mount(compiled.App, { target });
    });
    flushSync();
  } catch (error) {
    return {
      ok: false,
      error: {
        file: null,
        message: String(error?.message ?? error),
        line: null,
        column: null,
        frame: '',
        code: 'runtime_mount_error',
      },
    };
  } finally {
    if (instance) {
      try {
        unmount(instance);
      } catch {
        // Ignore cleanup errors from a component that failed while mounting.
      }
    }
  }

  return { ok: true, warnings: compiled.warnings ?? [] };
}
