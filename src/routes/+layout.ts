import { browser } from '$app/environment';
import { locale, waitLocale } from 'svelte-i18n';
import { getInitialLocale } from '$lib/i18n';
import '$lib/i18n';
import type { LayoutLoad } from './$types';

/**
 * Disables server-side rendering: this is a client-rendered static SPA. The
 * static adapter emits an `index.html` fallback and the app boots entirely in
 * the browser. See `vite.config.ts` for the adapter.
 */
export const ssr = false;

/** Disables prerendering; every route is rendered on the client at runtime. */
export const prerender = false;

/**
 * Root layout load. Selects the initial locale and waits for its messages so
 * the UI never flashes untranslated message keys on first render.
 */
export const load: LayoutLoad = async () => {
	if (browser) {
		locale.set(getInitialLocale());
	}
	await waitLocale();
};
