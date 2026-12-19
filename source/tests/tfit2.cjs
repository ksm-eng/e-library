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
  const sizes=[[1024,690],[1280,800],[820,1100]];
  const meas = async (tag) => { const r = await pg.evaluate(()=>{const a=document.querySelector('#app'); return [a.scrollHeight, a.clientHeight];}); return `${tag} ${r[0]}/${r[1]}${r[0]>r[1]+2?' SCROLL':''}`; };
  const id = process.argv[2] || 'L1-000';
  for (const [w,h] of sizes) { await pg.setViewportSize({width:w,height:h});
    await navc('#nav [data-v="lib"]').catch(()=>{}); await pg.waitForTimeout(300);
    await pg.click(`[data-info="${id}"]`).catch(async()=>{ await pg.click(`[data-flv="${id[1]}"]`); await pg.waitForTimeout(400); await pg.fill('#q', process.argv[3]); await pg.waitForTimeout(500); await pg.click(`[data-info="${id}"]`); }); await pg.waitForTimeout(300); await pg.click('#infogo'); await pg.waitForTimeout(600);
    const out=[await meas('book')]; await pg.screenshot({path:'/tmp/claude-0/s/989123543415/scratchpad/book-'+w+'.png'});
    for (const st of ['study','eye','word','report']) { await pg.click(`[data-go="${st}"]`).catch(()=>pg.click(`[data-step="${st}"]`)); await pg.waitForTimeout(400); if (await pg.$('#introgo')) { await pg.click('#introgo'); await pg.waitForTimeout(300);} out.push(await meas(st)); if (st==='eye') { /* escape may close window */ } 
      if (!(await pg.$('body.studywin'))) { await pg.click(`[data-info="${id}"]`); await pg.waitForTimeout(300); await pg.click('#infogo'); await pg.waitForTimeout(500);} }
    if (w===1024) await pg.screenshot({path:'/tmp/claude-0/s/989123543415/scratchpad/bk1024.png'});
    console.log(w+'x'+h, out.join(' | '));
  }
  console.log('errs', errs); await br.close();
})();
