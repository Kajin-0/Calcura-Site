// Optional browser smoke check against npm run preview. Like the brand renderer,
// this uses an external Playwright installation, with no production dependency.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const origin = 'http://127.0.0.1:' + (process.env.PREVIEW_PORT || '4173');

async function review(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
    isMobile: width < 600,
    hasTouch: width < 600,
    serviceWorkers: 'block',
  });
  try {
    // No live contact requests, teacher navigation or account access.
    await page.route('**/*', route => {
      if (route.request().url().startsWith(origin + '/')) return route.continue();
      return route.abort();
    });
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const toggle = page.locator('.menu-toggle');
    if (width < 600) {
      await toggle.tap();
      await page.locator('.menu-toggle[aria-expanded="true"]').waitFor();
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '/');
      await page.keyboard.press('Escape');
      await page.locator('.menu-toggle:focus').waitFor();
    }

    const next = page.getByRole('button', { name: 'Next step' });
    const image = page.locator('.device img');
    for (let i = 1; i <= 5; i++) {
      if (i > 1) await next.click();
      await image.evaluate(img => img.decode());
      assert.equal(await image.getAttribute('src'), '/practice/guided-' + i + '.webp');
      assert.ok((await image.getAttribute('alt')).startsWith('Step ' + i + ' of 5.'));
    }
    assert.equal(await next.getAttribute('aria-disabled'), 'true');
    await next.press('Enter');
    assert.match(await image.getAttribute('alt'), /plus C/);
    await page.getByRole('button', { name: 'Previous step' }).click();
    assert.match(await image.getAttribute('alt'), /^Step 4/);

    await page.locator('#preview-graphing').focus();
    for (const id of ['guided', 'reference', 'progress', 'graphing']) {
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('input:checked').getAttribute('id'), 'preview-' + id);
      assert.equal(await page.locator('.app-screen:visible').count(), 1);
    }

    for (const trigger of await page.locator('button[aria-haspopup="dialog"]').all()) {
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await dialog.locator('a:focus').waitFor();
      const box = await dialog.boundingBox();
      assert.ok(box.y >= 0 && box.y + box.height <= height + 1, 'Download options must fit');
      assert.ok(box.x >= 0 && box.x + box.width <= width + 1);
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert.ok(await trigger.evaluate(el => el === document.activeElement));
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = '125%'; });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    console.log(width + ' × ' + height + ' passed');
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const [width, height] of [[320, 568], [390, 844], [568, 320], [1440, 900]]) {
      await review(browser, width, height);
    }
  } finally {
    await browser.close();
  }
})();
