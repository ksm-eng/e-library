const { chromium } = require('playwright');
const S='/tmp/claude-0/s/989123543415/scratchpad/v12-';
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type()==='error' && errs.push(m.text()));
  const navc = async (sel) => { if (await pg.$('#swx')) { await pg.click('#swx'); await pg.waitForTimeout(200); } if (await pg.$eval('body', b=>b.classList.contains('barshut'))) await pg.click('#barbtn'); await pg.click(sel, {timeout:4000}); };
  await pg.goto('http://localhost:4175/'); await pg.waitForTimeout(800);
  console.log('login has create form?', !!(await pg.$('#nf')), '|', (await pg.textContent('.login')).replace(/\s+/g,' ').slice(0,120));
  await pg.screenshot({ path: S+'login.png' });
  await pg.click('#tgo'); await pg.fill('#tp', '123456'); await pg.click('#tf button[type=submit]'); await pg.waitForTimeout(500);
  await pg.fill('#sn', '김민지'); await pg.fill('#sp', '12'); await pg.click('#sf button[type=submit]'); console.log('bad pin msg', await pg.textContent('#smsg'));
  await pg.fill('#sp', '1234'); await pg.selectOption('#sl', '1'); await pg.click('#sf button[type=submit]'); await pg.waitForTimeout(400);
  console.log('rows', await pg.$$eval('table.t tbody tr', a=>a.map(r=>r.innerText.split('\t')[0]).join(',')));
  await pg.screenshot({ path: S+'students.png' });
  await navc('#logout'); await pg.waitForTimeout(400);
  await pg.click('[data-pick]'); await pg.fill('#pin', '1234'); await pg.click('#pf button[type=submit]'); await pg.waitForTimeout(800);
  const open = async (id, step) => { await navc('#nav [data-v="lib"]').catch(()=>{}); await pg.waitForTimeout(300);
    await pg.evaluate(()=>{}); await pg.click(`[data-info="${id}"]`).catch(async()=>{ const L=id[1]; await pg.click(`[data-flv="${L}"]`); await pg.waitForTimeout(400); await pg.click('#more').catch(()=>{}); await pg.click(`[data-info="${id}"]`); });
    await pg.waitForTimeout(300); await pg.click('#infogo'); await pg.waitForTimeout(400);
    await pg.click(`[data-step="${step}"]`); await pg.waitForTimeout(300); if (await pg.$('#introgo')) { await pg.click('#introgo'); await pg.waitForTimeout(300); } };
  const D='/tmp/claude-0/s/989123543415/scratchpad/';
  await navc('#nav [data-v="lib"]').catch(()=>{}); await pg.waitForTimeout(600);
  await pg.click('[data-info="L1-000"]'); await pg.waitForTimeout(300); await pg.click('#infogo'); await pg.waitForTimeout(120); await pg.screenshot({path:D+'grow-mid.png'});
  await pg.waitForTimeout(500); console.log('studywin', await pg.$eval('body', b=>b.classList.contains('studywin')));
  await pg.click('[data-step="eye"]'); await pg.waitForTimeout(300); if (await pg.$('#introgo')) { await pg.click('#introgo'); await pg.waitForTimeout(300); }
  for (let i=0;i<10;i++){ if (await pg.$('#toquiz')) break; await pg.click('#next').catch(()=>{}); await pg.waitForTimeout(150); }
  await pg.click('#toquiz'); await pg.waitForTimeout(300);
  console.log('eyepop', await pg.$eval('#sdt', e=>e.textContent).catch(()=>'none'), '|', await pg.$eval('#sdgo', e=>e.textContent).catch(()=>''));
  await pg.screenshot({path:D+'eyepop.png'});
  await pg.click('#sdgo'); await pg.waitForTimeout(300); if (await pg.$('#introgo')) { await pg.click('#introgo'); await pg.waitForTimeout(300); }
  console.log('now view word?', !!(await pg.$('.wm')));
  // solve word match by reading data
  for (let guard=0; guard<12 && !(await pg.$('.stepfin')); guard++) {
    const pairs = await pg.evaluate(()=>{ const L=[...document.querySelectorAll('[data-wl]:not([disabled])')]; return L.map(x=>x.dataset.wl); });
    for (const i of pairs) { await pg.click(`[data-wl="${i}"]`); await pg.waitForTimeout(80); await pg.click(`[data-wr="${i}"]`); await pg.waitForTimeout(120); }
    await pg.waitForTimeout(700); if (await pg.$('.stepfin')) break; if (await pg.$('#wnext')) { await pg.click('#wnext'); await pg.waitForTimeout(300); }
  }
  console.log('wordpop', await pg.$eval('#sdt', e=>e.textContent).catch(()=>'none'), '|', await pg.$eval('.stepfin p', e=>e.innerText.replace(/\n/g,' ')).catch(()=>''));
  await pg.screenshot({path:D+'wordpop.png'});
  console.log('errs', errs); await br.close();
})();
