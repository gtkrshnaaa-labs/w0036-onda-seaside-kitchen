const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const POSTS = ['why-the-catch-changes-before-the-menu', 'aperitivo-is-a-verb-not-a-drink', 'the-lemon-tart-that-stays-on-the-menu'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders ribbon, poster hero, today strip, dishes, and journal teasers', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Sun, salt');
  await expect(page.locator('.od-today > div')).toHaveCount(3);
  await expect(page.locator('.dish-card')).toHaveCount(4);
  await expect(page.locator('.journal-teaser')).toHaveCount(2);
  await expect(page.locator('.od-aperitivo h2')).toContainText('Aperitivo');
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('menu tabs switch categories and update dish panels and status', async ({ page }) => {
  await page.goto('/pages/menu.html');
  await expect(page.locator('#menu-antipasti')).toBeVisible();
  await expect(page.locator('#menu-antipasti .menu-item')).toHaveCount(4);
  await expect(page.locator('#menu-pasta')).toBeHidden();
  await page.locator('[data-menu-tab="pasta"]').click();
  await expect(page.locator('#menu-pasta')).toBeVisible();
  await expect(page.locator('#menu-antipasti')).toBeHidden();
  await expect(page.locator('#menu-pasta .menu-item')).toHaveCount(4);
  await expect(page.locator('#menu-status')).toHaveText('Pasta & Rice / 4 plates');
  await expect(page.locator('[data-menu-tab="pasta"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-menu-tab="dolci"]').click();
  await expect(page.locator('#menu-dolci')).toContainText('Lemon tart, mascarpone');
  await expect(page.locator('#menu-dolci .menu-item')).toHaveCount(4);
});

test('reservation summary updates for party, date, time, seating, and occasion', async ({ page }) => {
  await page.goto('/pages/reservations.html');
  await expect(page.locator('#res-summary-party')).toHaveText('Table for 2');
  await expect(page.locator('#res-summary-when')).toHaveText('Thu 17 Dec / 13:30');
  await page.locator('[data-party-inc]').click();
  await page.locator('[data-party-inc]').click();
  await expect(page.locator('#res-summary-party')).toHaveText('Table for 4');
  await page.locator('#res-date').selectOption('Sat 19 Dec');
  await page.locator('input[name="time"][value="19:30"]').check();
  await page.locator('input[name="seating"][value="Terrace"]').check();
  await page.locator('#res-occasion').selectOption('Birthday');
  await expect(page.locator('#res-summary-when')).toHaveText('Sat 19 Dec / 19:30');
  await expect(page.locator('#res-summary-seat')).toHaveText('Terrace');
  await expect(page.locator('#res-summary-occasion')).toHaveText('Birthday');
  await expect(page.locator('#res-hint')).toContainText('evening sun');
});

test('reservation validates and persists confirmation after reload', async ({ page }) => {
  await page.goto('/pages/reservations.html');
  await page.locator('.reserve-summary button[type="submit"]').click();
  await expect(page.locator('#res-result')).toBeHidden();
  await expect(page.locator('#res-status')).toContainText('name and a valid email');
  await page.locator('#res-date').selectOption('Sun 20 Dec');
  await page.locator('input[name="time"][value="13:30"]').check();
  await page.locator('input[name="seating"][value="Counter"]').check();
  await page.locator('#res-occasion').selectOption('Just because');
  await page.locator('#res-name').fill('Elena Moss');
  await page.locator('#res-email').fill('elena@example.com');
  await page.locator('#res-notes').fill('One guest avoids shellfish.');
  await page.locator('.reserve-summary button[type="submit"]').click();
  await expect(page.locator('#res-result')).toBeVisible();
  await expect(page.locator('#res-result')).toContainText('Elena Moss');
  await expect(page.locator('#res-result')).toContainText('Sun 20 Dec at 13:30');
  await expect(page.locator('#res-result')).toContainText('Counter');
  await expect(page.locator('#res-result')).toContainText('One guest avoids shellfish.');
  await expect(page.locator('#res-result')).toContainText('OD-2026-');
  await page.reload();
  await expect(page.locator('#res-result')).toBeVisible();
  await expect(page.locator('#res-result')).toContainText('Elena Moss');
});

test('large party shows set-menu hint', async ({ page }) => {
  await page.goto('/pages/reservations.html');
  for (let i = 0; i < 5; i++) await page.locator('[data-party-inc]').click();
  await expect(page.locator('#res-summary-party')).toHaveText('Table for 7');
  await expect(page.locator('#res-hint')).toContainText('set menu');
});

test('story page renders chef, sourcing principles, team, and hours', async ({ page }) => {
  await page.goto('/pages/story.html');
  await expect(page.locator('h1')).toContainText('Born from the');
  await expect(page.locator('.sourcing-grid article')).toHaveCount(3);
  await expect(page.locator('.people-grid article')).toHaveCount(3);
  await expect(page.locator('.hours-list div')).toHaveCount(4);
  await imagesLoaded(page);
});

test('journal index lists three notes and article renders prose with related link', async ({ page }) => {
  await page.goto('/pages/journal.html');
  await expect(page.locator('.journal-card')).toHaveCount(3);
  await page.goto('/pages/journal/aperitivo-is-a-verb-not-a-drink.html');
  await expect(page.locator('h1')).toHaveText('Aperitivo is a verb, not a drink');
  await expect(page.locator('.article-prose p')).toHaveCount(2);
  await expect(page.locator('.article-prose blockquote')).toBeVisible();
  await expect(page.locator('.article-aside a.btn')).toHaveAttribute('href', 'pages/reservations.html');
});

test('every menu category holds four dishes and chalkboard lists daily catch', async ({ page }) => {
  await page.goto('/pages/menu.html');
  for (const c of ['antipasti', 'pasta', 'grill', 'dolci', 'drinks']) {
    await page.locator(`[data-menu-tab="${c}"]`).click();
    await expect(page.locator(`[data-menu-panel="${c}"]`)).toBeVisible();
    await expect(page.locator(`[data-menu-panel="${c}"] .menu-item`)).toHaveCount(4);
    await expect(page.locator(`#menu-${c} h2`)).toBeVisible();
  }
  await expect(page.locator('.chalk-list li')).toHaveCount(3);
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/menu.html', 'pages/reservations.html', 'pages/story.html', 'pages/journal.html', ...POSTS.map((slug) => `pages/journal/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(70000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/menu.html', '/pages/reservations.html', '/pages/story.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/menu.html', '/pages/reservations.html', '/pages/story.html', '/pages/journal.html', '/pages/journal/why-the-catch-changes-before-the-menu.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/menu.html');
  await page.locator('[data-menu-tab="grill"]').click();
  let results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe menu tab: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  await page.goto('/pages/reservations.html');
  await page.locator('#res-name').fill('Elena Moss');
  await page.locator('#res-email').fill('elena@example.com');
  await page.locator('.reserve-summary button[type="submit"]').click();
  results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe res confirmation: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
