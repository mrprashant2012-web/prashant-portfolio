const ICONS = {"claude":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z\"/></svg>","sheets":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z\"/></svg>","json":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.043 23.968c.479-.004.953-.029 1.426-.094a11.805 11.805 0 003.146-.863 12.404 12.404 0 003.793-2.542 11.977 11.977 0 002.44-3.427 11.794 11.794 0 001.02-3.476c.149-1.16.135-2.346-.045-3.499a11.96 11.96 0 00-.793-2.788 11.197 11.197 0 00-.854-1.617c-1.168-1.837-2.861-3.314-4.81-4.3a12.835 12.835 0 00-2.172-.87h-.005c.119.063.24.132.345.201.12.074.239.146.351.225a8.93 8.93 0 011.559 1.33c1.063 1.145 1.797 2.548 2.218 4.041.284.982.434 1.998.495 3.017.044.743.044 1.491-.047 2.229-.149 1.27-.554 2.51-1.228 3.596a7.475 7.475 0 01-1.903 2.084c-1.244.928-2.877 1.482-4.436 1.114a3.916 3.916 0 01-.748-.258 4.692 4.692 0 01-.779-.45 6.08 6.08 0 01-1.244-1.105 6.507 6.507 0 01-1.049-1.747 7.366 7.366 0 01-.494-2.54c-.03-1.273.225-2.553.854-3.67a6.43 6.43 0 011.663-1.918c.225-.178.464-.333.704-.479l.016-.007a5.121 5.121 0 00-1.441-.12 4.963 4.963 0 00-1.228.24c-.359.12-.704.27-1.019.45a6.146 6.146 0 00-.733.494c-.211.18-.42.36-.615.555-1.123 1.153-1.768 2.682-2.022 4.256-.15.973-.15 1.96-.091 2.95.105 1.395.391 2.787.945 4.062a8.518 8.518 0 001.348 2.173 8.14 8.14 0 003.132 2.23 7.934 7.934 0 002.113.54c.074.015.149.015.209.015zm-2.934-.398a4.102 4.102 0 01-.45-.228 8.5 8.5 0 01-2.038-1.534c-1.094-1.137-1.827-2.566-2.247-4.08a15.184 15.184 0 01-.495-3.172 12.14 12.14 0 01.046-2.082c.135-1.257.495-2.501 1.124-3.58a6.889 6.889 0 011.783-2.053 6.23 6.23 0 011.633-.9 5.363 5.363 0 013.522-.045c.029 0 .029 0 .045.03.015.015.045.015.06.03.045.016.104.045.165.074.239.12.479.271.704.42a6.294 6.294 0 012.097 2.502c.42.914.615 1.934.631 2.938.014 1.079-.18 2.157-.645 3.146a6.42 6.42 0 01-2.638 2.832c.09.03.18.045.271.075.225.044.449.074.688.074 1.468.045 2.892-.66 3.94-1.647.195-.18.375-.375.54-.585.225-.27.435-.54.614-.823.239-.375.435-.75.614-1.154a8.112 8.112 0 00.509-1.664c.196-1.004.211-2.022.149-3.026-.135-2.022-.673-4.045-1.842-5.724a9.054 9.054 0 00-.555-.719 9.868 9.868 0 00-1.063-1.034 8.477 8.477 0 00-1.363-.915 9.927 9.927 0 00-1.692-.598l-.3-.06c-.209-.03-.42-.044-.634-.06a8.453 8.453 0 00-1.015.016c-.704.045-1.412.16-2.112.337C5.799 1.227 2.863 3.566 1.3 6.67A11.834 11.834 0 00.238 9.801a11.81 11.81 0 00-.104 3.775c.12 1.02.374 2.023.778 2.977.227.57.511 1.124.825 1.648 1.094 1.783 2.683 3.236 4.51 4.24.688.39 1.408.69 2.157.944.226.074.45.15.689.21z\"/></svg>","script":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.363 2.54a3.136 3.136 0 0 0-.376.022 2.864 2.864 0 0 0-1.589.828c-.562.58-.82 1.115-.773 1.943-.01.264.193 1.023.272 1.274 1.115 3.546 2.09 6.75 3.26 10.279.08.246.168.486.267.72.02.047.035.046.048-.004.077-.297.174-.612.29-.945.894-2.576 1.772-5.14 2.633-7.696a.345.345 0 0 0 .004-.217 163.054 163.054 0 0 0-1.49-4.572 2.603 2.603 0 0 0-.704-.933c-.55-.46-1.166-.694-1.842-.7Zm9.078.117a2.734 2.734 0 0 0-2.878 1.828l-4.576 13.289a2.734 2.734 0 0 0 1.695 3.475l.12.04a2.734 2.734 0 0 0 3.475-1.694L23.85 6.307a2.734 2.734 0 0 0-1.695-3.476c-.233-.1-.506-.124-.716-.174ZM12.375 3.96a1.396 1.396 0 1 1 0 2.791 1.395 1.395 0 0 1 0-2.79zm8.809.07a1.402 1.402 0 1 1 0 2.803 1.402 1.402 0 0 1 0-2.803zM5.419 7.605a2.853 2.853 0 0 0-.468.052 2.683 2.683 0 0 0-1.337.627 2.62 2.62 0 0 0-.924 1.833 3.808 3.808 0 0 0 0 .648 2.52 2.52 0 0 0 .673 1.52c.221.238.465.454.732.648 3.043 2.21 6.08 4.43 9.108 6.664a.78.78 0 0 0 .158.089c.03-.043.032-.098.007-.167a17.409 17.409 0 0 0-.317-1.066 532.752 532.752 0 0 1-2.02-6.251 41.91 41.91 0 0 0-.497-1.477c-.967-.849-2.078-1.6-3.023-2.302A3.848 3.848 0 0 0 6.153 7.7a2.388 2.388 0 0 0-.734-.094Zm.02 1.424a1.398 1.398 0 1 1 0 2.796 1.398 1.398 0 0 1 0-2.796zm-2.458 6.792c-.733-.006-1.375.202-1.927.622a2.72 2.72 0 0 0-.95 1.45 2.78 2.78 0 0 0-.09 1.04 2.74 2.74 0 0 0 .695 1.583c.664.578 1.26.85 2 .945 1.42-.005 2.84-.012 4.262-.02h.418c2.277-.003 4.513-.002 6.706.003.148.005.28.003.392-.01.06-.005.091-.031.092-.077a10.656 10.656 0 0 0-.834-.653 488.746 488.746 0 0 1-6.57-4.815.236.236 0 0 0-.14-.047c-1.34-.003-2.691-.01-4.054-.02zm-.19 1.418a1.402 1.402 0 1 1 0 2.803 1.402 1.402 0 0 1 0-2.803zm13.874.002a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z\"/></svg>","gmail":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z\"/></svg>","drive":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z\"/></svg>","docs":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M14.727 6.727H14V0H4.91c-.905 0-1.637.732-1.637 1.636v20.728c0 .904.732 1.636 1.636 1.636h14.182c.904 0 1.636-.732 1.636-1.636V6.727h-6zm-.545 10.455H7.09v-1.364h7.09v1.364zm2.727-3.273H7.091v-1.364h9.818v1.364zm0-3.273H7.091V9.273h9.818v1.363zM14.727 6h6l-6-6v6z\"/></svg>","forms":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M14.727 6h6l-6-6v6zm0 .727H14V0H4.91c-.905 0-1.637.732-1.637 1.636v20.728c0 .904.732 1.636 1.636 1.636h14.182c.904 0 1.636-.732 1.636-1.636V6.727h-6zM7.91 17.318a.819.819 0 1 1 .001-1.638.819.819 0 0 1 0 1.638zm0-3.273a.819.819 0 1 1 .001-1.637.819.819 0 0 1 0 1.637zm0-3.272a.819.819 0 1 1 .001-1.638.819.819 0 0 1 0 1.638zm9 6.409h-6.818v-1.364h6.818v1.364zm0-3.273h-6.818v-1.364h6.818v1.364zm0-3.273h-6.818V9.273h6.818v1.363z\"/></svg>","razorpay":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24zM14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z\"/></svg>","chat":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5ZM9 11h.01M13 11h.01M17 11h.01\"/></svg>","excel":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 3h16v18H4zM4 9h16M4 15h16M10 3v18\"/></svg>","flow":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 4h6v6H4zM14 14h6v6h-6zM10 7h4a3 3 0 0 1 3 3v4\"/></svg>","mail":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 7l9 6 9-6\"/></svg>","data":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14ZM16 16l5 5\"/></svg>","people":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 7M18 15a6 6 0 0 1 4 6\"/></svg>","clock":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2\"/></svg>","file":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 2h9l4 4v16H6zM15 2v5h4M9 13h7M9 17h7\"/></svg>","linkedin":"<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z\"/></svg>"};
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text }, props);

