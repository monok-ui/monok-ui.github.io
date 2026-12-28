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
  await page.getByRole('tab', { name: 'Vue', exact: true }).click();
  await expect(page.getByRole('tabpanel').filter({ hasText: "from '@monok-ui/vue'" })).toBeVisible();
  await page.goto('/components/dialog/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('tab', { name: 'Vue', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Tab');
  await page.getByRole('tab', { name: 'Vue', exact: true }).press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Angular' })).toBeFocused();
});

test('forms submit real values', async ({ page }) => {
  await page.goto('/start/forms/', { waitUntil: 'networkidle' });
  const form = page.locator('form').first();
  await form.getByLabel('Name').fill('Ada');
  await form.getByText('I read the help page').click();
  await form.getByRole('button', { name: 'Send' }).click();
  await expect(form.locator('output')).toContainText('"topic": "bug"');
  const hook = page.locator('form').nth(1);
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
  await expect(page.locator('.market-card h3').first()).toHaveText('PlayerCard');
  await page.locator('.market-picture').first().hover();
  await page.getByRole('button', { name: 'Next track' }).click();
  await expect(page.getByRole('region', { name: 'Tidal Room' })).toBeVisible();
});

test('old addresses still work', async ({ page }) => {
  for (const [from, to] of [
    ['/quick-start/react/', '/start/'],
    ['/reference/core-etag/', '/advanced/'],
    ['/quick-start/vue/', '/start/platforms/'],
    ['/marketplace/website/', '/market/'],
  ] as const) {
    await page.goto(from);
    await expect(page).toHaveURL(to);
  }
});

test('lists exactly the components that have a page', () => {
  expect(components).toHaveLength(62);
});
