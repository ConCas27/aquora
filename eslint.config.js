import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import checkFile from 'eslint-plugin-check-file';
import svelte from 'eslint-plugin-svelte';
import tsdoc from 'eslint-plugin-tsdoc';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		// Enforce valid TSDoc syntax in doc comments across all TypeScript and
		// Svelte source. See docs/CONVENTIONS.md for the documentation standard.
		files: ['**/*.ts', '**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		plugins: { tsdoc },
		rules: {
			'tsdoc/syntax': 'warn'
		}
	},
	{
		// Enforce the file/folder naming convention. See docs/CONVENTIONS.md
		// ("Files & naming"). SvelteKit's own route files (`+page.ts`, `[slug]`,
		// …) are framework-mandated and deliberately left unchecked.
		plugins: { 'check-file': checkFile },
		rules: {
			'check-file/filename-naming-convention': [
				'error',
				{
					// App modules: kebab-case. `ignoreMiddleExtensions` lets role
					// suffixes like `.seed`, `.spec`, `.e2e` through (only the base
					// name is checked).
					'src/lib/**/*.{ts,js}': 'KEBAB_CASE',
					'e2e/**/*.{ts,js}': 'KEBAB_CASE',
					// Svelte components: PascalCase.
					'src/lib/**/*.svelte': 'PASCAL_CASE'
				},
				{ ignoreMiddleExtensions: true }
			],
			'check-file/folder-naming-convention': [
				'error',
				{
					// Directories under $lib are kebab-case (e.g. `components/layout`).
					'src/lib/**/': 'KEBAB_CASE'
				}
			]
		}
	},
	{
		// Override or add rule settings here, such as:
		// 'svelte/button-has-type': 'error'
		rules: {}
	}
);