function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2000);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); }
  catch { toast('Could not copy. Select the text and copy it manually.'); }
}

// Theme
function theme(t) {
  root.dataset.theme = t;
  $('theme').textContent = t === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('theme', t); } catch {}
}
let saved; try { saved = localStorage.getItem('theme'); } catch {}
theme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('theme').onclick = () => theme(root.dataset.theme === 'dark' ? 'light' : 'dark');

// Mobile menu
const links = $('links');
function menu(open) { links.classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); }
$('menu').onclick = () => menu(!links.classList.contains('open'));
links.onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

// Scroll progress + active nav link
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $('progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  let current = '';
  document.querySelectorAll('main section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
  if (max > 0 && scrollY >= max - 2) current = 'contact';
  links.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Reveal on scroll
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }));
  document.querySelectorAll('.reveal').forEach(n => io.observe(n));
}

// Typed headline
const words = ['HR letters', 'bulk emails', 'daily reports', 'attendance checks'];
if (!calm) {
  let w = 0, n = words[0].length, dir = -1;
  const tick = () => {
    n += dir;
    let wait = dir > 0 ? 75 : 38;
    if (n === 0) { w = (w + 1) % words.length; dir = 1; wait = 300; }
    else if (n === words[w].length) { dir = -1; wait = 1700; }
    $('typed').textContent = words[w].slice(0, n);
    setTimeout(tick, wait);
  };
  setTimeout(tick, 1700);
  const wrap = document.querySelector('.art-wrap'), art = wrap.querySelector('.art');
  wrap.onpointermove = e => {
    const r = wrap.getBoundingClientRect();
    art.style.transform = `rotateY(${((e.clientX - r.left) / r.width - .5) * 10}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 10}deg)`;
  };
  wrap.onpointerleave = () => art.style.transform = '';
}

