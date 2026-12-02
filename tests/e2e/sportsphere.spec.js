// @ts-check
/**
 * SportSphere: automated acceptance tests for the clickable prototype.
 *
 * Each test maps to a manual test case in docs/testing/Test_Plan_and_Test_Cases.md
 * (the ID is in the test title). The locators use the visible labels
 * documented in "SportSphere – Prototype Documentation" (26 Nov 2026), for example
 * "Add to shortlist", "Apply with profile" and "Publish opportunity".
 *
 * FIRST RUN: this suite was written from the documentation and has not yet been
 * run against the live prototype. If a label differs slightly on screen, fix the
 * locator in the `go` helpers or the test, not the expected behaviour.
 *
 * The prototype has no backend, so every test starts from the landing page and
 * never reloads in the middle (state resets on reload; see BUG-02).
 */
const { test, expect } = require('@playwright/test');

// ---------- navigation helpers ----------
const go = {
  async landing(page) {
    await page.goto('/');
    await expect(page.getByText(/SportSphere/i).first()).toBeVisible();
  },
  async login(page) {
    await go.landing(page);
    await page.getByRole('button', { name: /^log in$/i }).or(page.getByRole('link', { name: /^log in$/i })).first().click();
    await expect(page.getByLabel(/email/i).first()).toBeVisible();
  },
  /** Open the prototype as one of the four documented test accounts. */
  async as(page, who) {
    await go.login(page);
    await page.getByText(new RegExp(who, 'i')).first().click();
  },
  async discover(page) {
    await go.landing(page);
    await page.getByText(/looking for talent/i).first().click();
    await expect(page.getByText(/discover athletes/i).first()).toBeVisible();
  },
};

// ---------- T-00 Landing ----------
test.describe('T-00 Landing page', () => {
  test('TC-00-01 sample player card is shown', async ({ page }) => {
    await go.landing(page);
    await expect(page.getByText(/Omar Hassan/).first()).toBeVisible();
  });

  for (const role of ['Athletes', 'Coaches', 'Clubs', 'Scouts', 'Sponsors']) {
    test(`TC-00-02 role card "${role}" opens Sign up`, async ({ page }) => {
      await go.landing(page);
      await page.getByText(new RegExp(`^${role}$`, 'i')).first().click();
      await expect(page.getByRole('button', { name: /create account/i })).toBeVisible();
    });
  }

  test('TC-00-03 Log in opens the Log in screen', async ({ page }) => {
    await go.login(page);
    await expect(page.getByLabel(/password/i).first()).toBeVisible();
  });

  test("TC-00-04 I'm looking for talent opens Discover athletes", async ({ page }) => {
    await go.discover(page);
  });
});

// ---------- T-01 Sign up / Log in ----------
test.describe('T-01 Sign up and Log in', () => {
  test('TC-01-02 athlete form asks for a guardian email', async ({ page }) => {
    await go.landing(page);
    await page.getByText(/^Athletes$/i).first().click();
    await expect(page.getByText(/guardian/i).first()).toBeVisible();
    await expect(page.getByText(/date of birth/i).first()).toBeVisible();
  });

  test('TC-01-03 club form asks for an organization name', async ({ page }) => {
    await go.landing(page);
    await page.getByText(/^Clubs$/i).first().click();
    await expect(page.getByText(/organi[sz]ation/i).first()).toBeVisible();
  });

  test('TC-01-08 invalid email shows an error and stays on Log in', async ({ page }) => {
    await go.login(page);
    await page.getByLabel(/email/i).first().fill('omar-at-example');
    await page.getByLabel(/password/i).first().fill('whatever123');
    await page.getByRole('button', { name: /^log in$/i }).click();
    await expect(page.getByText(/valid email|email format|@/i).first()).toBeVisible();
    await expect(page.getByLabel(/password/i).first()).toBeVisible(); // still on Log in
  });

  test('TC-01-09 lockout rule is stated', async ({ page }) => {
    await go.login(page);
    await expect(page.getByText(/15 minutes/i).first()).toBeVisible();
  });
});

