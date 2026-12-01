import { expect, test, type Page } from '@playwright/test';

const SECTION_ORDER = [
  'hero',
  'intro',
  'overview',
  'testimonials',
  'features',
  'templates',
  'how-it-works',
  'subscription',
  'faq',
] as const;

const TWO_LINE_TITLES = [
  'overview',
  'testimonials',
  'features',
  'templates',
  'how-it-works',
  'subscription',
  'faq',
] as const;

const NAV_OFFSET = 96; // 6rem, the sticky offset of stacked cards
const STEP = { overview: 20, features: 17.6 } as const; // per-card extra offset (px)

const getVw = (page: Page) => page.viewportSize()!.width;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
});

test('sections render in the same order as the reference page', async ({ page }) => {
  const tops = await page.evaluate(
    (ids) => ids.map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? NaN),
    [...SECTION_ORDER],
  );
  tops.forEach((top) => expect(top).not.toBeNaN());
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);
});

test('page never scrolls sideways', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('full page screenshot', async ({ page }, info) => {
  await page.screenshot({ path: `e2e/screenshots/${info.project.name}.png`, fullPage: true });
});

for (const id of TWO_LINE_TITLES) {
  test(`title of #${id} sits on two lines`, async ({ page }) => {
    const spans = page.locator(`#${id} h2 > span.block`);
    await expect(spans).toHaveCount(2);
    const [a, b] = await Promise.all([spans.nth(0).boundingBox(), spans.nth(1).boundingBox()]);
    expect(b!.y).toBeGreaterThanOrEqual(a!.y + a!.height - 1);
  });
}

test.describe('hero', () => {
  test('uses the transparent mockup, bottom-anchored and tall', async ({ page }) => {
    const img = page.locator('#hero img');
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    const alpha = await img.evaluate(async (el: HTMLImageElement) => {
      const blob = await (await fetch(el.currentSrc)).blob();
      const bitmap = await createImageBitmap(blob);
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(bitmap, 0, 0);
      const px = (x: number, y: number) => ctx.getImageData(x, y, 1, 1).data[3];
      return { corner: px(2, 2), centre: px(bitmap.width * 0.45, bitmap.height * 0.4) };
    });
    expect(alpha.corner).toBe(0);
    expect(alpha.centre).toBe(255);

    const [hero, box] = await Promise.all([page.locator('#hero').boundingBox(), img.boundingBox()]);
    expect(Math.abs(hero!.y + hero!.height - (box!.y + box!.height))).toBeLessThanOrEqual(2);
    if (getVw(page) >= 1024) expect(hero!.height).toBeGreaterThanOrEqual(700);
  });

  test('text and mockup share a row on desktop and stack below', async ({ page }) => {
    const h1 = await page.locator('#hero h1').boundingBox();
    const img = await page.locator('#hero img').boundingBox();
    if (getVw(page) >= 1024) {
      expect(img!.x).toBeGreaterThan(h1!.x + h1!.width - 40);
    } else {
      expect(img!.y).toBeGreaterThan(h1!.y + h1!.height);
    }
  });
});

test('intro band: pistachio half and background half', async ({ page }) => {
  const left = page.locator('#intro > div > div').first();
  const right = page.locator('#intro > div > div').nth(1);
  const [l, r] = await Promise.all([left.boundingBox(), right.boundingBox()]);
  const lime = await left.evaluate((el) => getComputedStyle(el).backgroundColor);
  const sectionBg = await page
    .locator('#intro')
    .evaluate((el) => getComputedStyle(el).backgroundImage);

  if (getVw(page) >= 768) {
    expect(r!.x).toBeGreaterThan(l!.x + l!.width - 2); // side by side
    expect(sectionBg).toContain('linear-gradient');
    expect(Math.abs(l!.width - r!.width)).toBeLessThanOrEqual(2); // equal halves
  } else {
    expect(r!.y).toBeGreaterThan(l!.y + l!.height - 2); // stacked
    expect(lime).toBe('rgb(201, 241, 76)');
  }
});

test('carousels hide the scrollbar but still scroll', async ({ page }) => {
  for (const id of ['testimonials', 'templates']) {
    const metrics = await page.locator(`#${id} [data-slot="drag-scroll"]`).evaluate((el) => ({
      scrollbar: (el as HTMLElement).offsetHeight - el.clientHeight,
      scrollable: el.scrollWidth > el.clientWidth,
    }));
    expect(metrics.scrollbar).toBe(0);
    expect(metrics.scrollable).toBe(true);
  }
});

test('benefit cards stack on top of each other', async ({ page }) => {
  const cards = page.locator('#overview article');
  await expect(cards).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    expect(await cards.nth(i).evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  }
  await page.evaluate(() => {
    const third = document.querySelectorAll('#overview article')[2] as HTMLElement;
    window.scrollTo({
      top: third.getBoundingClientRect().top + window.scrollY - 220,
      behavior: 'instant',
    });
  });
  await page.waitForTimeout(200);
  const tops = await cards.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
  expect(tops[0]).toBeCloseTo(NAV_OFFSET, 0);
  expect(tops[1]).toBeCloseTo(NAV_OFFSET + STEP.overview, 0);
  expect(tops[2]).toBeGreaterThanOrEqual(NAV_OFFSET + 2 * STEP.overview - 1);
});

test('feature cards stack and the heading stays pinned on desktop', async ({ page }) => {
  const cards = page.locator('#features article');
  await expect(cards).toHaveCount(3);
  await page.evaluate(() => {
    const third = document.querySelectorAll('#features article')[2] as HTMLElement;
    window.scrollTo({
      top: third.getBoundingClientRect().top + window.scrollY - 220,
      behavior: 'instant',
    });
  });
  await page.waitForTimeout(200);
  const tops = await cards.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
  expect(tops[0]).toBeCloseTo(NAV_OFFSET, 0);
  expect(tops[1]).toBeCloseTo(NAV_OFFSET + STEP.features, 0);

  const headingTop = await page
    .locator('#features h2')
    .evaluate((el) => el.parentElement!.getBoundingClientRect().top);
  if (getVw(page) >= 1024) expect(headingTop).toBeCloseTo(112, 0);
});

test('pricing: header row on top, plans below, note centred', async ({ page }) => {
  const section = page.locator('#subscription');
  const h2 = await section.locator('h2').boundingBox();
  const lead = await page.getByText(/30-day money-back guarantee on every paid plan/).boundingBox();
  const plans = section.locator('article');
  await expect(plans).toHaveCount(3);
  const [p1, p2, p3] = await Promise.all([
    plans.nth(0).boundingBox(),
    plans.nth(1).boundingBox(),
    plans.nth(2).boundingBox(),
  ]);
  const note = await page.getByText('Need a custom quote?').boundingBox();
  const vw = getVw(page);

  if (vw >= 1024) {
    expect(Math.abs(h2!.y - lead!.y)).toBeLessThan(40); // title and subtitle share a row
    expect(lead!.x).toBeGreaterThan(h2!.x + h2!.width - 100);
  }
  if (vw >= 1024) {
    expect(p2!.x).toBeGreaterThan(p1!.x + p1!.width - 2); // three plans side by side
    expect(p3!.x).toBeGreaterThan(p2!.x + p2!.width - 2);
  } else {
    expect(p2!.y).toBeGreaterThan(p1!.y + p1!.height - 2); // plans stacked
    expect(p3!.y).toBeGreaterThan(p2!.y + p2!.height - 2);
  }
  expect(p1!.y).toBeGreaterThan(Math.max(h2!.y + h2!.height, lead!.y + lead!.height));
  expect(note!.y).toBeGreaterThan(p3!.y + p3!.height - 2);
  expect(Math.abs(note!.x + note!.width / 2 - vw / 2)).toBeLessThan(vw * 0.06);
});

test('navigation adapts to the viewport', async ({ page }) => {
  const vw = getVw(page);
  const main = page.getByRole('navigation', { name: 'Main' });
  const burger = page.getByRole('button', { name: 'Open menu' });
  if (vw >= 768) {
    await expect(main).toBeVisible();
    await expect(burger).toBeHidden();
    const size = await main
      .getByRole('link')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(12);
  } else {
    await expect(main).toBeHidden();
    await burger.click();
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible();
  }
});

test('FAQ accordion opens and closes', async ({ page }) => {
  const triggers = page.locator('#faq button[data-slot="accordion-trigger"]');
  await expect(triggers.first()).toHaveAttribute('aria-expanded', 'true');
  await triggers.nth(1).click();
  await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(triggers.first()).toHaveAttribute('aria-expanded', 'false');
});

test('every title line stays on one row at any width (never a third line)', async ({ page }) => {
  for (const width of [360, 390, 768, 820, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(150);
    const wrapped = await page.evaluate(() =>
      [...document.querySelectorAll('h2')]
        .filter((h) => h.querySelector('span.block'))
        .flatMap((h) =>
          [...h.querySelectorAll('span.block')].map((span) => {
            const lineHeight = parseFloat(getComputedStyle(span).lineHeight);
            return {
              text: span.textContent,
              rows: Math.round(span.getBoundingClientRect().height / lineHeight),
            };
          }),
        )
        .filter((line) => line.rows > 1),
    );
    expect(wrapped, `wrapped title lines at ${width}px`).toEqual([]);
  }
});

test('intro band, features heading, pricing header and FAQ title are centred below lg', async ({
  page,
}) => {
  const vw = getVw(page);
  test.skip(vw >= 1024, 'centred only on mobile and tablet');
  const aligns = await page.evaluate(() =>
    ['#intro h2', '#intro p', '#features h2', '#subscription h2', '#faq h2'].map((sel) => ({
      sel,
      align: getComputedStyle(document.querySelector(sel)!).textAlign,
    })),
  );
  for (const { sel, align } of aligns) expect(align, sel).toBe('center');
});

test('FAQ shows the full answer for every question', async ({ page }) => {
  const triggers = page.locator('#faq button[data-slot="accordion-trigger"]');
  const count = await triggers.count();
  for (let i = 0; i < count; i++) {
    if (i > 0) await triggers.nth(i).click(); // the first answer is open by default
    await page.waitForTimeout(450); // let the open animation finish
    const clipped = await page.evaluate((index) => {
      const item = document.querySelectorAll('#faq [data-slot="accordion-item"]')[index];
      const panel = item.querySelector('[data-slot="accordion-content"]') as HTMLElement;
      const inner = panel.firstElementChild as HTMLElement;
      return Math.round(inner.scrollHeight - panel.getBoundingClientRect().height);
    }, i);
    expect(clipped, `answer ${i + 1} is clipped`).toBeLessThanOrEqual(1);
  }
});

test('footer content is centred on mobile', async ({ page }) => {
  test.skip(getVw(page) >= 768, 'centred only on mobile');
  const aligns = await page.evaluate(() => {
    const footer = document.querySelector('footer')!;
    return [
      footer.querySelector('h2')!,
      footer.querySelector('p')!,
      footer.querySelector('nav')!,
      footer.querySelector('nav a')!,
      [...footer.querySelectorAll('p')].at(-1)!,
    ].map((el) => getComputedStyle(el).textAlign);
  });
  for (const align of aligns) expect(align).toBe('center');
});

test('hero text and buttons are centred below lg', async ({ page }) => {
  const vw = getVw(page);
  test.skip(vw >= 1024, 'centred only on mobile and tablet');
  const m = await page.evaluate(() => {
    const centre = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.x + r.width / 2;
    };
    const hero = document.querySelector('#hero')!;
    const buttons = [...hero.querySelectorAll('a')].slice(0, 2);
    const left = buttons[0].getBoundingClientRect().left;
    const right = buttons[1].getBoundingClientRect().right;
    return {
      h1: getComputedStyle(hero.querySelector('h1')!).textAlign,
      p: getComputedStyle(hero.querySelector('p')!).textAlign,
      buttonsCentre: (left + right) / 2,
      viewport: window.innerWidth,
      pCentre: centre(hero.querySelector('p')!),
    };
  });
  expect(m.h1).toBe('center');
  expect(m.p).toBe('center');
  expect(Math.abs(m.buttonsCentre - m.viewport / 2)).toBeLessThan(4);
  expect(Math.abs(m.pCentre - m.viewport / 2)).toBeLessThan(4);
});

test('footer link groups stack in one column on mobile', async ({ page }) => {
  test.skip(getVw(page) >= 640, 'one column only on mobile');
  const tops = await page.evaluate(() =>
    [...document.querySelectorAll('footer nav')].map((nav) => {
      const r = nav.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), h: Math.round(r.height) };
    }),
  );
  expect(tops).toHaveLength(3);
  for (let i = 1; i < tops.length; i++) {
    expect(tops[i].x).toBe(tops[0].x); // same column
    expect(tops[i].y).toBeGreaterThanOrEqual(tops[i - 1].y + tops[i - 1].h); // stacked
  }
});
