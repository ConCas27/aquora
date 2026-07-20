import { describe, it, expect, beforeEach } from 'vitest';
import { flushSync } from 'svelte';
import { ThemeController, isThemeMode, DEFAULT_THEME, THEME_MODES } from './theme.svelte';

const STORAGE_KEY = 'aquora.theme';

describe('isThemeMode', () => {
	it('accepts every supported mode', () => {
		for (const mode of THEME_MODES) {
			expect(isThemeMode(mode)).toBe(true);
		}
	});

	it('rejects unknown or non-string values', () => {
		expect(isThemeMode('blue')).toBe(false);
		expect(isThemeMode(null)).toBe(false);
		expect(isThemeMode(42)).toBe(false);
	});
});

describe('ThemeController', () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	it('defaults to the system mode', () => {
		const controller = new ThemeController();
		expect(controller.mode).toBe(DEFAULT_THEME);
	});

	it('resolves explicit modes without consulting the OS', () => {
		const cleanup = $effect.root(() => {
			const controller = new ThemeController();

			controller.set('light');
			flushSync();
			expect(controller.resolved).toBe('light');

			controller.set('dark');
			flushSync();
			expect(controller.resolved).toBe('dark');
		});
		cleanup();
	});

	it('resolves the system mode to a concrete palette', () => {
		const cleanup = $effect.root(() => {
			const controller = new ThemeController();
			controller.init();
			controller.set('system');
			flushSync();
			expect(['light', 'dark']).toContain(controller.resolved);
		});
		cleanup();
	});

	it('persists the chosen mode to localStorage', () => {
		const controller = new ThemeController();
		controller.set('dark');
		expect(window.localStorage.getItem(STORAGE_KEY)).toBe('dark');
	});

	it('hydrates the mode from localStorage on init', () => {
		window.localStorage.setItem(STORAGE_KEY, 'light');
		const controller = new ThemeController();
		controller.init();
		expect(controller.mode).toBe('light');
	});

	it('falls back to the default when the stored value is invalid', () => {
		window.localStorage.setItem(STORAGE_KEY, 'nonsense');
		const controller = new ThemeController();
		controller.init();
		expect(controller.mode).toBe(DEFAULT_THEME);
	});

	it('reflects the resolved theme onto the document element', () => {
		const cleanup = $effect.root(() => {
			const controller = new ThemeController();
			controller.set('dark');
			controller.apply();
			flushSync();
			expect(document.documentElement.classList.contains('dark')).toBe(true);
			expect(document.documentElement.dataset.theme).toBe('dark');

			controller.set('light');
			controller.apply();
			flushSync();
			expect(document.documentElement.classList.contains('dark')).toBe(false);
			expect(document.documentElement.dataset.theme).toBe('light');
		});
		cleanup();
	});
});
