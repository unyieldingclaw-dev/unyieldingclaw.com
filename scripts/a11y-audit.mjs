import { chromium, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const baseURL = process.env.A11Y_BASE_URL || 'http://127.0.0.1:4321';

const routes = [
  '/',
  '/work/',
  '/harness-engineering/',
  '/woodworking/',
  '/about/',
  '/contact/',
  '/work/personal-memory-bank/',
  '/work/ai-code-review-agent/',
  '/work/side-quest-atlas/',
  '/work/pitlogic/',
  '/work/tipsy-bunghole/',
  '/work/bowling-tracker/',
  '/work/project-x-ray/',
  '/work/magoo/',
];

const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'reflow-320', width: 320, height: 900 },
];

const wcagTags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa'];
let failures = 0;

const fail = (message) => {
  failures += 1;
  console.error('\n❌ ' + message);
};

const compactNodes = (violation) =>
  violation.nodes.slice(0, 5).map((node) => '    - ' + node.target.join(' ')).join('\n');

const browser = await chromium.launch({ headless: true });

try {
  // Case notes must work without a scroll-spy or animation dependency.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    for (const route of routes.filter((route) => route.startsWith('/work/') && route !== '/work/')) {
      const page = await context.newPage();
      await page.goto(new URL(route, baseURL).toString(), { waitUntil: 'networkidle' });
      const links = page.getByRole('navigation', { name: 'Case study sections' }).locator('a');
      const sections = page.locator('.case-flow > section');
      if (await links.count() !== await sections.count()) {
        fail(`${route}: case notes do not match the reading sections`);
      }
      if (await sections.evaluateAll((items) => items.some((el) => getComputedStyle(el).opacity !== '1'))) {
        fail(`${route}: reading content is hidden by scroll-reveal`);
      }
      await links.nth(2).focus();
      await page.keyboard.press('Enter');
      const destination = await page.evaluate(() => {
        const target = document.getElementById('case-note-3');
        return {
          hash: location.hash,
          focused: document.activeElement === target,
          clearsHeader: target.getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom,
        };
      });
      if (destination.hash !== '#case-note-3' || !destination.focused || !destination.clearsHeader) {
        fail(`${route}: keyboard section navigation did not reach a visible, focused destination`);
      }
      await page.close();
    }
    await context.close();
  }

  // Check the accessible result and focus behavior, including repeated MIZ calls.
  for (const reducedMotion of ['reduce', 'no-preference']) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion });
    const page = await context.newPage();
    await page.goto(new URL('/', baseURL).toString(), { waitUntil: 'networkidle' });
    const keyboard = page.locator('[data-miz-keyboard]');
    const input = page.locator('[data-miz-input]');
    const announcement = page.locator('[data-miz-announcement]');
    if ((await announcement.ariaSnapshot()).includes('ZOU!')) {
      fail('MIZ: response is announced before the user triggers it');
    }
    for (let call = 0; call < 2; call += 1) {
      await keyboard.focus();
      await page.keyboard.press('Enter');
      if (!(await input.evaluate((el) => document.activeElement === el))) {
        fail('MIZ: opening the entry did not focus its input');
      }
      await input.fill('MIZ');
      await page.waitForFunction(() => document.querySelector('[data-miz-announcement]')?.textContent === 'ZOU!');
      if (!(await announcement.ariaSnapshot()).includes('ZOU!')) {
        fail('MIZ: response is absent from the accessibility tree');
      }
      if (!(await keyboard.evaluate((el) => document.activeElement === el)) || await input.isVisible()) {
        fail('MIZ: completing the call did not close the input and restore focus');
      }
    }
    await page.keyboard.type('miz');
    if (!(await keyboard.evaluate((el) => document.activeElement === el))) {
      fail('MIZ: hardware-keyboard call unexpectedly moved focus');
    }
    await context.close();
  }

  // Seed prior discoveries, then earn the last marker through its real keyboard control.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.addInitScript(() => {
      localStorage.setItem('unyielding-claw-trail-v2', JSON.stringify([
        'home-proof', 'home-range', 'work-console', 'work-buildlog',
        'harness-sag', 'harness-trail', 'harness-matrix', 'workshop-trail',
        'workshop-saw', 'workshop-dust', 'about-crochet', 'about-uc',
        'about-origin', 'contact-buzzword', 'contact-radio',
      ]));
      localStorage.removeItem('unyielding-claw-trail-reward-v1');
    });
    for (const closeAction of ['escape', 'continue']) {
      await page.goto(new URL('/', baseURL).toString(), { waitUntil: 'networkidle' });
      const marker = page.locator('[data-trail-marker="home-basecamp"]');
      await marker.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog', { name: 'Unyielding Explorer' });
      await page.waitForFunction(() => document.activeElement?.hasAttribute('data-trail-continue'));
      if (!(await dialog.ariaSnapshot()).includes('HIRE NOLAN!')) {
        fail('Trail completion: mission punchline is absent from the accessibility tree');
      }
      const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
      for (const violation of results.violations) {
        fail(`Trail completion: axe ${violation.id} — ${violation.help}\n` + compactNodes(violation));
      }
      const buttons = dialog.locator('button');
      await buttons.last().focus();
      await page.keyboard.press('Tab');
      if (!(await buttons.first().evaluate((el) => document.activeElement === el))) {
        fail('Trail completion: Tab escaped the dialog');
      }
      await page.keyboard.press('Shift+Tab');
      if (!(await buttons.last().evaluate((el) => document.activeElement === el))) {
        fail('Trail completion: Shift+Tab escaped the dialog');
      }
      if (closeAction === 'escape') await page.keyboard.press('Escape');
      else {
        await page.locator('[data-trail-continue]').focus();
        await page.keyboard.press('Enter');
      }
      if (await dialog.count() || !(await marker.evaluate((el) => document.activeElement === el))) {
        fail(`Trail completion: ${closeAction} did not close the dialog and restore focus`);
      }
    }
    await context.close();
  }

  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      reducedMotion: 'reduce',
    });

    for (const route of routes) {
      const page = await context.newPage();
      const response = await page.goto(new URL(route, baseURL).toString(), { waitUntil: 'networkidle' });

      if (!response || response.status() >= 400) {
        fail(`${viewport.name} ${route}: HTTP ${response?.status() ?? 'no response'}`);
        await page.close();
        continue;
      }

      const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
      for (const violation of results.violations) {
        fail(
          `${viewport.name} ${route}: axe ${violation.id} — ${violation.help}\n` +
          compactNodes(violation)
        );
      }

      const reflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));

      if (reflow.scrollWidth > reflow.clientWidth + 2) {
        fail(`${viewport.name} ${route}: horizontal overflow ${reflow.scrollWidth}px > ${reflow.clientWidth}px`);
      }

      await page.addStyleTag({
        content: `
          * {
            line-height: 1.5 !important;
            letter-spacing: 0.12em !important;
            word-spacing: 0.16em !important;
          }
          p, li, blockquote { margin-bottom: 2em !important; }
        `,
      });

      const spacing = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));

      if (spacing.scrollWidth > spacing.clientWidth + 2) {
        fail(`${viewport.name} ${route}: text-spacing causes horizontal overflow ${spacing.scrollWidth}px > ${spacing.clientWidth}px`);
      }

      await page.close();
    }

    await context.close();
  }

  {
    // Accessibility-tree audit: catches content that is visually hidden but still
    // exposed to screen readers, and verifies that interactive states appear only
    // when they should.
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.addInitScript(() => {
      localStorage.removeItem('unyielding-claw-trail-v2');
      localStorage.removeItem('unyielding-claw-trail-v1');
      localStorage.removeItem('unyielding-claw-trail-reward-v1');
    });
    await page.goto(new URL('/', baseURL).toString(), { waitUntil: 'networkidle' });

    const homeTree = await page.locator('body').ariaSnapshot();

    for (const required of ['Skip to content', 'Eric Nolan', 'Work', 'Harness Engineering', "Nolan's Workshop", 'About', 'Contact']) {
      if (!homeTree.includes(required)) {
        fail(`Accessibility tree: homepage is missing "${required}"`);
      }
    }

    for (const hidden of ['Unyielding Explorer', 'PIN THE BADGE', 'RESET FOR NEXT EXPLORER']) {
      if (homeTree.includes(hidden)) {
        fail(`Accessibility tree: hidden Trail completion content is exposed before activation ("${hidden}")`);
      }
    }

    await page.close();
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(new URL('/harness-engineering/', baseURL).toString(), { waitUntil: 'networkidle' });

    const before = await page.locator('body').ariaSnapshot();
    if (before.includes('THE MODEL IS NOT THE PRODUCT.')) {
      fail('Accessibility tree: Matrix dialog is exposed before activation');
    }

    await page.locator('[data-matrix-trigger]').focus();
    await page.keyboard.press('Enter');
    const during = await page.locator('body').ariaSnapshot();

    if (!during.includes('THE MODEL IS NOT THE PRODUCT.')) {
      fail('Accessibility tree: Matrix dialog content is missing after activation');
    }

    if (during.includes('Technical Product Manager') || during.includes('How I engineer AI')) {
      fail('Accessibility tree: background page remains exposed while Matrix dialog is modal');
    }

    await page.keyboard.press('Escape');
    const after = await page.locator('body').ariaSnapshot();
    if (after.includes('THE MODEL IS NOT THE PRODUCT.')) {
      fail('Accessibility tree: Matrix dialog remains exposed after Escape');
    }

    await page.close();
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });

    for (const route of routes) {
      const page = await context.newPage();
      await page.goto(new URL(route, baseURL).toString(), { waitUntil: 'networkidle' });
      await page.keyboard.press('Tab');

      const first = await page.evaluate(() => ({
        className: document.activeElement?.className || '',
        text: document.activeElement?.textContent?.trim() || '',
      }));

      if (!String(first.className).includes('skip-link')) {
        fail(`${route}: first keyboard focus is not the skip link (got "${first.text}")`);
      } else {
        await page.keyboard.press('Enter');
        const focusedMain = await page.evaluate(() => document.activeElement?.id === 'main-content');
        if (!focusedMain) fail(`${route}: skip link did not move focus to main content`);
      }

      await page.close();
    }

    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(new URL('/harness-engineering/', baseURL).toString(), { waitUntil: 'networkidle' });

    const trigger = page.locator('[data-matrix-trigger]');
    await trigger.focus();
    await page.keyboard.press('Enter');

    if (await page.locator('[data-matrix-overlay]').getAttribute('aria-hidden') !== 'false') {
      fail('Harness Matrix: dialog did not expose itself to assistive technology');
    }

    if (!(await page.evaluate(() => document.activeElement?.hasAttribute('data-matrix-close')))) {
      fail('Harness Matrix: focus did not move to the close control');
    }

    await page.keyboard.press('Escape');

    if (!(await page.evaluate(() => document.activeElement?.hasAttribute('data-matrix-trigger')))) {
      fail('Harness Matrix: Escape did not return focus to the trigger');
    }

    await page.close();
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();

    await page.addInitScript(() => {
      localStorage.setItem('unyielding-claw-trail-v2', JSON.stringify(['home-basecamp']));
    });

    await page.goto(new URL('/', baseURL).toString(), { waitUntil: 'networkidle' });
    const toggle = page.locator('.trail-guide__toggle');
    await toggle.focus();
    await page.keyboard.press('Enter');

    const panelState = await page.locator('.trail-guide__panel').evaluate((el) => ({
      inert: el.inert,
      hidden: el.getAttribute('aria-hidden'),
    }));

    if (panelState.inert || panelState.hidden !== 'false') {
      fail('Trail guide: open panel remains inert or aria-hidden');
    }

    await page.keyboard.press('Escape');

    if (!(await page.evaluate(() => document.activeElement?.classList.contains('trail-guide__toggle')))) {
      fail('Trail guide: Escape did not return focus to the toggle');
    }

    await page.close();
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(new URL('/woodworking/', baseURL).toString(), { waitUntil: 'networkidle' });

    // Selecting a project must update the large image; its expanded view
    // should show that same asset and return keyboard focus when dismissed.
    await page.locator('[data-gallery-project="1"]').click();
    const lovePhotos = page.locator('[data-gallery-photo][data-project="1"]');
    if (await lovePhotos.count() < 3) {
      fail('Workshop gallery: LOVE signs should include the group, stacked, and maker-mark views');
    } else {
      await lovePhotos.nth(2).click();
    }
    const selectedPhoto = page.locator('[data-gallery-photo][aria-pressed="true"]');
    const selectedSource = await selectedPhoto.getAttribute('data-src');
    const mainSource = await page.locator('[data-gallery-image]').getAttribute('src');
    if (!selectedSource || mainSource !== selectedSource) {
      fail('Workshop gallery: project selection did not update the large image');
    }

    const expand = page.locator('[data-gallery-expand]');
    await expand.focus();
    await page.keyboard.press('Enter');
    const dialog = page.locator('[data-gallery-dialog]');
    if (!(await dialog.evaluate((el) => el.open))) {
      fail('Workshop gallery: Enter did not open the expanded photo');
    }
    if (await page.locator('[data-gallery-dialog-image]').getAttribute('src') !== selectedSource) {
      fail('Workshop gallery: expanded photo differs from the selected image');
    }
    await page.keyboard.press('Escape');
    if (await dialog.evaluate((el) => el.open)) {
      fail('Workshop gallery: Escape did not close the expanded photo');
    }
    if (!(await expand.evaluate((el) => document.activeElement === el))) {
      fail('Workshop gallery: focus did not return to the expand control');
    }

    const saw = page.locator('[data-saw-cut]');
    const sawTrigger = page.locator('[data-saw-trigger]');
    await sawTrigger.focus();
    await page.keyboard.press('Enter');

    if (!(await saw.evaluate((el) => el.classList.contains('is-cutting') || el.classList.contains('is-cut')))) {
      fail('Workshop saw: Enter does not start or complete the interaction');
    }

    await page.waitForTimeout(2400);

    const clearButton = page.locator('[data-bench-clear]');
    if (!(await clearButton.isVisible())) {
      fail('Workshop bench: non-drag clear control is not available after the cut');
    } else {
      await clearButton.focus();
      await page.keyboard.press('Enter');
      if (!(await page.locator('[data-sawdust-bench]').evaluate((el) => el.classList.contains('is-cleared')))) {
        fail('Workshop bench: keyboard non-drag clear control did not clear the bench');
      }
    }

    await page.close();
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });

    for (const route of routes) {
      const page = await context.newPage();
      await page.goto(new URL(route, baseURL).toString(), { waitUntil: 'networkidle' });

      const undersized = await page.evaluate(() => {
        const selectors = [
          'button',
          '[role="button"]',
          'nav a',
          '.button',
          '.trail-marker',
          '.trail-guide__toggle',
          '.footer-key-clue',
        ];

        return [...document.querySelectorAll(selectors.join(','))]
          .filter((el) => {
            if (!(el instanceof HTMLElement)) return false;
            const style = getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden' || el.hidden) return false;
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && (rect.width < 24 || rect.height < 24);
          })
          .map((el) => {
            const rect = el.getBoundingClientRect();
            return {
              target: el.outerHTML.slice(0, 180),
              width: Math.round(rect.width),
              height: Math.round(rect.height),
            };
          });
      });

      for (const target of undersized) {
        fail(`${route}: target smaller than 24×24 CSS px (${target.width}×${target.height}) — ${target.target}`);
      }

      await page.close();
    }

    await context.close();
  }
} finally {
  await browser.close();
}

