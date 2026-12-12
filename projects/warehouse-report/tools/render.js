const { chromium } = require('playwright');
(async () => {
  const [,, html, pdf, shotDir] = process.argv;
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1123,height:794}});
  await p.goto('file://' + html); await p.waitForLoadState('load');
  await p.evaluate(() => document.fonts.ready);
  // เติมเลขหน้าในส่วนท้ายของแต่ละหน้า
  await p.evaluate(() => { const f=[...document.querySelectorAll('.foot')]; f.forEach((e,i)=>{const s=document.createElement('span');s.textContent='หน้า '+(i+1)+' / '+f.length;e.appendChild(s);}); });
  await p.pdf({ path: pdf, width:'297mm', height:'210mm', printBackground:true, preferCSSPageSize:true });
  await b.close();
})();
