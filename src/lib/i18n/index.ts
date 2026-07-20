import { browser } from '$app/environment';
import { init, register, locale, waitLocale } from 'svelte-i18n';

/**
 * Internationalization (i18n) setup, powered by `svelte-i18n`.
 *
 * Adding a new language:
 *   1. Create `src/lib/i18n/locales/<code>.json` (copy `en.json` as a template).
 *   2. `register()` it below.
 *   3. Add the `<code>` to `SUPPORTED_LOCALES`.
 *
 * Message keys live in the JSON files and are looked up with the `$_` store,
 * e.g. `$_('home.title')`. Keep keys namespaced by feature (`home.*`,
 * `species.*`, `compatibility.*`) and keep every locale file in sync.
 */

export const DEFAULT_LOCALE = 'en';

/** Every locale the app ships with. `en` is the source-of-truth / fallback. */
export const SUPPORTED_LOCALES = ['en', 'es'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** LocalStorage key used to remember the user's explicit language choice. */
const LOCALE_STORAGE_KEY = 'aquora.locale';

register('en', () => import('./locales/en.json'));
register('es', () => import('./locales/es.json'));

init({
	fallbackLocale: DEFAULT_LOCALE,
	initialLocale: DEFAULT_LOCALE
});

/** Type guard: is `value` one of the supported locales? */
export function isSupportedLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Resolve the locale to boot with: a previously stored choice, otherwise the
 * browser's preferred language, otherwise the default. Safe to call on the
 * server (returns the default when `window` is unavailable).
 */
export function getInitialLocale(): Locale {
	if (!browser) return DEFAULT_LOCALE;

	const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
	if (isSupportedLocale(stored)) return stored;

	const preferred = window.navigator.language.split('-')[0];
	if (isSupportedLocale(preferred)) return preferred;

	return DEFAULT_LOCALE;
}

/** Switch the active locale and persist the choice for future visits. */
export async function setLocale(next: Locale): Promise<void> {
	if (browser) {
		window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
	}
	locale.set(next);
	await waitLocale(next);
}
