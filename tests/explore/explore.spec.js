// Temporary diagnostic: prints the real labels on each prototype screen.
const { test } = require('@playwright/test');

async function dump(page, tag) {
  const info = await page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const name = (e) => (e.getAttribute('aria-label') || e.innerText || e.value || e.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    const q = (s) => [...document.querySelectorAll(s)].filter(vis);
    return {
      url: location.href,
      buttons: q('button,[role=button],a').map(e => `${e.tagName.toLowerCase()}${e.disabled ? '[disabled]' : ''}${e.getAttribute('aria-pressed')?'[pressed='+e.getAttribute('aria-pressed')+']':''}${e.className&&/active|selected|on\b/.test(e.className)?'[active]':''}:${name(e)}${e.getAttribute('href')?' ->'+e.getAttribute('href'):''}`),
      inputs: q('input,textarea,select').map(e => {
        const lab = e.id && document.querySelector(`label[for="${e.id}"]`);
        return `${e.tagName.toLowerCase()}[${e.type || ''}] label=${lab ? lab.innerText.trim() : ''} ph=${e.placeholder || ''} aria=${e.getAttribute('aria-label') || ''}`;
      }),
      clickables: q('[onclick],div[class*=card],div[class*=chip],span[class*=chip]').slice(0, 40).map(name),
      text: document.body.innerText.replace(/\n+/g, ' | ').slice(0, 1800),
    };
  });
  console.log(`\n===== ${tag} =====\n` + JSON.stringify(info, null, 1));
}

async function clickText(page, re) {
  const loc = page.getByText(re).first();
  await loc.click({ timeout: 5000 }).catch(e => console.log('CLICK FAIL', re, e.message.split('\n')[0]));
  await page.waitForTimeout(600);
}


const btn = (page, re) => page.getByRole('button', { name: re }).first();
async function tryClick(page, loc, label) {
  await loc.click({ timeout: 4000 }).catch(e => console.log('CLICK FAIL', label, e.message.split('\n')[0]));
  await page.waitForTimeout(500);
}
async function demo(page, who) {
  await page.goto('/#/login'); await page.waitForTimeout(800);
  await tryClick(page, btn(page, new RegExp(who)), who);
}


test('explore', async ({ page }) => {
  test.setTimeout(300000);
  await page.goto('/#/signup'); await page.waitForTimeout(800);
  const club = page.getByRole('button', { name: /^Club/ });
  console.log('CLUB attrs before', await club.evaluate(e => e.outerHTML.slice(0, 300)));
  await club.click(); await page.waitForTimeout(500);
  console.log('CLUB attrs after', await club.evaluate(e => e.outerHTML.slice(0, 300)));
  await dump(page, 'SIGNUP CLUB');
  await page.goto('/#/login'); await page.waitForTimeout(800);
  await page.getByLabel('Email address').fill('omar-at-example'); await page.getByLabel('Password').fill('abcdef1');
  await page.getByRole('button', { name: /^Log in$/ }).click(); await page.waitForTimeout(500);
  console.log('VALIDATION', await page.getByLabel('Email address').evaluate(e => e.validationMessage), 'URL', page.url());
  await page.getByLabel('Email address').fill('new@example.com'); await page.getByLabel('Password').fill('abc');
  await page.getByRole('button', { name: /^Log in$/ }).click(); await page.waitForTimeout(800);
  await dump(page, 'LOGIN SHORT PASSWORD');
  await page.getByLabel('Password').fill('abcdef1');
  await page.getByRole('button', { name: /^Log in$/ }).click(); await page.waitForTimeout(800);
  await dump(page, 'LOGIN VALID');
  await demo(page, 'Karim Adel');
  for (const r of ['#/discover', '#/athlete-profile', '#/scout-messages', '#/opportunities', '#/post-opportunity', '#/edit-profile']) {
    await page.goto('/' + r); await page.waitForTimeout(900); await dump(page, 'KARIM ' + r);
  }
  await page.goto('/#/discover'); await page.waitForTimeout(800);
  await tryClick(page, page.getByRole('button', { name: /^Goalkeeper$/ }), 'gk btn'); await dump(page, 'DISCOVER GK');
  await page.goto('/#/opportunities'); await page.waitForTimeout(800);
  await tryClick(page, page.getByRole('button', { name: /apply/i }).first(), 'apply'); await dump(page, 'OPP APPLIED');
  await page.goto('/#/admin'); await page.waitForTimeout(800);
  await tryClick(page, page.getByRole('button', { name: /^Reports$/ }), 'reports'); await dump(page, 'ADMIN REPORTS');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/home'); await page.waitForTimeout(800); await dump(page, 'MOBILE HOME');
  console.log('MOBILE overflow', await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  await page.goto('/#/discover'); await page.waitForTimeout(800);
  console.log('MOBILE discover overflow', await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
});
