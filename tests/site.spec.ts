import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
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
      const { violations } = await new AxeBuilder({ page }).analyze();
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

test('the home board books a room, and undo removes it', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Book room' }).click();
  await expect(page.getByText('Enter what the meeting is about')).toBeVisible();
  await page.getByLabel('What for').fill('Retro');
  await page.getByRole('combobox', { name: 'Room' }).click();
  await page.getByRole('option', { name: 'Terrace' }).click();
  await page.getByRole('combobox', { name: 'Starts at' }).fill('16');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Book room' }).click();
  const row = page.getByRole('listitem').filter({ hasText: 'Retro' });
  await expect(row).toContainText('16:00');
  await expect(row).toContainText('Terrace');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(row).toHaveCount(0);
  await page.getByRole('button', { name: 'Change Design review' }).click();
  await page.getByRole('menuitem', { name: 'Move to tomorrow' }).click();
  await page.getByRole('tab', { name: 'Tomorrow' }).click();
  await expect(page.getByRole('listitem').filter({ hasText: 'Design review' })).toBeVisible();
});

test('search opens a page, and the color mode is remembered', async ({ page }) => {
  await page.goto('/start/', { waitUntil: 'networkidle' });
  await page.keyboard.press('/');
  await page.keyboard.type('tooltip');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/market/tooltip/');
  await page.getByRole('button', { name: 'Switch between light and dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-mk-mode', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-mk-mode', 'dark');
});

test('the phone menu reaches every section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Tokens' }).click();
  await expect(page).toHaveURL('/theming/tokens/');
});

test('copy puts the whole example on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/market/select/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Copy' }).first().click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("import { Select } from '@monok-ui/react';");
  expect(text).toContain('export default function SelectBasic()');
});

