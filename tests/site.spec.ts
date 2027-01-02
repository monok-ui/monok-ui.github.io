import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { designs } from '../src/lib/designs';
import { components, sections } from '../src/lib/site';

const urls = ['/', ...sections.flatMap((section) => section.items.map((item) => item.href))];

for (const url of urls) {
  test(`${url} is accessible, fits a phone and logs no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const mode of ['light', 'dark'] as const) {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.emulateMedia({ colorScheme: mode });
      await page.goto(url, { waitUntil: 'networkidle' });
      const { violations: found } = await new AxeBuilder({ page }).analyze();
      // A style ported from another library keeps its original colors, by decision of the project owner.
      // Children of a port's element (such as `<bdi>` inside a badge) do not carry a class of their own.
      const selectors = found.filter((v) => v.id === 'color-contrast').flatMap((v) => v.nodes.map((n) => n.target.join(' ')));
      const inPort = new Set(
        await page.evaluate(
          (sels) => sels.filter((sel) => [...document.querySelectorAll(sel)].some((el) => el.closest('.mk-island, .mk-glass'))),
          selectors
        )
      );
      const violations = found
        .map((v) => (v.id === 'color-contrast' ? { ...v, nodes: v.nodes.filter((n) => !inPort.has(n.target.join(' '))) } : v))
        .filter((v) => v.nodes.length > 0);
      expect(violations.map((v) => `${mode} ${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    }

    const spills = await page.evaluate(() =>
      [...document.querySelectorAll('.demo-stage')].filter((stage) => {
        const edge = stage.getBoundingClientRect().right - parseFloat(getComputedStyle(stage).paddingRight);
        return [...stage.querySelectorAll('[data-part="root"], [data-part="field"]')].some((part) => {
          const { width, right } = part.getBoundingClientRect();
          return width > 0 && right > edge + 1;
        });
      }).length
    );
    expect(spills, 'demos wider than their stage').toBe(0);

    for (const width of [360, 768]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test('the wall on the home page answers the mouse, and its motion can be paused', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('.wall[data-ready]')).toBeVisible();
  const link = page.locator('.wall').getByRole('link', { name: 'Browse the market' });
  await link.hover();
  await expect.poll(() => link.evaluate((element) => Number(element.style.getPropertyValue('--press')))).toBeGreaterThan(0.9);
  await page.getByRole('button', { name: 'Pause motion' }).click();
  await expect(page.getByRole('button', { name: 'Resume motion' })).toBeVisible();
  await link.click();
  await expect(page).toHaveURL('/market/');
});

test('search opens a page, and the color mode is remembered', async ({ page }) => {
  await page.goto('/start/', { waitUntil: 'networkidle' });
  await page.keyboard.press('/');
  await page.keyboard.type('tooltip');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/(cozy-island|liquid-glass)\/tooltip\/$/);
  await page.goto('/start/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Switch between light and dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-mk-mode', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-mk-mode', 'dark');
});

test('the phone menu reaches every section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/start/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Tokens' }).click();
  await expect(page).toHaveURL('/theming/tokens/');
});

test('copy puts the whole example on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/market/player-card/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Copy/ }).first().click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("from '@monok-ui/player-card/react'");
});

