// @ts-check
/**
 * SportSphere: extended acceptance, accessibility, keyboard and performance tests.
 * Covers the test cases in docs/testing/Test_Plan_and_Test_Cases.md that the
 * core suite (sportsphere.spec.js) does not. Lines starting with "METRIC" are
 * measured values that are copied into the test plan.
 */
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

async function demo(page, who) {
  await page.goto('./#/login', { waitUntil: 'load' });
  const account = page.getByRole('button', { name: new RegExp(who) });
  await account.waitFor({ timeout: 20_000 });
  await account.click();
  await page.waitForURL(/#\/(dashboard|admin|opportunities|discover|post-opportunity|edit-profile)/);
}
const bodyText = (page) => page.locator('body').innerText();
async function number(page, label) {
  const m = (await bodyText(page)).match(new RegExp(`(\\d+)\\s*\\n+\\s*${label}`));
  return m ? Number(m[1]) : NaN;
}
async function signup(page, role, extra = async () => {}) {
  await page.goto('./#/signup', { waitUntil: 'load' });
  await page.getByRole('button', { name: new RegExp(`^${role}`) }).click();
  await page.getByLabel('Full name').fill('Test User');
  await page.getByLabel('Email address').fill('test.user@example.com');
  await page.getByLabel('Password').fill('secret123');
  await page.getByLabel('City').fill('Cairo, Egypt');
  await extra();
  await page.getByRole('checkbox').last().check();
  await page.getByRole('button', { name: /Create account/ }).click();
}

// ---------- T-01 Sign up / Log in ----------
test.describe('T-01 extended', () => {
  test('TC-01-04 athlete sign-up opens the profile builder', async ({ page }) => {
    await signup(page, 'Athlete', () => page.getByLabel('Date of birth').fill('2004-03-10'));
    await expect(page).toHaveURL(/#\/edit-profile/);
  });
  test('TC-01-05 club sign-up opens Post an opportunity', async ({ page }) => {
    await signup(page, 'Club', () => page.getByLabel('Organisation name').fill('Test FC'));
    await expect(page).toHaveURL(/#\/post-opportunity/);
  });
  for (const role of ['Coach', 'Scout', 'Sponsor']) {
    test(`TC-01-06 ${role.toLowerCase()} sign-up opens Discover athletes`, async ({ page }) => {
      await signup(page, role, async () => {
        if (role === 'Sponsor') await page.getByLabel('Organisation name').fill('Test Brand');
      });
      await expect(page).toHaveURL(/#\/discover/);
    });
  }
  test('TC-01-07 valid log in opens the workspace', async ({ page }) => {
    await page.goto('./#/login');
    await page.getByLabel('Email address').fill('omar.hassan@example.com');
    await page.getByLabel('Password').fill('secret123');
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await expect(page).toHaveURL(/#\/(dashboard|admin)/);
    await expect(page.getByText(/Good to see you|Admin workspace/).first()).toBeVisible();
  });
});

// ---------- T-02 Build profile ----------
test.describe('T-02 extended', () => {
  test('TC-02-01 profile completeness is shown', async ({ page }) => {
    await demo(page, 'Omar Hassan');
    await page.goto('./#/dashboard');
    await expect(page.getByText('Profile strength')).toBeVisible();
    await expect(page.getByText('Profile progress')).toBeVisible();
  });
  test('TC-02-02 / TC-02-05 basic fields accept input and Save keeps them', async ({ page }) => {
    await demo(page, 'Omar Hassan');
    await page.goto('./#/edit-profile');
    await page.getByLabel('City').fill('Giza, Egypt');
    await page.getByLabel('Position / event').fill('Left winger');
    await page.getByRole('button', { name: /Save profile/ }).click();
    await page.goto('./#/athlete-profile');
    await expect(page.getByText('Left winger').first()).toBeVisible();
    await expect(page.getByText(/Giza/).first()).toBeVisible();
  });
});

// ---------- T-03 Public profile ----------
test.describe('T-03 extended', () => {
  test('TC-03-04 stats, achievements and skills sections are shown', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/athlete-profile');
    for (const t of ['Season statistics', 'Achievements', 'Match footage']) {
      await expect(page.getByRole('heading', { name: t }).first()).toBeVisible();
    }
    await expect(page.locator('.skill-tag').first()).toBeVisible();
  });
});

// ---------- T-04 Discover / Shortlist ----------
test.describe('T-04 extended', () => {
  test('TC-04-01 shortlist from a profile', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/discover');
    // open an athlete who is not saved yet (Mostafa Nabil)
    await page.locator('article', { hasText: 'Mostafa Nabil' }).getByRole('link', { name: /View profile/ }).click();
    const btn = page.locator('[data-action="shortlist"]').first();
    await expect(btn).toContainText('Add to shortlist');
    await btn.click();
    await expect(btn).toContainText('Shortlisted');
  });
  test('TC-04-02 / TC-09-05 Message on a profile opens the scout inbox on that athlete', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/athlete-profile');
    await page.getByRole('button', { name: /^Message/ }).click();
    await expect(page).toHaveURL(/#\/scout-messages/);
    await expect(page.locator('.chat-head')).toContainText('Omar Hassan');
  });
  test('TC-04-04 no results shows advice', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/discover');
    await page.locator('#discover-query').fill('zzzz-nobody');
    await expect(page.getByText('No athletes match these filters')).toBeVisible();
    await expect(page.getByText(/widening the age range/)).toBeVisible();
  });
  test('TC-04-08 comparison table lists every saved athlete', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/shortlist');
    const saved = await page.getByRole('button', { name: /^Remove / }).count();
    await expect(page.getByRole('heading', { name: 'Quick comparison' })).toBeVisible();
    const rows = page.locator('table').last().locator('tbody tr');
    await expect(rows).toHaveCount(saved);
  });
  test('TC-04-09 private note is kept after reload', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/shortlist');
    const note = page.getByPlaceholder('Add a note…').first();
    await note.fill('Watch the Saturday session');
    await page.reload();
    await expect(page.getByPlaceholder('Add a note…').first()).toHaveValue('Watch the Saturday session');
  });
  test('TC-04-11 empty shortlist points back to Discover', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/shortlist');
    const removes = page.getByRole('button', { name: /^Remove / });
    while (await removes.count()) await removes.first().click();
    await expect(page.getByText('Your shortlist is waiting')).toBeVisible();
    await page.getByRole('link', { name: /Discover athletes/ }).last().click();
    await expect(page).toHaveURL(/#\/discover/);
  });
});

