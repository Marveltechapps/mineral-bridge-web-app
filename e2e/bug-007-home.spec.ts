import { test, expect } from '@playwright/test';

const SAMPLE_TEXTS = [
  'Project structure example',
  'View sample items',
  'Sample items',
  'Samples',
];

test.describe('BUG-007 home @bugfix @web', () => {
  test('BUG-007: GET / shows the real home heading/landmark, none of the sample link texts, and no console errors', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(String(err)));

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Real guest landing is the public Home screen inside MineralBridgeApp, served at /.
    await expect(page.getByText(/Buy and sell minerals|Welcome to Mineral Bridge|WELCOME BACK/i).first()).toBeVisible({
      timeout: 30_000,
    });

    for (const t of SAMPLE_TEXTS) {
      await expect(page.getByText(t, { exact: false })).toHaveCount(0);
    }
    expect(errors, `console/page errors: ${errors.join('; ')}`).toEqual([]);
  });

  test('BUG-007: opening / stays on / and shows the public homepage, also after a refresh', async ({ page }) => {
    // Guests and signed-in users both start on the Home screen; / is never redirected to sign-in or Buy.
    for (const open of [() => page.goto('/'), () => page.reload()]) {
      await open();
      await page.waitForLoadState('networkidle');
      expect(new URL(page.url()).pathname).toBe('/');
      await expect(page.getByText('Project structure example')).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Mineral Bridge home' })).toBeVisible({ timeout: 30_000 });
      await expect(page.getByText('Welcome to Mineral Bridge').first()).toBeVisible();
      await expect(page.getByRole('button', { name: 'Send verification code' })).toHaveCount(0);
    }
  });

  test('BUG-007: the old /app entry redirects to /', async ({ page }) => {
    await page.goto('/app');
    expect(new URL(page.url()).pathname).toBe('/');
    await expect(page.getByRole('button', { name: 'Mineral Bridge home' })).toBeVisible({ timeout: 30_000 });
  });

  test('BUG-007: every removed sample route returns 404 or redirects to /', async ({ page }) => {
    const res = await page.goto('/samples');
    const status = res?.status() ?? 0;
    const url = page.url();
    const redirectedHome = /\/($|\?|#)|\/app/.test(new URL(url).pathname);
    expect(status === 404 || redirectedHome).toBeTruthy();
    await expect(page.getByText('Sample items')).toHaveCount(0);
  });
});

test.describe('smoke @bugfix @web', () => {
  test('home renders', async ({ page }) => {
    // Was test.fail() until BUG-007; now must pass.
    await page.goto('/');
    await expect(
      page.getByText(/Buy and sell minerals|Welcome to Mineral Bridge|WELCOME BACK|Create account/i).first(),
    ).toBeVisible({ timeout: 30_000 });
  });
});
