import { browser } from '$app/environment';
import { locale, waitLocale } from 'svelte-i18n';
import { getInitialLocale } from '$lib/i18n';
import '$lib/i18n';
import type { LayoutLoad } from './$types';

// This is a client-rendered static SPA. Nothing is prerendered or
// server-rendered; the static adapter emits an `index.html` fallback and the
// app boots entirely in the browser. See `vite.config.ts` for the adapter.
export const ssr = false;
export const prerender = false;

// Ensure the active locale's messages are loaded before the first render so the
// UI never flashes untranslated message keys.
export const load: LayoutLoad = async () => {
	if (browser) {
		locale.set(getInitialLocale());
	}
	await waitLocale();
};