// Mobile Safari regression checks. Chromium catches accessibility structure;
// WebKit catches the touch/keyboard behavior that actually runs on iPhone.
{
  const safari = await webkit.launch({ headless: true });

  try {
    const context = await safari.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'no-preference',
    });

    // Workshop saw: both the visible control and the coarse-pointer board path
    // must start a real moving animation in WebKit.
    {
      const page = await context.newPage();
      await page.goto(new URL('/woodworking/', baseURL).toString(), { waitUntil: 'networkidle' });

      const stage = page.locator('[data-saw-cut]');
      const saw = page.locator('[data-circular-saw]');
      const trigger = page.locator('[data-saw-trigger]');

      const start = await saw.boundingBox();
      await trigger.tap();
      await page.waitForTimeout(350);
      const moving = await saw.boundingBox();

      if (!start || !moving || Math.abs(moving.x - start.x) < 20) {
        fail('Mobile Safari: Workshop saw did not visibly move after tapping the trigger');
      }

      if (!(await stage.evaluate((el) => el.classList.contains('is-cutting') || el.classList.contains('is-cut')))) {
        fail('Mobile Safari: Workshop saw did not enter the cut state');
      }

      await page.close();
    }

    // MIZ: iPhone has no hardware keyboard, so the footer keyboard clue must
    // expose an input, focus it from the tap, and trigger ZOU without Enter.
    {
      const page = await context.newPage();
      await page.goto(new URL('/', baseURL).toString(), { waitUntil: 'networkidle' });

      const keyboardClue = page.locator('[data-miz-keyboard]');
      // WebKit can wait forever for this footer control to become stable.
      // Scroll it into view and dispatch the tap; assert the opened input and focus below.
      await keyboardClue.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await keyboardClue.tap({ force: true });

      const input = page.locator('[data-miz-input]');
      if (!(await input.isVisible())) {
        fail('Mobile Safari: MIZ keyboard clue did not reveal the input');
      }

      const focused = await page.evaluate(() => document.activeElement?.hasAttribute('data-miz-input'));
      if (!focused) {
        fail('Mobile Safari: MIZ input did not receive focus from the tap');
      }

      await input.fill('MIZ');

      if (!(await page.locator('[data-miz-takeover]').evaluate((el) => el.classList.contains('is-active')))) {
        fail('Mobile Safari: typing MIZ did not trigger ZOU');
      }

      await page.close();
    }

    await context.close();
  } finally {
    await safari.close();
  }
}

if (failures) {
  console.error(`\nAccessibility audit failed with ${failures} issue(s).\n`);
  process.exit(1);
}

console.log('\n✅ Automated WCAG 2.2 AA audit passed for all routes and viewports.\n');
