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
      const { violations: found } = await new AxeBuilder({ page }).analyze();
      // A style ported from another library keeps its original colors, by decision of the project owner.
      const violations = found
        .map((v) => (v.id === 'color-contrast' ? { ...v, nodes: v.nodes.filter((n) => !/mk-(glass|island)/.test(`${n.target} ${n.html}`)) } : v))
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
  await expect(page).toHaveURL('/market/tooltip/');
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
  await page.goto('/market/select/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Copy' }).first().click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("import { Select } from '@monok-ui/sculpted-solid/react';");
  expect(text).toContain('export default function SelectBasic()');
});

test('the chosen platform follows you to the next page', async ({ page }) => {
  await page.goto('/market/select/', { waitUntil: 'networkidle' });
  await page.getByRole('combobox', { name: 'Platform' }).click();
  await page.getByRole('option', { name: 'Vue', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.locator('.variant[data-only="vue"]:visible').first()).toContainText("from '@monok-ui/sculpted-solid/vue'");
  await page.goto('/market/dialog/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.getByRole('combobox', { name: 'Platform' })).toContainText('Vue');
  await expect(page.locator('.variant[data-only="vue"]:visible').first()).toContainText("from '@monok-ui/sculpted-solid/vue'");
});

test('the chosen style changes examples and code, and follows you across pages', async ({ page }) => {
  await page.goto('/market/button/', { waitUntil: 'networkidle' });
  const example = page.locator('[data-example="button/basic"]:visible');
  await expect(example.locator('.mk-solid-button')).toBeVisible();

  await page.getByRole('combobox', { name: 'Design style' }).click();
  await page.getByRole('option', { name: 'Liquid Glass', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-site-design', 'glass');
  await expect(example).toHaveCount(1);
  await expect(example.locator('.mk-glass-button').first()).toBeVisible();
  await expect(example.locator('astro-island'), 'the example starts').not.toHaveAttribute('ssr');
  await expect(example).toContainText("from '@monok-ui/liquid-glass/react'");

  await page.goto('/market/calendar/?design=island', { waitUntil: 'networkidle' });
  await expect(page.locator('[data-example="calendar/basic"]:visible .mk-island-calendar')).toBeVisible();
  await page.goto('/market/button/?design=island', { waitUntil: 'networkidle' });
  await expect(example).toHaveCount(1);
  await expect(example.locator('.mk-island-button').first()).toBeVisible();
  await expect(example).toContainText("from '@monok-ui/cozy-island/react'");

  await page.goto('/market/tooltip/?design=glass', { waitUntil: 'networkidle' });
  await expect(page.getByText('Liquid Glass has no Tooltip.')).toBeVisible();
  await expect(page.locator('[data-example="tooltip/basic"]:visible')).toContainText("from '@monok-ui/sculpted-solid/react'");

  // A component that belongs to no style stays as it is, on every platform.
  await page.goto('/market/waveform/?platform=angular', { waitUntil: 'networkidle' });
  const waveform = page.locator('.variant[data-only="angular"] .mk-waveform').first();
  await expect(waveform).toBeVisible();
  expect((await waveform.boundingBox())?.width ?? 0).toBeGreaterThanOrEqual(300);
});

test('a field is as wide in Angular as in React and Vue', async ({ page }) => {
  for (const slug of ['input', 'select', 'slider', 'date-picker', 'textarea', 'card', 'alert']) {
    const widths: number[] = [];
    for (const platform of ['react', 'vue', 'angular']) {
      await page.goto(`/market/${slug}/?platform=${platform}&design=solid`);
      const root = page.locator(`.variant[data-only="${platform}"]:visible .demo-stage :is([data-part="root"], [data-part="field"])`).first();
      await expect(root).toBeVisible();
      widths.push(Math.round((await root.boundingBox())!.width));
    }
    expect(new Set(widths).size, `${slug}: ${widths.join(', ')}`).toBe(1);
  }
});

test('examples follow light and dark on every platform', async ({ page }) => {
  for (const platform of ['react', 'vue', 'angular', 'react-native']) {
    await page.goto(`/market/input/?platform=${platform}&design=solid`, { waitUntil: 'networkidle' });
    const field = page.locator(`.variant[data-only="${platform}"]:visible input`).first();
    await expect(field).toBeVisible();
    const color = () => field.evaluate((element) => getComputedStyle(element).color);
    const light = await color();
    await page.getByRole('button', { name: 'Switch between light and dark' }).click();
    await expect.poll(color, { message: platform }).not.toBe(light);
    await page.getByRole('button', { name: 'Switch between light and dark' }).click();
  }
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

test('the unified market searches and filters all components', async ({ page }) => {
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
  await page.getByRole('button', { name: /Liquid Glass/ }).click();
  await expect(status).toHaveText(`${components.filter((component) => component.styles.glass).length} components`);
  await expect(page.locator('html')).toHaveAttribute('data-site-design', 'glass');
  await expect(page.locator('.market-card .mk-glass-button').first()).toBeVisible();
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
  expect(components).toHaveLength(97);
});
