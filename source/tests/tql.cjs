const { chromium } = require('playwright');
const S='/tmp/claude-0/s/989123543415/scratchpad/v12-';
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type()==='error' && errs.push(m.text()));
  const navc = async (sel) => { if (await pg.$('.stepfin')) { await pg.click('.stepfin [data-close]'); await pg.waitForTimeout(150); } if (await pg.$('#swx')) { await pg.click('#swx'); await pg.waitForTimeout(200); } if (await pg.$eval('body', b=>b.classList.contains('barshut'))) await pg.click('#barbtn'); await pg.click(sel, {timeout:4000}); };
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
  await navc('#nav [data-v="lib"]').catch(()=>{}); await pg.waitForTimeout(900); await pg.screenshot({path:D+'samlib.png'});
  await pg.setViewportSize({width:1024,height:690});
  for (const id of ['L2-001','L3-001','L4-001','L5-002','L6-001','L6-002','L7-001','L7-002','L7-003']) { try { await open(id,'quiz'); } catch(e){ console.log('skip',id); continue; } await pg.waitForTimeout(400);
    const n = await pg.$$eval('.qdot', a=>a.length); let worst=0, wk=0;
    for (let k=0;k<n;k++){ await pg.click(`[data-qj="${k}"]`); await pg.waitForTimeout(200); const h=await pg.evaluate(()=>(document.body.classList.contains('studywin')?document.querySelector('#app').scrollHeight-document.querySelector('#app').clientHeight+innerHeight:document.documentElement.scrollHeight)); if(h>worst){worst=h;wk=k;} }
    console.log(id, 'questions', n, 'tallest', worst, 'at q', wk+1, worst>690?'SCROLL':'ok');
    if (worst>690){ await pg.click(`[data-qj="${wk}"]`); await pg.waitForTimeout(200); await pg.screenshot({path:D+`tall-${id}.png`}); }
  }
  await br.close();
})();
