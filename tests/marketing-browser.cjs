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

    const image = page.locator('.device img:not([aria-hidden])');
    const dots = page.locator('.example-steps button');
    assert.equal(await dots.count(), 5);
    assert.equal(await page.locator('.example button').count(), 5);
    const waitForStep = i => page.locator('.device img[alt^="Step ' + i + ' of"]').waitFor();
    assert.match(await page.locator('#guided-help').textContent(), /Autoplay off/);
    for (let i = 1; i <= 5; i++) {
      const dot = page.getByRole('button', { name: 'Show step ' + i + ' of 5' });
      const box = await dot.boundingBox();
      assert.ok(box.height >= 44 && box.width >= (width < 600 ? 44 : 36));
      if (width < 600) await dot.tap();
      else await dot.click();
      await waitForStep(i);
      await image.evaluate(img => img.decode());
      assert.equal(await image.getAttribute('src'), '/practice/guided-' + i + '.webp');
      assert.ok((await image.getAttribute('alt')).startsWith('Step ' + i + ' of 5.'));
      assert.equal(await dot.getAttribute('aria-current'), 'step');
      assert.equal(await page.locator('.example-steps [aria-current]').count(), 1);
    }
    assert.match(await image.getAttribute('alt'), /plus C/);
    await dots.last().press('ArrowLeft');
    await waitForStep(4);
    assert.match(await image.getAttribute('alt'), /^Step 4/);
    await dots.nth(3).press('Home');
    await waitForStep(1);
    assert.equal(await dots.first().evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('ArrowLeft');
    await waitForStep(5);
    assert.match(await image.getAttribute('alt'), /plus C/);
    await dots.nth(1).press('Enter');
    await waitForStep(2);
    assert.match(await image.getAttribute('alt'), /^Step 2/);
    await dots.nth(2).press('Space');
    await waitForStep(3);
    assert.match(await image.getAttribute('alt'), /^Step 3/);
    assert.equal(await page.locator('.device').getAttribute('aria-live'), 'polite');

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
    for (const route of ['/', '/classroom/']) {
      await page.goto(origin + route);
      if (route === '/') {
        await page.evaluate(() => document.fonts.ready);
        const requests = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
        assert.ok(!requests.some(url => url.includes('/classroom-demonstration')), 'wait until the teacher promotion approaches');
        assert.ok(!requests.some(url => url.includes('/app/')), 'no student app traffic on the homepage');
        assert.equal(requests.filter(url => url.includes('/practice-room-')).length, 1);
        const promo = page.locator('.classroom-promo');
        const box = await promo.boundingBox();
        await promo.scrollIntoViewIfNeeded();
        await promo.locator('img').evaluate(img => img.decode());
        assert.equal((await promo.boundingBox()).height, box.height, 'reserve the screenshot space before loading');
      }
      const preview = page.locator('.dashboard-preview img');
      await preview.scrollIntoViewIfNeeded();
      const [src, w, h] = await preview.evaluate(async img => {
        await img.decode();
        return [img.currentSrc, img.naturalWidth, img.naturalHeight];
      });
      const mobile = width <= 512;
      assert.equal(src, origin + '/classroom-demonstration' + (mobile ? '-mobile' : '') + '.webp');
      assert.deepEqual([w, h], mobile ? [780, 1480] : [1200, 810]);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    console.log(width + ' × ' + height + ' passed');
  } finally {
    await page.close();
  }
}

async function reviewRotation(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  try {
    await page.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
    await page.clock.install();
    const requested = [];
    page.on('request', request => {
      if (request.url().includes('/practice/guided-')) requested.push(request.url().split('/').pop());
    });
    await page.goto(origin);
    const image = page.locator('.device img:not([aria-hidden])');
    const current = page.locator('.example-steps [aria-current]');
    const manual = page.locator('.device[aria-live="polite"]');
    const automatic = page.locator('.device[aria-live="off"]');
    const box = await image.boundingBox();
    const settle = () => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    async function stepAfter(ms, expected) {
      await settle();
      await page.clock.fastForward(ms);
      await settle();
      await page.locator('.device img[alt^="Step ' + expected + ' of"]').waitFor({ timeout: 2000 });
      assert.equal(await image.getAttribute('src'), '/practice/guided-' + expected + '.webp');
      await image.evaluate(img => img.decode());
      assert.equal(await page.locator('.example-steps [aria-current]').getAttribute('aria-label'), 'Show step ' + expected + ' of 5');
    }

    await automatic.waitFor();
    assert.match(await page.locator('#guided-help').textContent(), /including the current step, to stop autoplay/);
    assert.equal(await current.getAttribute('title'), 'Stop autoplay');
    await stepAfter(3000, 1);
    assert.deepEqual(requested, ['guided-1.webp']);
    await image.hover();
    for (const n of [2, 3, 4, 5, 1, 2]) {
      await stepAfter(4100, n);
      assert.deepEqual(await image.boundingBox(), box, 'the phone stays still throughout the example');
    }
    await page.mouse.move(1, 1);
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await stepAfter(14000, 2);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await stepAfter(4100, 3);
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await stepAfter(14000, 3);
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await stepAfter(4100, 4);

    await current.click();
    await manual.waitFor();
    await page.mouse.move(1, 1);
    await stepAfter(14000, 4);
    await page.getByRole('button', { name: 'Show step 1 of 5' }).press('Enter');
    await stepAfter(0, 1);
    await stepAfter(14000, 1);

    await page.reload();
    await automatic.waitFor();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await manual.waitFor();
    await stepAfter(14000, 1);
    await page.reload();
    await manual.waitFor();
    await stepAfter(14000, 1);
    console.log('Guided rotation, stable geometry, interaction, visibility and reduced motion passed');
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  try {
    await reviewRotation(browser);
    const staticPage = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    await staticPage.goto(origin);
    const fallback = staticPage.locator('.classroom-promo img');
    await fallback.scrollIntoViewIfNeeded();
    await fallback.evaluate(img => img.decode());
    assert.equal(await fallback.evaluate(img => img.naturalWidth), 780, 'the screenshot works without scripting');
    await staticPage.close();
    for (const [width, height] of [[320, 568], [390, 844], [568, 320], [1440, 900]]) {
      await review(browser, width, height);
    }
  } finally {
    await browser.close();
  }
})();
