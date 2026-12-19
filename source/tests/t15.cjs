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
  await open('L1-000', 'quiz');
  await pg.screenshot({ path: S+'quiz.png', fullPage: true });
  const nq = await pg.$$eval('.qdot', a=>a.length); console.log('questions', nq);
  for (let n=0;n<nq;n++) { await pg.click(`[data-q="${n}"][data-o="0"]`); await pg.waitForTimeout(900); }
  await pg.click('#check'); await pg.waitForTimeout(800); console.log('quizpop', await pg.$eval('#sdt', e=>e.textContent).catch(()=>'none'), '|', await pg.$eval('.stepfin p', e=>e.innerText.replace(/\n/g,' ')).catch(()=>'')); await pg.screenshot({ path: S+'quizpop.png' }); await pg.click('.stepfin [data-close]'); await pg.waitForTimeout(200); console.log('score', await pg.textContent('.score'));
  await pg.screenshot({ path: S+'quiz-checked.png', fullPage: true });
  for (const id of ['L1-000','L1-001','L1-002','L1-003']) { await open(id, 'report');
    console.log(id, await pg.textContent('.skname'), '| blanks', await pg.$$eval('[data-cz]', a=>a.length));
    await pg.screenshot({ path: S+'rep-'+id+'.png', fullPage: true }); }
  // fill one via bank and answer
  const bank = await pg.$$eval('[data-bank]', a=>a.map(x=>x.dataset.bank)); for (const w of bank) await pg.click(`[data-bank="${w}"]`);
  await pg.click('#czcheck'); await pg.waitForTimeout(400); console.log('modal', await pg.$eval('#adt', e=>e.textContent).catch(()=>'none'));
  await pg.screenshot({ path: S+'rep-answer.png', fullPage: true });
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.click('[data-close]').catch(()=>{}); await pg.waitForTimeout(300);
  await pg.screenshot({ path: S+'rep-m.png', fullPage: true });
  console.log('hscroll', await pg.evaluate(()=>document.documentElement.scrollWidth));
  await open('L1-000', 'quiz'); await pg.screenshot({ path: S+'quiz-m.png', fullPage: true });
  console.log('hscroll quiz', await pg.evaluate(()=>document.documentElement.scrollWidth));
  console.log('errs', errs); await br.close();
})();
