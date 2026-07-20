import { browser } from '$app/environment';
import { init, register, locale, waitLocale } from 'svelte-i18n';

/**
 * Internationalization (i18n) setup, powered by `svelte-i18n`.
 *
 * @remarks
 * Message keys live in the per-locale JSON files under `./locales` and are
 * looked up with the `$_` store, e.g. `$_('home.title')`. Keep keys namespaced
 * by feature (`home.*`, `species.*`, `compatibility.*`) and keep every locale
 * file in sync.
 *
 * To add a new language:
 *
 * 1. Create `src/lib/i18n/locales/<code>.json` (copy `en.json` as a template).
 * 2. `register()` it below.
 * 3. Add `<code>` to {@link SUPPORTED_LOCALES}.
 *
 * @packageDocumentation
 */

/** The default and fallback locale; also the source-of-truth for message keys. */
export const DEFAULT_LOCALE = 'en';

/** Every locale the app ships with. `en` is the source-of-truth / fallback. */
export const SUPPORTED_LOCALES = ['en', 'es'] as const;

/** A locale code the app supports. */
export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** `localStorage` key used to remember the user's explicit language choice. */
const LOCALE_STORAGE_KEY = 'aquora.locale';

register('en', () => import('./locales/en.json'));
register('es', () => import('./locales/es.json'));

init({
	fallbackLocale: DEFAULT_LOCALE,
	initialLocale: DEFAULT_LOCALE
});

/**
 * Type guard narrowing an arbitrary value to a supported {@link Locale}.
 *
 * @param value - The value to test (e.g. a stored string or browser language).
 * @returns `true` if `value` is one of {@link SUPPORTED_LOCALES}.
 */
export function isSupportedLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Resolves the locale the app should boot with.
 *
 * @remarks
 * Resolution order: a previously stored user choice, then the browser's
 * preferred language, then {@link DEFAULT_LOCALE}. Safe to call on the server —
 * it returns the default when `window` is unavailable.
 *
 * @returns The best supported locale for the current visitor.
 */
export function getInitialLocale(): Locale {
	if (!browser) return DEFAULT_LOCALE;

	const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
	if (isSupportedLocale(stored)) return stored;

	const preferred = window.navigator.language.split('-')[0];
	if (isSupportedLocale(preferred)) return preferred;

	return DEFAULT_LOCALE;
}

/**
 * Switches the active locale and persists the choice for future visits.
 *
 * @param next - The locale to activate.
 * @returns A promise that resolves once the locale's messages are loaded, so
 * callers can await it before rendering translated content.
 */
export async function setLocale(next: Locale): Promise<void> {
	if (browser) {
		window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
	}
	locale.set(next);
	await waitLocale(next);
}