// ---------- T-05 Opportunities ----------
test.describe('T-05 extended', () => {
  test('TC-05-02 opportunity card shows its key facts', async ({ page }) => {
    await demo(page, 'Omar Hassan');
    await page.goto('./#/opportunities');
    const card = page.locator('.opportunity-card', { hasText: 'Youth contract — right winger' });
    for (const t of ['Tanta SC', 'Tanta', 'Contract', '18–20', 'Apply by 31 Dec 2026']) await expect(card).toContainText(t);
  });
  test('TC-05-04 an opportunity cannot be applied to twice', async ({ page }) => {
    await demo(page, 'Omar Hassan');
    await page.goto('./#/opportunities');
    const card = page.locator('.opportunity-card', { hasText: 'Youth contract — right winger' });
    await card.getByRole('button', { name: 'View and apply' }).click();
    await page.getByRole('button', { name: 'Submit application' }).click();
    await expect(card.getByRole('button', { name: 'View and apply' })).toHaveCount(0);
    await expect(card).toContainText('Applied');
    await expect(page.getByText('Your applications')).toBeVisible();
  });
  test('TC-05-06 eligibility and safety options can be selected', async ({ page }) => {
    await demo(page, 'Smouha SC');
    await page.goto('./#/post-opportunity');
    await expect(page.getByText('Eligibility and safety')).toBeVisible();
    const boxes = page.getByRole('checkbox');
    expect(await boxes.count()).toBeGreaterThan(0);
    for (const b of await boxes.all()) { await b.check(); await expect(b).toBeChecked(); }
  });
});

// ---------- T-09 Messaging ----------
test.describe('T-09 extended', () => {
  test('TC-09-01 notifications open from the bell', async ({ page }) => {
    await demo(page, 'Omar Hassan');
    await page.getByRole('button', { name: 'Notifications' }).click();
    await expect(page.getByRole('dialog')).toContainText(/viewed your profile|updated an opportunity/);
  });
  test('TC-09-02 switching conversation shows its messages and role', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/scout-messages');
    await page.locator('.conversation-item', { hasText: 'Smouha SC' }).click();
    await expect(page.locator('.conversation-item.active')).toContainText('Smouha SC');
    await expect(page.locator('.chat-head')).toContainText('Club');
    await expect(page.locator('#chat-thread')).toContainText('shortlisted two of the wingers');
  });
  test('TC-09-07 safety reminder is shown in every thread', async ({ page }) => {
    await demo(page, 'Karim Adel');
    await page.goto('./#/scout-messages');
    await expect(page.locator('.chat-note')).toContainText(/Keep communication on SportSphere/);
    await expect(page.locator('.chat-note')).toContainText(/minors/);
  });
});

