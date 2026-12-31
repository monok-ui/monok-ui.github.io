import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { market } from '../src/lib/market';
import { components, sections } from '../src/lib/site';

const urls = ['/', ...sections.flatMap((section) => section.items.map((item) => item.href)), ...market.map(({ slug }) => `/market/${slug}/`)];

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
  await expect(page).toHaveURL('/components/tooltip/');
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
  await page.goto('/components/select/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Copy' }).first().click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("import { Select } from '@monok-ui/react';");
  expect(text).toContain('export default function SelectBasic()');
});

test('the chosen platform follows you to the next page', async ({ page }) => {
  await page.goto('/components/select/', { waitUntil: 'networkidle' });
  await page.getByRole('combobox', { name: 'Platform' }).click();
  await page.getByRole('option', { name: 'Vue', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.locator('.variant[data-only="vue"]').first()).toContainText("from '@monok-ui/vue'");
  await page.goto('/components/dialog/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-platform', 'vue');
  await expect(page.getByRole('combobox', { name: 'Platform' })).toContainText('Vue');
  await expect(page.locator('.variant[data-only="vue"]').first()).toContainText("from '@monok-ui/vue'");
});

test('forms submit real values', async ({ page }) => {
  await page.goto('/start/forms/', { waitUntil: 'networkidle' });
  const form = page.locator('[data-example="forms/native"][data-only="react"] form');
  await form.getByLabel('Name').fill('Ada');
  await form.getByText('I read the help page').click();
  await form.getByRole('button', { name: 'Send' }).click();
  await expect(form.locator('output')).toContainText('"topic": "bug"');
  const hook = page.locator('[data-example="forms/hook"][data-only="react"] form');
  await hook.scrollIntoViewIfNeeded();
  await hook.getByRole('button', { name: 'Join' }).click();
  await expect(hook.getByText('Choose a team')).toBeVisible();
  await expect(hook.getByLabel('Email')).toBeFocused();
});

test('the market finds one component among thousands', async ({ page }) => {
  await page.route('**/market/list.json', async (route) => {
    const list = await (await route.fetch()).json();
    const copies = Array.from({ length: 5000 }, (_, index) => ({ ...list.items[index % list.items.length], slug: `copy-${index}`, name: `Filler ${index}` }));
    await route.fulfill({ json: { ...list, items: [...copies, ...list.items] } });
  });
  await page.goto('/market/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('status')).toHaveText('5,004 components');
  expect(await page.locator('.market-card').count()).toBeLessThan(200);
  await page.keyboard.press('/');
  await page.keyboard.type('playr card');
  await expect(page.locator('.market-card h3').first()).toHaveText('PlayerCard');
  await expect(page).toHaveURL('/market/?q=playr+card');
  await page.reload();
  await expect(page.getByRole('status')).toHaveText('1 component');
  await expect(page.locator('.market-card h3').first()).toHaveText('PlayerCard');
  await page.locator('.market-picture').first().hover();
  const preview = page.frameLocator('.market-picture iframe');
  await expect(preview.locator('astro-island:not([ssr])')).toBeAttached();
  // The frame is scaled down, and Playwright's own check of what lies under the mouse does not know that.
  const next = (await preview.getByRole('button', { name: 'Next track' }).boundingBox())!;
  await page.mouse.click(next.x + next.width / 2, next.y + next.height / 2);
  await expect(preview.getByRole('region', { name: 'Tidal Room' })).toBeVisible();
});

test('back from a component returns to the same place in the market', async ({ page }) => {
  await page.route('**/market/list.json', async (route) => {
    const list = await (await route.fetch()).json();
    const copies = Array.from({ length: 400 }, (_, index) => ({ ...list.items[0], slug: index === 150 ? 'waveform' : `copy-${index}`, name: `Filler ${index}` }));
    await route.fulfill({ json: { ...list, items: copies } });
  });
  await page.goto('/market/', { waitUntil: 'networkidle' });
  const card = page.getByRole('link', { name: 'Filler 150', exact: true });
  await expect(async () => {
    await page.mouse.wheel(0, 3000);
    await expect(card).toBeAttached({ timeout: 200 });
  }).toPass();
  await card.scrollIntoViewIfNeeded();
  await card.click();
  await expect(page).toHaveURL('/market/waveform/');
  await page.goBack();
  await expect(card).toBeInViewport();
});

for (const [problem, answer] of [
  ['an error with JSON', { status: 503, json: { error: 'busy' } }],
  ['a page that is not JSON', { status: 200, contentType: 'text/html', body: '<h1>Hello</h1>' }],
] as const) {
  test(`the market says when its list does not load: ${problem}`, async ({ page }) => {
    await page.route('**/market/list.json', (route) => route.fulfill(answer));
    await page.goto('/market/');
    await expect(page.getByRole('alert')).toContainText('some components are missing');
    await expect(page.locator('.market-card')).not.toHaveCount(0);
    await expect(page.getByRole('status')).toHaveText('');
    await page.unroute('**/market/list.json');
    await page.getByRole('button', { name: 'Try again' }).click();
    await expect(page.getByRole('status')).toHaveText(`${market.length} components`);
    await expect(page.getByRole('alert')).toHaveCount(0);
  });
}

test('a filter that does not exist any more is ignored, and the menu keeps its search', async ({ page }) => {
  await page.goto('/market/?purpose=gone', { waitUntil: 'networkidle' });
  await expect(page.locator('.market-card')).toHaveCount(market.length);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('dialog').getByRole('combobox', { name: 'Search the docs' })).toBeVisible();
});

test('the files of a market component load when they are opened', async ({ page }) => {
  await page.goto('/market/player-card/', { waitUntil: 'networkidle' });
  const file = page.locator('details').filter({ hasText: 'nocturne/nocturne.css' });
  await file.locator('summary').click();
  await expect(file.locator('pre')).toContainText('--mk-nocturne-canvas');
});

test('an example shows what the browser really plays', async ({ page }) => {
  // Stands for a browser that refuses to play.
  await page.addInitScript(() => (HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('No', 'NotAllowedError'))));
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/market/track-list/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /^Play Jade Hour/ }).click();
  await expect(page.getByRole('button', { name: /^Play Jade Hour/ })).toHaveAttribute('aria-current', 'true');
  await expect(page.getByRole('button', { name: /^Pause/ })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('old addresses still work', async ({ page }) => {
  for (const [from, to] of [
    ['/quick-start/react/', '/start/?platform=react'],
    ['/reference/core-etag/', '/advanced/'],
    ['/quick-start/vue/', '/start/?platform=vue'],
    ['/marketplace/website/', '/market/'],
  ] as const) {
    await page.goto(from);
    await expect(page).toHaveURL(to);
  }
});

test('lists exactly the components that have a page', () => {
  expect(components).toHaveLength(62);
});
