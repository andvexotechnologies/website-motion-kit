// Usage: node check.cjs <page or URL> [more pages] [--out screenshot-folder]
// Needs the "playwright" or "@playwright/test" package and an installed Chrome or Playwright browser.
const path = require('path');
const { pathToFileURL } = require('url');
const load = () => {
  for (const name of ['playwright', '@playwright/test']) {
    try { return require(require.resolve(name, { paths: [process.cwd(), __dirname] })); } catch {}
  }
  console.error('Playwright not found. Run from a project that has it, set NODE_PATH, or check by hand.');
  process.exit(2);
};
const args = process.argv.slice(2);
const at = args.indexOf('--out');
const out = at < 0 ? 'check-shots' : args.splice(at, 2)[1];
if (!args.length) { console.error('Give at least one page or URL.'); process.exit(2); }

(async () => {
  const { chromium } = load();
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  let failed = false;
  for (const target of args) {
  const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
  const folder = args.length > 1 ? path.join(out, path.basename(target).replace(/\W+/g, '-')) : out;
  const problems = [];
  const notes = new Set();
  const modes = {
    desktop: { viewport: { width: 1280, height: 720 } },
    phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    reduced: { viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' },
    nojs: { viewport: { width: 1280, height: 720 }, javaScriptEnabled: false },
  };
  for (const [mode, options] of Object.entries(modes)) {
    const page = await browser.newPage(options);
    page.on('pageerror', (e) => problems.push(`${mode}: script error: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && problems.push(`${mode}: console: ${m.text()}`));
    await page.goto(url);
    if (mode !== 'nojs') {
      await page.waitForTimeout(600);
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= height; y += 350) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y);
        await page.waitForTimeout(40);
      }
      await page.waitForTimeout(1500);
    }
    const r = await page.evaluate((mode) => {
      const bad = [];
      const sideways = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      if (sideways > 1) {
        const wide = [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !e.closest('[data-track]'));
        bad.push(`page scrolls sideways by ${sideways}px (${wide.slice(0, 3).map((e) => e.tagName.toLowerCase() + '.' + e.className).join(', ')})`);
      }
      const name = (e) => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : '') + ' "' + (e.textContent || e.alt || '').trim().slice(0, 30) + '"';
      const stuck = [...document.querySelectorAll('.m-wait:not(.in)')];
      if (stuck.length) bad.push(`never revealed: ${stuck.slice(0, 3).map(name).join(', ')}`);
      if (mode === 'nojs' || mode === 'reduced') {
        const gone = [...document.querySelectorAll('main h1, main h2, main h3, main p, main img')]
          .filter((e) => !e.closest('[hidden], details:not([open])'))
          .filter((e) => { for (let n = e; n; n = n.parentElement) if (getComputedStyle(n).opacity === '0') return true; return false; });
        if (gone.length) bad.push(`invisible content: ${gone.slice(0, 3).map(name).join(', ')}`);
      }
      const notes = [];
      if (mode === 'desktop') {
        if (document.querySelectorAll('h1').length !== 1) bad.push('the page needs exactly one h1');
        if (!document.documentElement.lang) bad.push('html has no lang');
        if (!document.title) bad.push('no title');
        if (!document.querySelector('meta[name="description"]')) bad.push('no meta description');
        const noAlt = [...document.images].filter((i) => !i.hasAttribute('alt'));
        if (noAlt.length) bad.push(`${noAlt.length} image(s) without alt`);
        const broken = [...document.images].filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src'));
        if (broken.length) bad.push(`broken image(s): ${broken.map((i) => i.getAttribute('src').slice(0, 40)).join(', ')}`);
        const dead = [...document.querySelectorAll('a[href^="#"]')].filter((a) => a.hash === '' || !document.getElementById(a.hash.slice(1)));
        if (dead.length) bad.push(`link(s) going nowhere: ${dead.slice(0, 3).map(name).join(', ')}`);
        const names = [...document.querySelectorAll('[data-chrome]')].map((e) => e.dataset.chrome);
        if (new Set(names).size !== names.length || names.some((n) => !['header', 'footer', 'float'].includes(n))) bad.push('data-chrome needs one each of header, footer or float');
        const todo = (document.documentElement.outerHTML.match(/\[\[[^\]]{1,80}\]\]/g) || []);
        const deadTodo = [...document.querySelectorAll('a[href*="[["], a[href="#"]')];
        if (deadTodo.length) notes.push(`${deadTodo.length} link(s) or button(s) that will not work until a fact is supplied`);
        if (todo.length) notes.push(`facts still to supply: ${[...new Set(todo)].join(' ')}`);
      }
      return { bad, notes };
    }, mode);
    r.bad.forEach((b) => problems.push(`${mode}: ${b}`));
    r.notes.forEach((n) => notes.add(n));
    if (mode !== 'nojs') {
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let i = 0; i < 6; i++) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), Math.round(((height - options.viewport.height) * i) / 5));
        await page.waitForTimeout(900);
        await page.screenshot({ path: path.join(folder, `${mode}-${i}.png`) });
      }
    }
    await page.close();
  }
  console.log(`== ${target}`);
  notes.forEach((n) => console.log('NOTE ' + n));
  console.log(problems.length ? 'PROBLEMS\n- ' + [...new Set(problems)].join('\n- ') : 'No problems found.');
  failed ||= problems.length > 0;
  }
  await browser.close();
  console.log(`Screenshots in ${path.resolve(out)} - look at them; a passing check does not mean it looks good.`);
  console.log('It does not judge design: check for large empty areas, the hero picture below the fold, and pinned scenes mid-scroll.');
  process.exit(failed ? 1 : 0);
})();