test('the chosen platform follows you to the next page on feature components', async ({ page }) => {
  await page.goto('/market/waveform/', { waitUntil: 'networkidle' });
  await page.getByRole('combobox', { name: 'Platform' }).click();
  await page.getByRole('option', { name: 'Vue', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.locator('.variant[data-only="vue"]:visible').first()).toContainText("from '@monok-ui/waveform/vue'");
  await page.goto('/market/track-list/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.locator('.variant[data-only="vue"]:visible').first()).toContainText("from '@monok-ui/track-list/vue'");
});

test('every component has a working example in each of its styles', async ({ page }) => {
  await page.goto('/cozy-island/button/', { waitUntil: 'networkidle' });
  await expect(page.locator('.ci-live .mk-island-button').first()).toBeVisible();
  await expect(page.locator('main')).toContainText("from '@monok-ui/cozy-island/react'");
  await page.goto('/liquid-glass/button/', { waitUntil: 'networkidle' });
  await expect(page.locator('.lg-live .mk-glass-button').first()).toBeVisible();
});

test('Cozy Island turns to night, filters its cards and finds a component', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/cozy-island/', { waitUntil: 'networkidle' });
  const cards = page.locator('.ci-card:visible');
  await expect(cards).toHaveCount(components.filter(({ styles }) => styles.island).length);
  await page.getByRole('button', { name: 'Chat', exact: true }).click();
  await expect(cards).toHaveCount(components.filter(({ styles, category }) => styles.island && category === 'chat').length);

  await page.getByRole('switch', { name: 'Daylight' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.ci-scene .ci-dark')).toBeVisible();

  await page.getByRole('combobox', { name: 'Find a component' }).fill('calen');
  await page.getByRole('option', { name: 'Calendar' }).click();
  await expect(page).toHaveURL('/cozy-island/calendar/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('forms submit real values', async ({ page }) => {
  await page.goto('/start/forms/', { waitUntil: 'networkidle' });
  const form = page.locator('[data-example="forms/native"][data-only="react"]:visible form');
  await expect(form.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  await expect
    .poll(() => form.evaluate((el) => Object.keys(el).some((key) => key.startsWith('__reactProps'))))
    .toBe(true);
  await form.getByLabel('Name').fill('Ada');
  await form.getByText('I read the help page').click();
  await form.getByRole('button', { name: 'Send' }).click();
  await expect(form.locator('output')).toContainText('"topic": "bug"');

  const hook = page.locator('[data-example="forms/hook"][data-only="react"]:visible form');
  await hook.scrollIntoViewIfNeeded();
  await expect(hook.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  await expect
    .poll(() => hook.evaluate((el) => Object.keys(el).some((key) => key.startsWith('__reactProps'))))
    .toBe(true);
  await hook.getByRole('button', { name: 'Join' }).click();
  await expect(hook.getByText('Choose a team')).toBeVisible();
  await expect(hook.getByLabel('Email')).toBeFocused();
});

test('the market shows every style, and its search looks in all of them', async ({ page }) => {
  await page.goto('/market/', { waitUntil: 'networkidle' });
  for (const { name, home } of designs) await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', home);
  // What stands on a poster can be used and does not follow the link around it.
  await page.getByRole('switch', { name: 'Sunny' }).click();
  await expect(page.getByRole('switch', { name: 'Sunny' })).not.toBeChecked();
  await expect(page).toHaveURL('/market/');

  await page.keyboard.press('/');
  await page.keyboard.type('buton');
  const hits = page.locator('.mk-hit');
  await expect(hits.filter({ hasText: 'Liquid Glass' }).first()).toHaveAttribute('href', '/liquid-glass/button/');
  await expect(hits.filter({ hasText: 'Cozy Island' }).first()).toHaveAttribute('href', '/cozy-island/button/');
  await expect(page).toHaveURL('/market/?q=buton');
  await page.reload();
  await expect(hits.first()).toBeVisible();
  await page.getByRole('button', { name: 'Clear the search' }).click();
  await expect(hits).toHaveCount(0);
  await page.locator('.mk-poster-island').click({ position: { x: 300, y: 300 } });
  await expect(page).toHaveURL('/cozy-island/');
});

test('old addresses still work', async ({ page }) => {
  for (const [from, to] of [
    ['/quick-start/react/', '/start/?platform=react'],
    ['/reference/core-etag/', '/advanced/'],
    ['/quick-start/vue/', '/start/?platform=vue'],
    ['/marketplace/website/', '/market/'],
    ['/components/', '/market/'],
    ['/components/button/', '/cozy-island/button/'],
    ['/market/tooltip/', '/cozy-island/tooltip/'],
    ['/market/slider/', '/liquid-glass/slider/'],
    ['/market/about/', '/market/'],
    ['/market/nocturne/', '/theming/'],
    ['/market/popover/', '/market/'],
  ] as const) {
    await page.goto(from);
    await expect(page).toHaveURL(to);
  }
});

test('lists exactly the components that have a page', () => {
  expect(components).toHaveLength(73);
});
