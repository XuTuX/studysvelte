import * as client from 'svelte/internal/client';
import * as svelte from 'svelte';
import * as store from 'svelte/store';
import * as transition from 'svelte/transition';
import * as easing from 'svelte/easing';
import * as animate from 'svelte/animate';
import * as motion from 'svelte/motion';
import 'svelte/internal/init-operations';
import 'svelte/internal/disclose-version';

/**
 * Compiled Svelte modules normally import their runtime from bare module
 * specifiers such as "svelte/internal/client". We rewrite those imports in
 * the browser and hand the compiled module this object instead, so the
 * learner's code can run without a server-side bundler.
 */
const runtime = { client, svelte, store, transition, easing, animate, motion };

export function installSvelteRuntime() {
  globalThis.__SVELTE_RUNTIME__ = runtime;
  return runtime;
}

export { runtime };