test('the chosen platform follows you to the next page', async ({ page }) => {
  await page.goto('/market/select/', { waitUntil: 'networkidle' });
  await page.getByRole('combobox', { name: 'Platform' }).click();
  await page.getByRole('option', { name: 'Vue', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.locator('.variant[data-only="vue"]').first()).toContainText("from '@monok-ui/vue'");
  await page.goto('/market/dialog/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.getByRole('combobox', { name: 'Platform' })).toContainText('Vue');
  await expect(page.locator('.variant[data-only="vue"]').first()).toContainText("from '@monok-ui/vue'");
});

test('the chosen design style switches live demos and follows you across pages', async ({ page }) => {
  await page.goto('/market/player-card/', { waitUntil: 'networkidle' });
  const stage = page.locator('[data-design-stage]').first();
  await expect(stage).toHaveAttribute('data-mk-design', 'solid');

  await page.getByRole('combobox', { name: 'Design style' }).click();
  await page.getByRole('option', { name: 'Liquid Glass', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-site-design', 'glass');
  await expect(stage).toHaveAttribute('data-mk-design', 'glass');

  await page.getByRole('combobox', { name: 'Design style' }).click();
  await page.getByRole('option', { name: 'Nocturne', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-site-design', 'nocturne');
  await expect(stage).toHaveAttribute('data-mk-design', 'nocturne');

  // Persists across navigation, and shows a clear fallback notice on components Nocturne does not style yet.
  await page.goto('/market/tooltip/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-site-design', 'nocturne');
  await expect(page.getByText('Nocturne does not style Tooltip yet.')).toBeVisible();
  await expect(page.locator('[data-design-stage]').first()).toHaveAttribute('data-mk-design', 'solid');

  // Switching to Liquid Glass isolates the demo stage from Sculpted Solid (no ancestor data-mk-design="solid" bleed).
  await page.goto('/market/tab-bar/?platform=vue&design=glass', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).not.toHaveAttribute('data-mk-design');
  const activeTab = page.locator('.variant[data-only="vue"] [data-scope="tab-bar"][data-part="tab"][aria-current="page"]');
  const activeBg = await activeTab.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(activeBg).not.toBe('rgb(235, 244, 255)');

  // HTML (WC) iframe adopts the Liquid Glass gradient backdrop.
  await page.goto('/market/tooltip/?platform=wc&design=glass', { waitUntil: 'networkidle' });
  const wcFrame = page.locator('.variant[data-only="wc"] iframe').first().contentFrame();
  await expect
    .poll(() => wcFrame.locator('body').evaluate((el) => getComputedStyle(el).backgroundImage))
    .toContain('linear-gradient');

  // Angular Waveform host fills its stage container instead of collapsing to 0px.
  await page.goto('/market/waveform/?platform=angular&design=solid', { waitUntil: 'networkidle' });
  const waveformRoot = page.locator('.variant[data-only="angular"] [data-scope="waveform"][data-part="root"]').first();
  await expect(waveformRoot).toBeVisible();
  const waveformBox = await waveformRoot.boundingBox();
  expect(waveformBox?.width ?? 0).toBeGreaterThanOrEqual(300);
});

test('forms submit real values', async ({ page }) => {
  await page.goto('/start/forms/', { waitUntil: 'networkidle' });
  const form = page.locator('[data-example="forms/native"][data-only="react"] form');
  await expect(form.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  await expect
    .poll(() => form.evaluate((el) => Object.keys(el).some((key) => key.startsWith('__reactProps'))))
    .toBe(true);
  await form.getByLabel('Name').fill('Ada');
  await form.getByText('I read the help page').click();
  await form.getByRole('button', { name: 'Send' }).click();
  await expect(form.locator('output')).toContainText('"topic": "bug"');

  const hook = page.locator('[data-example="forms/hook"][data-only="react"] form');
  await hook.scrollIntoViewIfNeeded();
  await expect(hook.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  await expect
    .poll(() => hook.evaluate((el) => Object.keys(el).some((key) => key.startsWith('__reactProps'))))
    .toBe(true);
  await hook.getByRole('button', { name: 'Join' }).click();
  await expect(hook.getByText('Choose a team')).toBeVisible();
  await expect(hook.getByLabel('Email')).toBeFocused();
});

test('the unified market searches and filters all 66 components', async ({ page }) => {
  await page.goto('/market/', { waitUntil: 'networkidle' });
  const status = page.locator('.market-head [role="status"]');
  await expect(status).toHaveText(`${components.length} components`);
  await page.keyboard.press('/');
  await page.keyboard.type('playr card');
  await expect(page.locator('.market-card h2').first()).toHaveText('PlayerCard');
  await expect(page).toHaveURL('/market/?q=playr+card');
  await page.reload();
  await expect(status).toHaveText('1 component');
  await expect(page.locator('.market-card h2').first()).toHaveText('PlayerCard');

  await page.getByRole('button', { name: 'Clear all' }).click();
  await page.getByRole('button', { name: /Nocturne/ }).click();
  await expect(status).toHaveText('5 components');
  await expect(page.locator('html')).toHaveAttribute('data-site-design', 'nocturne');
});

test('a filter that does not exist any more is ignored, and the menu keeps its search', async ({ page }) => {
  await page.goto('/market/?category=gone', { waitUntil: 'networkidle' });
  await expect(page.locator('.market-card')).toHaveCount(components.length);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('header').getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('dialog').getByRole('combobox', { name: 'Search the docs' })).toBeVisible();
});

test('old addresses still work', async ({ page }) => {
  for (const [from, to] of [
    ['/quick-start/react/', '/start/?platform=react'],
    ['/reference/core-etag/', '/advanced/'],
    ['/quick-start/vue/', '/start/?platform=vue'],
    ['/marketplace/website/', '/market/'],
    ['/components/', '/market/'],
    ['/components/button/', '/market/button/'],
    ['/components/tooltip/', '/market/tooltip/'],
    ['/market/about/', '/market/'],
    ['/market/nocturne/', '/theming/'],
  ] as const) {
    await page.goto(from);
    await expect(page).toHaveURL(to);
  }
});

test('lists exactly the components that have a page', () => {
  expect(components).toHaveLength(66);
});
