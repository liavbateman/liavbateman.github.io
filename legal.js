// shared by /accessibility/ and /privacy/: the visitor's colors and language, as picked on the site
const root = document.documentElement;
const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
try {
  for (const [k, v] of Object.entries(JSON.parse(get('palette')) || {})) if (/^#[0-9a-f]{6}$/i.test(v)) root.style.setProperty('--' + k, v);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
} catch {}
let lang = new URLSearchParams(location.search).get('lang');
if (lang !== 'he' && lang !== 'en') lang = get('lang');
if (lang !== 'he' && lang !== 'en') lang = Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Jerusalem'
  || (navigator.languages || [navigator.language]).some(x => /^(he|iw)/i.test(x)) ? 'he' : 'en';
const btn = document.getElementById('lang');
function show(){
  root.lang = lang; root.dir = lang === 'he' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-lang]').forEach(el => el.hidden = el.dataset.lang !== lang);
  document.title = document.querySelector(`h1[data-lang=${lang}]`).textContent + (lang === 'he' ? ' · ליאב בייטמן' : ' · Liav Bateman');
  btn.hidden = false; btn.textContent = lang === 'he' ? 'English' : 'עברית'; btn.lang = lang === 'he' ? 'en' : 'he';
}
btn.onclick = () => { lang = lang === 'he' ? 'en' : 'he'; set('lang', lang); show(); };
show();
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
// the switches on the accessibility page: kept in this browser and read by the site
const touch = matchMedia('(pointer: coarse)').matches && !matchMedia('(hover: hover) and (pointer: fine)').matches;
document.querySelectorAll('input[data-key]').forEach(i => {
  if (i.dataset.key === 'devicekb' && !touch) i.closest('label').hidden = true;      // a computer always uses its own keyboard
  i.checked = get(i.dataset.key) === '1';
  i.onchange = () => { set(i.dataset.key, i.checked ? '1' : '0'); document.querySelectorAll(`input[data-key=${i.dataset.key}]`).forEach(o => o.checked = i.checked); };
});
// visit counting, as on the site (GoatCounter: no cookies)
const gc = document.createElement('script'); gc.async = true; gc.src = 'https://gc.zgo.at/count.js';
gc.dataset.goatcounter = 'https://liavbateman.goatcounter.com/count'; document.head.appendChild(gc);
