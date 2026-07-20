import { expect, test } from '@playwright/test';

// End-to-end tests run against a production build served by `vite preview`
// (see `playwright.config.ts`). They exercise the app the way a user would.

test('home page shows the app name and links into the app', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Species', exact: true })).toBeVisible();
});

test('can navigate to the species list', async ({ page }) => {
	await page.goto('/');
	await page
		.getByRole('link', { name: /species/i })
		.first()
		.click();
	await expect(page).toHaveURL(/\/species/);
});
