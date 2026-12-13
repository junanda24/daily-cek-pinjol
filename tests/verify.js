/* Independent verification for CEK PINJOL! — jsdom, real DOM events. */
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/tagihkandulu/node_modules/jsdom');
const raw = fs.readFileSync('/home/hatch/workspace/daily-webs/2026-12-14-cek-pinjol/src/index.html', 'utf8');
let pass = 0, fail = 0;
const check = (n, c, x) => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? ' — ' + x : '')); } };
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push(String(e.detail || e.message || e)));
vc.on('error', (...a) => errors.push(a.join(' ')));
const dom = new JSDOM(raw, { url: 'https://localhost/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(w) { w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {}; } });
const { window } = dom; const { document } = window;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const text = () => document.body.textContent.replace(/\s+/g, ' ');
function setInput(el, val) {
  const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, val);
  el.dispatchEvent(new window.Event('input', { bubbles: true }));
  el.dispatchEvent(new window.Event('change', { bubbles: true }));
}
const btnByText = (re) => [...document.querySelectorAll('button')].find(b => re.test(b.textContent));

(async () => {
  await sleep(300);
  check('judul CEK PINJOL tampil', /cek pinjol/i.test(text()) || /cek pinjol/i.test(document.title));
  check('disclaimer bukan situs resmi OJK', /bukan situs resmi OJK/i.test(text()));
  check('snapshot 14 Agustus 2026 disebut', /14 Agustus 2026/.test(text()));

  const search = document.querySelector('input[placeholder*="AdaKami"]') || document.querySelector('input[type="search"],input[type="text"]');
  check('kotak pencarian ada', !!search);
  setInput(search, 'adakami'); await sleep(200);
  check('AdaKami ditemukan', /AdaKami/.test(text()) && /PT Pembiayaan Digital Indonesia/.test(text()));
  check('verdict berizin tampil', /ADA DI DAFTAR BERIZIN/i.test(text()));

  setInput(search, 'Dana Kilat Cair'); await sleep(200);
  check('nama asing: tidak ada di daftar', /TIDAK ADA DI DAFTAR/i.test(text()));
  check('tidak vonis ilegal mutlak', !/terbukti ilegal|pasti ilegal/i.test(text()));

  setInput(search, 'dana syariah'); await sleep(200);
  check('DANA SYARIAH badge pembatasan', /dibatasi/i.test(text()));

  // full list
  const listBtn = btnByText(/daftar lengkap|lihat semua|94/i);
  if (listBtn) { listBtn.click(); await sleep(200); }
  check('daftar memuat UKU (entri terakhir)', /UKU/.test(text()) && /PT Teknologi Merlin Sejahtera/.test(text()));
  check('daftar memuat Kredit Pintar', /Kredit Pintar/.test(text()));

  // Red flag tab
  const rfTab = btnByText(/Red Flag/i); check('tab Red Flag ada', !!rfTab);
  if (rfTab) { rfTab.click(); await sleep(200); }
  const boxes = [...document.querySelectorAll('input[type="checkbox"]')];
  check('red flag >=8 checkbox', boxes.length >= 8, 'n=' + boxes.length);
  boxes.slice(0, 3).forEach(b => b.click()); await sleep(200);
  check('3 red flag -> Bahaya', /Bahaya/i.test(text()));

  // Simulator tab
  const simTab = btnByText(/Simulator/i); check('tab Simulator ada', !!simTab);
  if (simTab) { simTab.click(); await sleep(200); }
  check('simulator menyebut SEOJK', /SEOJK/.test(text()));
  check('plafon 100% tampil', /100\s*%/.test(text()));
  const nums = [...document.querySelectorAll('input')].filter(i => i.type === 'number' || i.inputMode === 'decimal' || i.inputMode === 'numeric');
  check('input simulator ada (>=3)', nums.length >= 3, 'n=' + nums.length);
  if (nums.length >= 3) {
    // pokok 1jt, tenor 30, tarif 1%/hari -> melebihi batas, kelebihan 210rb
    setInput(nums[0], '1000000'); setInput(nums[1], '30'); setInput(nums[2], '1'); await sleep(300);
    check('tarif 1%/hari ditandai melebihi batas', /MELEBIHI BATAS OJK/i.test(text()));
    check('kelebihan Rp210.000', /210\.000/.test(text()));
    if (nums.length >= 4) { setInput(nums[3], '400'); await sleep(300); }
    check('total tagihan maks sah Rp2.000.000 (plafon)', /2\.000\.000/.test(text()));
  }

  // Lapor tab + riwayat
  const laporTab = btnByText(/Lapor/i); check('tab Lapor ada', !!laporTab);
  if (laporTab) { laporTab.click(); await sleep(200); }
  check('kontak OJK 157 tampil', /157/.test(text()));
  check('WA OJK tampil', /081[\s-]?157/.test(text()));
  check('riwayat pengecekan tersimpan', /Riwayat/i.test(text()) && /AdaKami|Dana Kilat|dana syariah/i.test(text()));

  check('tanpa error konsol', errors.length === 0, errors.slice(0, 3).join(' | '));
  console.log(`\n${pass}/${pass + fail} hijau, ${errors.length} error`);
  process.exit(fail ? 1 : 0);
})();
