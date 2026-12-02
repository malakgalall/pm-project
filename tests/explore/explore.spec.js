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
  // signup variants
  await page.goto('/#/signup'); await page.waitForTimeout(800);
  await tryClick(page, btn(page, /^Club/), 'club'); await dump(page, 'SIGNUP CLUB SELECTED');
  await tryClick(page, btn(page, /^Athlete/), 'athlete');
  await page.getByLabel('Date of birth').fill('2012-05-05').catch(()=>{}); await page.waitForTimeout(400);
  await dump(page, 'SIGNUP ATHLETE UNDER 18');
  // login invalid
  await page.goto('/#/login'); await page.waitForTimeout(800);
  await page.getByLabel('Email address').fill('omar-at-example'); await page.getByLabel('Password').fill('abcdef1');
  await tryClick(page, btn(page, /^Log in$/), 'login'); await dump(page, 'LOGIN INVALID');
  // demo accounts
  for (const who of ['Omar Hassan', 'Karim Adel', 'Smouha SC', 'Mona Ibrahim']) {
    await demo(page, who); await dump(page, 'DEMO ' + who);
  }
  // scout discover flow
  await demo(page, 'Karim Adel');
  await tryClick(page, page.getByText(/^Goalkeeper$/).first(), 'gk'); await dump(page, 'DISCOVER GK');
  await tryClick(page, page.getByText(/clear all/i).first(), 'clear');
  await tryClick(page, btn(page, /^Shortlist$/), 'shortlist'); await dump(page, 'DISCOVER AFTER SHORTLIST');
  await tryClick(page, page.getByRole('link', { name: /view profile/i }).or(btn(page, /view profile/i)).first(), 'viewprofile');
  await dump(page, 'PROFILE');
  // athlete flows
  await demo(page, 'Omar Hassan');
  await tryClick(page, btn(page, /apply/i), 'apply'); await dump(page, 'OPP AFTER APPLY');
  await page.reload(); await page.waitForTimeout(1000); await dump(page, 'OPP AFTER RELOAD');
  for (const r of ['#/messages', '#/profile/edit', '#/shortlist', '#/opportunities/new', '#/admin']) {
    await page.goto('/' + r); await page.waitForTimeout(800); await dump(page, 'ROUTE ' + r);
  }
});