// Demos
const SEP = '\n\n──────────\n\n';
const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
class Problem extends Error {}
const fail = msg => { throw new Problem(msg); };

// Splits one spreadsheet row. Tabs win; otherwise commas, with "quoted, values" kept whole.
function cells(row) {
  if (row.includes('\t')) return row.split('\t').map(x => x.trim());
  const out = []; let cur = '', quoted = false;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (quoted) { if (ch === '"' && row[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') quoted = false; else cur += ch; }
    else if (ch === '"' && !cur.trim()) { quoted = true; cur = ''; }
    else if (ch === ',') { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (quoted) fail('A quoted value is missing its closing " mark.');
  out.push(cur.trim()); return out;
}
function table(s, columns) {
  const rows = lines(s);
  if (!rows.length) fail('Add at least one row: ' + columns.join(', ') + '.');
  return rows.map((r, i) => {
    const c = cells(r);
    if (c.length !== columns.length || c.some(x => !x)) fail(`Row ${i + 1} needs ${columns.length} values (${columns.join(', ')}). If a value contains a comma, put it in "quotes".`);
    return c;
  });
}
function fill(template, data) {
  if (!template.trim()) fail('The template is empty. Write one or select Reset sample.');
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => Object.hasOwn(data, k) ? data[k] : fail(`The template uses {{${k}}}, but the data has no “${k}” field.`));
}
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

// Each demo returns { status, items: [text], rows: [[cells]] }
const demos = [
  { tab: 'Bulk email', title: 'JSON to interview invitations', intro: 'Each JSON record becomes its own email. Change the template and use {{name}}, {{role}}, {{time}} or any other field you add.',
    label: 'Candidate records (JSON)', caption: 'Email previews',
    sample: '[\n  {"name":"Riya","role":"Python Developer","time":"11 AM IST"},\n  {"name":"Aman","role":"QA Engineer","time":"2 PM IST"}\n]',
    option: ['Email template', 'Subject: Interview for {{role}}\n\nHi {{name}},\nYour interview for the {{role}} position is scheduled for {{time}}. Please confirm your availability.'],
    run(s, t) {
      let a; try { a = JSON.parse(s); } catch { fail('This is not valid JSON yet. Check for a missing comma, quote or bracket.'); }
      if (!Array.isArray(a) || !a.length) fail('Wrap the candidates in [ ] and add at least one.');
      a.forEach((x, i) => ['name', 'role', 'time'].forEach(k => { if (typeof x?.[k] !== 'string' || !x[k].trim()) fail(`Candidate ${i + 1} is missing “${k}”.`); }));
      const items = a.map(x => fill(t, x));
      return { status: plural(items.length, 'invitation') + ' ready', items, rows: [['name', 'role', 'time', 'email'], ...a.map((x, i) => [x.name, x.role, x.time, items[i]])] };
    } },
  { tab: 'HR letters', title: 'Spreadsheet to HR letters', intro: 'Paste rows from Excel or Sheets, one employee per row. Edit the template to change every letter at once.',
    label: 'Name, designation, effective date', caption: 'Letter drafts',
    sample: 'Asha Rao, Software Engineer, 1 July 2026\nKabir Das, QA Lead, 1 August 2026',
    option: ['Letter template', 'Designation update  •  Draft\n\nDear {{name}},\n\nWe are pleased to confirm that your designation will be {{designation}} with effect from {{date}}.\n\nRegards,\nHR Operations'],
    run(s, t) {
      const rows = table(s, ['name', 'designation', 'date']);
      const items = rows.map(([name, designation, date]) => fill(t, { name, designation, date }));
      return { status: plural(items.length, 'draft') + ' ready for review', items, rows: [['name', 'designation', 'date', 'letter'], ...rows.map((r, i) => [...r, items[i]])] };
    } },
  { tab: 'Data extraction', title: 'Extract email addresses', intro: 'Paste messages or sender lines. Addresses are found, de-duplicated and grouped by domain, ready for a spreadsheet.',
    label: 'Sample inbox text', caption: 'Unique addresses',
    sample: 'Riya <riya@example.com>\nFrom: Aman <aman@example.org>\nCC: riya@example.com, neha@example.com',
    run(s) {
      const all = s.toLowerCase().match(/[a-z0-9_][a-z0-9._+-]*@(?:[a-z0-9-]+\.)+[a-z]{2,}/g) || [];
      if (!all.length) fail('No email addresses found. Try a sample like name@example.org.');
      const unique = [...new Set(all)].sort(), groups = {};
      unique.forEach(e => (groups[e.split('@')[1]] ??= []).push(e));
      return { status: `${plural(unique.length, 'unique address', 'unique addresses')}  •  ${plural(all.length - unique.length, 'duplicate')} removed`,
        items: Object.entries(groups).map(([d, list]) => `${d} (${list.length})\n${list.join('\n')}`),
        rows: [['email', 'domain'], ...unique.map(e => [e, e.split('@')[1]])] };
    } },
  { tab: 'Daily report', title: 'Build a daily HR report', intro: 'One task per line. Start a line with "pending:" to list it as pending. Duplicates are removed, whatever their capitalisation.',
    label: 'Daily checklist', caption: 'Email draft',
    sample: 'Reconciled biometric attendance\nScheduled QA interviews\nUpdated onboarding tracker\nscheduled QA interviews\npending: Verify two relieving letters',
    option: ['Report template', 'Daily HR report  •  {{today}}\n\nDear Team,\n\n{{tasks}}\n\nRegards,\nPrashant Kumar Singh'],
    run(s, t) {
      const seen = new Set, done = [], pending = []; let dupes = 0;
      lines(s).forEach(line => {
        const m = line.match(/^pending:\s*(.*)$/i), text = m ? m[1] : line;
        if (!text) return;
        if (seen.has(text.toLowerCase())) { dupes++; return; }
        seen.add(text.toLowerCase()); (m ? pending : done).push(text);
      });
      if (!seen.size) fail('Add at least one task.');
      const block = (h, list) => list.length ? [h + '\n' + list.map(x => '• ' + x).join('\n')] : [];
      const tasks = [...block('Completed', done), ...block('Pending', pending)].join('\n\n');
      const today = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' });
      return { status: `${done.length} completed  •  ${pending.length} pending  •  ${plural(dupes, 'duplicate')} removed`, items: [fill(t, { today, tasks })],
        rows: [['status', 'task'], ...done.map(x => ['Completed', x]), ...pending.map(x => ['Pending', x])] };
    } },
  { tab: 'Attendance check', title: 'Find attendance mismatches', intro: 'One day per row: name, date, biometric status, Razorpay status. Rows that disagree are flagged for follow-up.',
    label: 'Name, date, biometric, Razorpay', caption: 'Reconciliation result',
    sample: 'Neha, 5 July, Absent, Present\nNeha, 8 July, Present, Present\nRohan, 8 July, Present, Leave\nMeera, 8 July, Leave, Leave',
    run(s) {
      const rows = table(s, ['name', 'date', 'biometric', 'Razorpay']);
      const bad = rows.filter(c => c[2].toLowerCase() !== c[3].toLowerCase());
      return { status: `${rows.length} checked  •  ${rows.length - bad.length} matched  •  ${bad.length} to review`,
        items: bad.length ? bad.map(c => `⚠ ${c[0]}, ${c[1]}\nBiometric: ${c[2]}  |  Razorpay: ${c[3]}\nNext: ask the reporting manager to confirm.`) : ['All records agree.'],
        rows: [['name', 'date', 'biometric', 'razorpay', 'result'], ...rows.map(c => [...c, bad.includes(c) ? 'Review' : 'Match'])] };
    } },
];
let active = 0, result = null;
const out = $('output'), input = $('input'), option = $('option');
function run() {
  const st = $('status');
  try {
    result = demos[active].run(input.value, option.value);
    st.textContent = result.status; st.classList.remove('bad');
    out.replaceChildren(...result.items.map(text => {
      const card = el('div', '', { className: 'out' });
      card.append(el('pre', text));
      if (result.items.length > 1) card.append(el('button', 'Copy this one', { type: 'button', onclick: () => copy(text) }));
      return card;
    }));
  } catch (e) {
    result = null; out.replaceChildren();
    st.textContent = e instanceof Problem ? e.message : 'Something in this input could not be read.'; st.classList.add('bad');
  }
  $('save').hidden = $('copy').hidden = $('csv').hidden = !result;
}
function show(i) {
  active = i; const d = demos[i];
  [...$('tabs').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  for (const k of ['title', 'intro', 'label', 'caption']) $(k).textContent = d[k];
  input.value = d.sample;
  $('extra').hidden = !d.option;
  $('option-label').textContent = d.option?.[0] ?? ''; option.value = d.option?.[1] ?? '';
  run();
}
function download(text, type, ext) {
  const a = el('a', '', { href: URL.createObjectURL(new Blob([text], { type })), download: demos[active].tab.replace(/ /g, '-') + ext });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Download started');
}
// Prefix formula-looking values so spreadsheets treat them as text.
const csvCell = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
demos.forEach((d, i) => $('tabs').append(el('button', d.tab, { type: 'button', onclick: () => show(i) })));
$('demo').onsubmit = e => { e.preventDefault(); run(); };
input.oninput = option.oninput = run;
$('reset').onclick = () => show(active);
$('copy').onclick = () => copy(result.items.join(SEP));
$('save').onclick = () => download(result.items.join(SEP), 'text/plain;charset=utf-8', '.txt');
$('csv').onclick = () => download('\ufeff' + result.rows.map(r => r.map(csvCell).join(',')).join('\r\n'), 'text/csv;charset=utf-8', '.csv');
document.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => {
  show(+b.dataset.demo); $('playground').scrollIntoView();
});
show(0);

// Case studies
const cases = [
  { title: 'Resolving an attendance mismatch', intro: 'A new joiner appears absent for three days before biometric enrolment. I check the joining date and ask the reporting manager to confirm the days worked.',
    steps: [['Record', 'Joined 5 July. Biometric enrolment completed 8 July.'], ['Evidence', 'Manager confirmed attendance for 5–7 July by email.'], ['Action', 'Update Razorpay and the tracker. Retain the approval.']] },
  { title: 'Screening a QA automation candidate', intro: 'For a Python automation role, I use a specific question to understand what the candidate has built and what they can explain to a technical interviewer.',
    steps: [['Ask', '“Tell me about a Selenium test that sometimes failed. How did you find the cause, and how did you check that your fix worked?”'], ['Record', 'The candidate’s own contribution and the debugging steps they describe.'], ['Hand over', 'Note any points the interviewer should explore in the next round.']] },
  { title: 'Preparing increment letters with Apps Script', intro: 'I designed a workflow that fills a Google Docs template from a row in Google Sheets. It keeps the wording consistent while leaving the final review with HR.',
    steps: [['Input', 'Employee name, role and pay details.'], ['Generate', 'Fill the template and save a separate draft.'], ['Review', 'Check the effective date and annual pay.']] },
];
let ci = 0, si = 0;
function drawCase() {
  const c = cases[ci];
  [...$('case-list').children].forEach((b, j) => b.setAttribute('aria-pressed', j === ci));
  $('case-title').textContent = c.title; $('case-intro').textContent = c.intro;
  $('step').replaceChildren(el('b', `0${si + 1}  ${c.steps[si][0]}`), el('span', c.steps[si][1]));
  $('step').style.animation = 'none'; void $('step').offsetWidth; $('step').style.animation = '';
  $('case-dots').replaceChildren(...c.steps.map((_, j) => el('i', '', { className: j === si ? 'on' : '' })));
  $('prev').disabled = si === 0;
  $('next').textContent = si === c.steps.length - 1 ? 'Start over ↺' : 'Next step →';
}
cases.forEach((c, i) => $('case-list').append(el('button', c.title, { type: 'button', onclick: () => { ci = i; si = 0; drawCase(); } })));
$('prev').onclick = () => { si = Math.max(0, si - 1); drawCase(); };
$('next').onclick = () => { si = (si + 1) % cases[ci].steps.length; drawCase(); };
drawCase();

// Skills
const featured = [
  ['Claude Code CLI', 'claude', 'AI coding tool for the terminal, part of my automation toolkit.'],
  ['ChatGPT Work', 'chat', 'AI assistant for work, part of my automation toolkit.'],
  ['Google Apps Script', 'script', 'Fills Google Docs templates from Sheets rows, sends personalised emails and prepares scheduled reports.'],
  ['JSON', 'json', 'Holds recipient details such as role, interview time and meeting link, so one template can cover a hiring drive.'],
  ['Microsoft Excel', 'excel', 'Source data for offer, appointment and increment letters, mapped column by column to template fields.'],
  ['HR automation', 'flow', 'Letters, bulk email, data extraction from Gmail and Drive, and daily reporting with duplicate checks.'],
];
featured.forEach(([name, icon, text], i) => {
  const b = el('button', '', { type: 'button', className: 'skill' });
  b.innerHTML = `<span class="skill-icon">${ICONS[icon]}</span><span class="skill-name"></span><span class="skill-desc" hidden></span><span class="skill-more"></span>`;
  const [, n, d, more] = b.children; n.textContent = name; d.textContent = text;
  const set = open => { b.setAttribute('aria-expanded', open); d.hidden = !open; more.textContent = open ? 'Show less −' : 'How I use it +'; };
  set(false);
  b.onclick = () => set(d.hidden);
  b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); };
  $('featured').append(b);
});
const skills = {
  Automation: [['Microsoft Excel','excel'], ['Google Sheets','sheets'], ['Google Apps Script','script'], ['JSON','json'], ['Claude Code CLI','claude'], ['ChatGPT Work','chat'], ['Mail merge','mail'], ['Data extraction','data'], ['Workflow Automation','flow']],
  Leadership: [['Team Leadership','people'], ['People Management','people'], ['Task Delegation','flow'], ['EOD Tracking','clock'], ['Performance Reporting','file']],
  'Social media': [['Social Media Management','chat'], ['Content Strategy','file'], ['Employer Branding','people'], ['Creative Direction','file'], ['Content Calendar Management','clock'], ['Social Media Analytics','data'], ['Trend Research','data'], ['AI-Assisted Content Creation','chat']],
  Recruitment: [['LinkedIn','linkedin'], ['Naukri Resdex','data'], ['Technical recruitment','people']],
  'HR operations': [['Razorpay Payroll','razorpay'], ['eSSL eTimeTrackLite','clock'], ['Employee onboarding','people'], ['Attendance reconciliation','clock']],
  Documentation: [['Google Docs','docs'], ['Google Forms','forms'], ['Gmail','gmail'], ['Google Drive','drive'], ['Template design','file']],
};
function filter(name, btn) {
  [...$('filters').children].forEach(b => b.setAttribute('aria-pressed', b === btn));
  [...$('tools').children].forEach(s => s.classList.toggle('dim', name !== 'All' && s.dataset.cat !== name));
}
['All', ...Object.keys(skills)].forEach((name, i) => {
  const b = el('button', name, { type: 'button' }); b.onclick = () => filter(name, b);
  b.setAttribute('aria-pressed', !i); $('filters').append(b);
});
for (const [cat, list] of Object.entries(skills)) for (const [s, icon] of list) {
  const t = el('span', ''); t.dataset.cat = cat; t.innerHTML = ICONS[icon]; t.append(s); $('tools').append(t);
}
$('fab-icon').innerHTML = ICONS.linkedin;

// Contact composer
const messages = {
  'HR operations role': 'Hi Prashant, I saw your portfolio and would like to talk to you about an HR operations role on our team.',
  'Recruitment role': 'Hi Prashant, I saw your portfolio and would like to talk to you about a technical recruitment opportunity.',
  'Automation project': 'Hi Prashant, I saw your HR automation work and would like to discuss a workflow we want to automate.',
  'Just connecting': 'Hi Prashant, I came across your portfolio and would like to connect.',
};
Object.keys(messages).forEach((name, i) => {
  const b = el('button', name, { type: 'button' });
  b.onclick = () => { [...$('topics').children].forEach(x => x.setAttribute('aria-pressed', x === b)); $('message').value = messages[name]; };
  $('topics').append(b); if (!i) b.click();
});
$('send').onclick = () => copy($('message').value);