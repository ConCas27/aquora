import { browser } from '$app/environment';

/**
 * Centralized light/dark theme management for the app.
 *
 * @remarks
 * The single source of truth for the active color scheme. A user picks one of
 * three {@link ThemeMode}s; `system` defers to the OS preference, which the
 * controller tracks live via `matchMedia`. The chosen mode is persisted to
 * `localStorage` and re-applied on the next visit.
 *
 * Applying a theme means toggling the `dark` class (and a `data-theme`
 * attribute) on `<html>`. Tailwind's `dark:` variant is wired to that class in
 * `src/routes/layout.css`, so every `dark:` utility in the app reacts to it.
 *
 * The exported {@link theme} singleton is rune-backed reactive state: read
 * `theme.mode` / `theme.resolved` in components and effects and they update
 * automatically.
 *
 * A tiny inline script in `src/app.html` applies the stored theme before first
 * paint to avoid a flash of the wrong palette; it must stay in sync with
 * {@link THEME_STORAGE_KEY} and the resolution logic here.
 *
 * @packageDocumentation
 */

/** The theme modes a user can choose. `system` follows the OS preference. */
export const THEME_MODES = ['light', 'dark', 'system'] as const;

/** A theme mode the user can select. */
export type ThemeMode = (typeof THEME_MODES)[number];

/** A concrete palette actually applied to the document (never `system`). */
export type ResolvedTheme = 'light' | 'dark';

/** The default mode used when the user has expressed no preference. */
export const DEFAULT_THEME: ThemeMode = 'system';

/**
 * `localStorage` key used to remember the user's explicit theme choice.
 *
 * @remarks
 * Duplicated verbatim by the pre-paint script in `src/app.html`; keep both in
 * sync.
 */
const THEME_STORAGE_KEY = 'aquora.theme';

/** Media query that reports whether the OS currently prefers a dark palette. */
const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * Type guard narrowing an arbitrary value to a supported {@link ThemeMode}.
 *
 * @param value - The value to test (e.g. a stored string).
 * @returns `true` if `value` is one of {@link THEME_MODES}.
 */
export function isThemeMode(value: unknown): value is ThemeMode {
	return typeof value === 'string' && (THEME_MODES as readonly string[]).includes(value);
}

/**
 * Reactive controller owning the app's theme.
 *
 * @remarks
 * Not intended to be instantiated by callers — use the shared {@link theme}
 * singleton. Exported only so its type can be referenced.
 */
export class ThemeController {
	/** The mode the user has selected. */
	mode = $state<ThemeMode>(DEFAULT_THEME);

	/** Whether the OS currently prefers a dark palette (tracked live). */
	#prefersDark = $state(false);

	/** The concrete palette in effect right now, resolving `system`. */
	resolved: ResolvedTheme = $derived(
		this.mode === 'system' ? (this.#prefersDark ? 'dark' : 'light') : this.mode
	);

	/**
	 * Hydrates the controller from `localStorage` and starts tracking the OS
	 * preference. Safe (and a no-op) outside the browser; call once on startup.
	 */
	init(): void {
		if (!browser) return;

		const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
		this.mode = isThemeMode(stored) ? stored : DEFAULT_THEME;

		const query = window.matchMedia(DARK_QUERY);
		this.#prefersDark = query.matches;
		query.addEventListener('change', (event) => {
			this.#prefersDark = event.matches;
		});
	}

	/**
	 * Switches to a new mode and persists it for future visits.
	 *
	 * @param next - The theme mode to activate.
	 */
	set(next: ThemeMode): void {
		this.mode = next;
		if (browser) window.localStorage.setItem(THEME_STORAGE_KEY, next);
	}

	/**
	 * Reflects the {@link resolved} theme onto `<html>` (the `dark` class and a
	 * `data-theme` attribute).
	 *
	 * @remarks
	 * Reads {@link resolved} reactively, so calling it from within an `$effect`
	 * re-applies the theme whenever the mode or OS preference changes.
	 */
	apply(): void {
		if (!browser) return;
		const root = document.documentElement;
		root.classList.toggle('dark', this.resolved === 'dark');
		root.dataset.theme = this.resolved;
	}
}

/** The app-wide theme controller. Import this rather than constructing one. */
export const theme = new ThemeController();