// ---------- T-10 Admin ----------
test.describe('T-10 extended', () => {
  test('TC-10-01 admin counters are shown', async ({ page }) => {
    await demo(page, 'Mona Ibrahim');
    for (const l of ['Pending verification requests', 'Open reports', 'Approved in this session']) {
      expect(await number(page, l)).not.toBeNaN();
    }
  });
  test('TC-10-03 Reject lowers the pending counter and shows Rejected', async ({ page }) => {
    await demo(page, 'Mona Ibrahim');
    const before = await number(page, 'Pending verification requests');
    await page.getByRole('button', { name: 'Reject' }).first().click();
    await expect.poll(() => number(page, 'Pending verification requests')).toBe(before - 1);
    await expect(page.getByText('Rejected', { exact: true }).first()).toBeVisible();
  });
  for (const [action, outcome] of [['Remove content', 'Content removed'], ['Suspend account', 'Account suspended'], ['Dismiss report', 'Dismissed']]) {
    test(`TC-10-04 report action "${action}" is recorded`, async ({ page }) => {
      await demo(page, 'Mona Ibrahim');
      await page.getByRole('button', { name: 'Reports' }).click();
      const before = await number(page, 'Open reports');
      await page.getByRole('button', { name: action }).first().click();
      await expect.poll(() => number(page, 'Open reports')).toBe(before - 1);
      await expect(page.getByText(outcome, { exact: true }).first()).toBeVisible();
    });
  }
});

// ---------- T-12 Responsive, keyboard, accessibility, performance ----------
test.describe('T-12 extended', () => {
  test('TC-12-02 tablet width: no sideways scrolling on key screens', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await demo(page, 'Karim Adel');
    for (const r of ['#/home', '#/discover', '#/opportunities', '#/scout-messages', '#/shortlist', '#/athlete-profile']) {
      await page.goto('./' + r);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, r).toBeLessThanOrEqual(1);
    }
  });

  test('TC-12-05 keyboard only: log in and apply with Tab and Enter', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Keyboard check runs on desktop');
    await page.goto('./#/login', { waitUntil: 'load' });
    const tabTo = async (re, max = 60) => {
      for (let i = 0; i < max; i++) {
        await page.keyboard.press('Tab');
        const info = await page.evaluate(() => {
          const e = document.activeElement;
          if (!e) return { text: '', ring: false };
          const cs = getComputedStyle(e);
          return { text: (e.innerText || e.getAttribute('aria-label') || '').trim(), ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== 'none' };
        });
        if (re.test(info.text)) return info;
      }
      throw new Error('Could not reach ' + re + ' with Tab');
    };
    const demoBtn = await tabTo(/Omar Hassan/);
    expect(demoBtn.ring, 'visible focus ring on demo account').toBe(true);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#\/opportunities/);
    const apply = await tabTo(/View and apply/);
    expect(apply.ring, 'visible focus ring on View and apply').toBe(true);
    await page.keyboard.press('Enter');
    await tabTo(/Submit application/, 10);
    await page.keyboard.press('Enter');
    await expect(page.getByText('Application submitted')).toBeVisible();
  });

  for (const [name, who, route] of [['Landing', null, '#/home'], ['Discover athletes', 'Karim Adel', '#/discover'], ['Opportunities', 'Omar Hassan', '#/opportunities'], ['Log in', null, '#/login']]) {
    test(`TC-12-06 accessibility scan (axe): ${name}`, async ({ page }, info) => {
      if (who) await demo(page, who);
      await page.goto('./' + route, { waitUntil: 'load' });
      await page.waitForTimeout(500);
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
      const by = (lvl) => res.violations.filter((v) => v.impact === lvl);
      console.log(`METRIC axe ${info.project.name} ${name} critical=${by('critical').length} serious=${by('serious').length} moderate=${by('moderate').length} minor=${by('minor').length} passes=${res.passes.length} :: ${res.violations.map((v) => `${v.id}(${v.impact},${v.nodes.length})`).join(' ')}`);
      await info.attach('axe.json', { body: JSON.stringify(res.violations, null, 2), contentType: 'application/json' });
      expect(by('critical'), 'critical accessibility violations').toHaveLength(0);
      expect(by('serious'), 'serious accessibility violations').toHaveLength(0);
    });
  }

  test('TC-12-07 page load: Largest Contentful Paint under 3 s', async ({ page, browserName }, info) => {
    test.skip(browserName !== 'chromium', 'LCP is measured in Chromium');
    await page.goto('./', { waitUntil: 'load' });
    const lcp = await page.evaluate(() => new Promise((resolve) => {
      let v = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) v = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      setTimeout(() => resolve(v), 1500);
    }));
    const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return n ? Math.round(n.domContentLoadedEventEnd) : -1; });
    console.log(`METRIC perf ${info.project.name} url=${page.url()} LCP_ms=${Math.round(lcp)} DOMContentLoaded_ms=${nav}`);
    expect(lcp).toBeGreaterThan(0);
    expect(lcp).toBeLessThan(3000);
  });
});
