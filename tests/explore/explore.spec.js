// Temporary diagnostic: prints the real labels on each prototype screen.
const { test } = require('@playwright/test');

async function dump(page, tag) {
  const info = await page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const name = (e) => (e.getAttribute('aria-label') || e.innerText || e.value || e.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    const q = (s) => [...document.querySelectorAll(s)].filter(vis);
    return {
      url: location.href,
      buttons: q('button,[role=button],a').map(e => `${e.tagName.toLowerCase()}${e.disabled ? '[disabled]' : ''}:${name(e)}`),
      inputs: q('input,textarea,select').map(e => {
        const lab = e.id && document.querySelector(`label[for="${e.id}"]`);
        return `${e.tagName.toLowerCase()}[${e.type || ''}] label=${lab ? lab.innerText.trim() : ''} ph=${e.placeholder || ''} aria=${e.getAttribute('aria-label') || ''}`;
      }),
      clickables: q('[onclick],div[class*=card],div[class*=chip],span[class*=chip]').slice(0, 40).map(name),
      text: document.body.innerText.replace(/\n+/g, ' | ').slice(0, 2500),
    };
  });
  console.log(`\n===== ${tag} =====\n` + JSON.stringify(info, null, 1));
}

async function clickText(page, re) {
  const loc = page.getByText(re).first();
  await loc.click({ timeout: 5000 }).catch(e => console.log('CLICK FAIL', re, e.message.split('\n')[0]));
  await page.waitForTimeout(600);
}

test('explore', async ({ page }) => {
  test.setTimeout(240000);
  await page.goto('/'); await page.waitForTimeout(1500);
  await dump(page, 'LANDING');
  await clickText(page, /^log in$/i); await dump(page, 'AFTER LOG IN');
  await page.goto('/'); await page.waitForTimeout(800);
  await clickText(page, /looking for talent/i); await dump(page, 'AFTER LOOKING FOR TALENT');
  await page.goto('/'); await page.waitForTimeout(800);
  await clickText(page, /^Athletes$/i); await dump(page, 'AFTER ATHLETES CARD');
  await clickText(page, /^Club$/i); await dump(page, 'SIGNUP CLUB');
});