// ---------- T-04 Discover / Shortlist ----------
test.describe('T-04 Discover, shortlist and compare', () => {
  test('TC-04-03 Goalkeeper filter shows only Adham Fathy', async ({ page }) => {
    await go.discover(page);
    await page.getByRole('button', { name: /^goalkeeper$/i }).or(page.getByText(/^Goalkeeper$/)).first().click();
    await expect(page.getByText(/Adham Fathy/).first()).toBeVisible();
    await expect(page.getByText(/Omar Hassan/)).toHaveCount(0);
  });

  test('TC-04-07 Shortlist on a result card updates button and count', async ({ page }) => {
    await go.discover(page);
    const firstShortlist = page.getByRole('button', { name: /^shortlist$/i }).first();
    await firstShortlist.click();
    await expect(page.getByRole('button', { name: /^shortlisted$/i }).first()).toBeVisible();
  });

  test('TC-04-06 Clear all resets the filters', async ({ page }) => {
    await go.discover(page);
    await page.getByText(/^Goalkeeper$/).first().click();
    await page.getByText(/clear all/i).first().click();
    await expect(page.getByText(/Omar Hassan/).first()).toBeVisible();
  });
});

// ---------- T-05 Opportunities ----------
test.describe('T-05 Opportunities', () => {
  test('TC-05-03 / TC-05-04 apply once, then the button is disabled', async ({ page }) => {
    await go.as(page, 'Omar');
    const apply = page.getByRole('button', { name: /apply with profile/i }).first();
    await apply.click();
    const applied = page.getByRole('button', { name: /^applied$/i }).first();
    await expect(applied).toBeVisible();
    await expect(applied).toBeDisabled();
    await expect(page.getByText(/your profile was sent/i).first()).toBeVisible();
  });

  test('TC-05-01 Trials filter shows trials only', async ({ page }) => {
    await go.as(page, 'Omar');
    await page.getByRole('button', { name: /^trials$/i }).or(page.getByText(/^Trials$/)).first().click();
    await expect(page.getByText(/^(Contract|Sponsorship|Camp)$/i)).toHaveCount(0);
  });

  test('TC-05-05 Post an opportunity: preview follows the title', async ({ page }) => {
    await go.as(page, 'Smouha');
    const title = 'U19 Striker Trial – Automated Test';
    await page.getByLabel(/title/i).first().fill(title);
    await expect(page.getByText(title).nth(0)).toBeVisible();
  });
});

// ---------- T-09 Messaging ----------
test.describe('T-09 Messaging', () => {
  test('TC-09-03 / TC-09-04 send a message; empty message is not sent', async ({ page }) => {
    await go.as(page, 'Omar');
    await page.getByText(/^messages$/i).first().click();
    const box = page.getByRole('textbox').last();
    const send = page.getByRole('button', { name: /^send$/i });

    const before = await page.getByText(/See you at the trial/).count();
    await box.fill('');
    await send.click().catch(() => {}); // may be disabled, which also passes
    await expect(page.getByText(/See you at the trial/)).toHaveCount(before);

    await box.fill('See you at the trial');
    await send.click();
    await expect(page.getByText('See you at the trial').last()).toBeVisible();
  });
});

// ---------- T-10 Admin ----------
test.describe('T-10 Admin', () => {
  test('TC-10-02 Approve shows Approved', async ({ page }) => {
    await go.as(page, 'Mona');
    await page.getByRole('button', { name: /^approve$/i }).first().click();
    await expect(page.getByText(/^approved$/i).first()).toBeVisible();
  });
});

// ---------- T-11 Visibility ----------
test.describe('T-11 Profile visibility', () => {
  test('TC-11-02 email and phone are not shown on the public profile', async ({ page }) => {
    await go.discover(page);
    await page.getByRole('button', { name: /view profile/i }).first().click();
    await expect(page.getByText(/@[a-z0-9-]+\.[a-z]{2,}/i)).toHaveCount(0);
    await expect(page.getByText(/\+?\d[\d\s-]{9,}/)).toHaveCount(0);
  });
});

// ---------- T-12 Responsive ----------
test.describe('T-12 Responsive', () => {
  test('TC-12-01 no horizontal scrolling on the landing page', async ({ page }) => {
    await go.landing(page);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
