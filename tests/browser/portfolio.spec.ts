import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Synthetic activity is isolated to browser route fixtures; never shipped as public data.
function fixture(kind: 'ready' | 'stale' = 'ready', total = 2) {
  const start = Date.parse('2025-11-15T00:00:00Z');
  return { kind, snapshot: { username: 'd-Lucx', from: '2025-11-15', to: '2026-11-14', fetchedAt: '2026-11-14T17:00:00Z', total, days: Array.from({ length: 365 }, (_, i) => ({ date: new Date(start + i * 86400000).toISOString().slice(0, 10), count: i === 364 ? total : 0, level: i === 364 && total ? 1 : 0 })) } };
}
test.beforeEach(async ({ page }) => { await page.route('**/api/contributions', route => route.fulfill({ json: { kind: 'unavailable', reason: 'not-configured' } })); });

test('gallery search and filters stay keyboard-accessible and hide the excluded work', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('[data-project]');
  await expect(cards).toHaveCount(33);
  for (const id of ['gray-code', 'dice-game', '8086-calculator', 'yongbao', 'mlbb-pick-ban', 'mlbb-tournament']) await expect(page.locator('[data-project="' + id + '"]')).toHaveCount(0);
  const hardware = page.getByRole('button', { name: 'Hardware', exact: true });
  await hardware.focus(); await page.keyboard.press('Enter');
  await expect(hardware).toBeFocused();
  await expect(hardware).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#project-tagum-city-3d')).toBeHidden();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByRole('searchbox').fill('Tagum City 3D');
  await expect(page.locator('#count')).toHaveText('1 project');
  await page.locator('#project-tagum-city-3d summary').press('Enter');
  await expect(page.locator('#project-tagum-city-3d img')).toBeVisible();
  for (const link of await page.locator('#project-tagum-city-3d .project-external').all()) await expect(link).toHaveAttribute('target','_blank');
});

test('server HTML retains all projects with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false }); const page = await context.newPage();
  await page.goto(baseURL!); await expect(page.locator('[data-project]')).toHaveCount(33);
  await expect(page.getByRole('link', { name: 'Email me' })).toBeVisible(); await context.close();
});

test('both Para screenshots are retained', async ({ page }) => {
  await page.goto('/#project-para');
  await expect(page.locator('#project-para details')).toHaveAttribute('open', '');
  const shots = page.locator('#project-para img');
  await expect(shots).toHaveCount(2);
  for (const image of await shots.all()) { await image.scrollIntoViewIfNeeded(); await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(908); }
});
test('calendar presents real-date details, zero and stale states without page overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const [kind, total] of [['ready', 2], ['ready', 0], ['stale', 2]] as const) {
    await page.route('**/api/contributions', route => route.fulfill({ json: fixture(kind, total) }));
    await page.goto('/activity'); await expect(page.locator('[data-calendar-state]')).toHaveAttribute('data-calendar-state', kind);
    await expect(page.getByRole('heading', { name: `${total} contributions`, exact: true })).toBeVisible();
    if (!total) await expect(page.getByText('GitHub reported no contributions')).toBeVisible();
    if (kind === 'stale') await expect(page.getByText('Stale cached data', { exact: true })).toBeVisible();
    await page.locator('.daily-details summary').click(); await expect(page.locator('.daily-details tbody tr')).toHaveCount(365);
    const region = page.getByRole('region', { name: /Contribution calendar;/ }); await region.focus(); await expect(region).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
test('calendar loading and upstream errors retain profile and contact actions', async ({ page }) => {
  await page.route('**/api/contributions', async route => { await new Promise(resolve => setTimeout(resolve, 500)); await route.fulfill({ status: 429, body: 'Rate limited' }); });
  await page.goto('/activity'); await expect(page.getByText('Loading GitHub contribution activity…')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Activity isn’t available right now.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View GitHub profile' })).toHaveAttribute('href', 'https://github.com/d-Lucx');
  await expect(page.getByRole('link', { name: 'Back to portfolio' })).toBeVisible();
});
test('motion respects manual pause and live reduced-motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.goto('/');
  await page.getByRole('button', { name: 'Pause motion' }).click();
  await expect(page.locator('html')).toHaveClass('no-motion');
  await page.getByRole('button', { name: 'Resume motion' }).click();
  await expect(page.locator('html')).not.toHaveClass('no-motion');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.getByRole('button', { name: 'Pause motion' })).toBeHidden();
  await expect(page.locator('html')).toHaveClass('no-motion');
});
for (const width of [320, 390, 768, 820, 1024, 1440]) {
  test(`images load and content stays inside the viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}`).toBe(true);
    const images = page.locator('img'); for (const image of await images.all()) { await image.scrollIntoViewIfNeeded(); await expect(image).toHaveJSProperty('complete', true); expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0); }
    await page.screenshot({ path: `.verification/screenshots/portfolio-${width}.png`, fullPage: true });
  });
}
test('WCAG automated checks cover page and expanded activity details', async ({ page }) => {
  await page.route('**/api/contributions', route => route.fulfill({ json: fixture() })); await page.goto('/activity');
  await page.locator('.daily-details summary').click();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
});
test('unavailable calendar also maintains accessible text contrast', async ({ page }) => {
  await page.goto('/activity'); await expect(page.locator('.calendar-unavailable')).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()).violations).toEqual([]);
});
