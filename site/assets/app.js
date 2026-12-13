// Shared by every page: header, footer, cart, snow, card drawing, music.
const {PRODUCTS, CATEGORIES, MESSAGES, find} = window.CATALOG;
const $ = id => document.getElementById(id);
const all = (s, r = document) => r.querySelectorAll(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = n => '₹' + n.toLocaleString('en-IN');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* storage and cart */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('sl_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sl_' + k, JSON.stringify(v)); return true; } catch { return false; } }
};
const cart = {
  items: () => store.get('cart', []).filter(i => find(i.p)),
  save(list) { const ok = store.set('cart', list); cartBadge(); return ok; },
  add(item) {
    const list = this.items();
    if (list.length >= 10) return 'The cart holds up to 10 cards.';
    list.push({id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...item});
    return this.save(list) ? '' : 'Your browser is blocking storage, so the cart cannot be saved.';
  }
};
const complete = i => i.t && i.f && (i.m !== 3 || i.c);
const message = i => i.m === 3 ? i.c : MESSAGES[i.m] || MESSAGES[0];
const cartBadge = () => { if ($('count')) $('count').textContent = cart.items().length; };

/* header and footer */
(function chrome() {
  const here = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const link = (href, text) => `<a class="nav-a" href="${href}"${href.startsWith(here + '.html') && !href.includes('#') ? ' aria-current="page"' : ''}>${text}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="wrap"><a class="brand" href="index.html">Snowlight Cards</a><nav aria-label="Main">
    ${link('index.html', 'Home')}${link('shop.html', 'Cards')}${link('customize.html', 'Customize')}${link('categories.html', 'Categories')}${link('index.html#about', 'About')}${link('index.html#faq', 'FAQ')}${link('index.html#contact', 'Contact')}</nav><a class="nav-a cartlink" href="cart.html">Cart <span class="count" id="count">0</span></a></div></header>`);
  const s = window.SITE;
  const contact = [s.businessName, s.email, s.phone, s.address].filter(Boolean).map(esc).join('<br>');
  document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap"><div class="cards">
    <div><a class="brand" href="index.html">Snowlight Cards</a><p>Personalised animated greeting cards, delivered as digital downloads.</p></div>
    <div><h3>Shop</h3><p><a href="shop.html">All cards</a><br><a href="categories.html">Categories</a><br><a href="cart.html">Cart</a></p></div>
    <div><h3>Policies</h3><p><a href="terms.html">Terms and conditions</a><br><a href="privacy.html">Privacy policy</a><br><a href="refunds.html">Refunds and cancellation</a></p></div>
    <div><h3>Contact</h3><p>${contact ? contact + '<br>' : ''}<a href="index.html#contact">Send a message</a></p></div>
  </div><p>&copy; ${new Date().getFullYear()} Snowlight Cards. All rights reserved.</p></div></footer>`);
  cartBadge();
})();
addEventListener('storage', cartBadge);

/* snowfall */
function snow(cv, count = 90) {
  const g = cv.getContext('2d'); let W, H, on = true;
  const fl = Array.from({length: count}, () => ({x: Math.random(), y: Math.random(), r: Math.random() * 2.3 + .7, p: Math.random() * 6}));
  const draw = t => { g.clearRect(0, 0, W, H); g.fillStyle = '#fffc'; for (const f of fl) { g.beginPath(); g.arc(f.x * W + Math.sin(t / 900 + f.p) * 9, f.y * H, f.r, 0, 7); g.fill(); } };
  new ResizeObserver(() => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; draw(0); }).observe(cv);
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(cv);
  if (!still) (function loop(t) { if (on) { for (const f of fl) { f.y += f.r * .0006; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } } draw(t || 0); } requestAnimationFrame(loop); })();
}

/* product art and live card */
const svg = p => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="900" height="900" role="img" aria-label="${p.name} card design">${p.art}</svg>`;
const thumb = p => `<a class="thumb" style="--a:${p.a};--b:${p.b}" href="product.html?p=${p.id}">${svg(p)}</a>`;
function drawCard(el, item, preview) {
  const p = find(item.p) || PRODUCTS[0];
  if (!el.firstChild) { el.innerHTML = '<canvas class="snow" aria-hidden="true"></canvas><div class="body"></div>'; el.style.position = 'relative'; snow(el.firstChild, 60); }
  el.style.setProperty('--a', p.a); el.style.setProperty('--b', p.b);
  el.lastElementChild.innerHTML = `<h3>${esc(p.heading || 'Merry Christmas')}</h3><p class="to">Dear <b>${esc(item.t || 'Friend')}</b>,</p><div class="art">${svg(p)}</div>
    <p class="msg">${esc(message(item) || 'Your message appears here.')}</p><p class="from">With love, ${esc(item.f || 'Your Friend')}</p>${preview ? '<span class="mark">PREVIEW</span>' : ''}`;
}

/* PNG image of the card (1080 x 1500). preview=true adds a watermark. */
async function cardPng(item, preview) {
  const p = find(item.p), W = 1080, H = 1500;
  const cv = Object.assign(document.createElement('canvas'), {width: W, height: H}), g = cv.getContext('2d');
  const head = '"Mountains of Christmas", Georgia, serif', body = 'Mukta, system-ui, sans-serif';
  const all_ = p.name + item.t + item.f + message(item);
  try { await Promise.all([document.fonts.load('700 90px "Mountains of Christmas"', all_), document.fonts.load('40px Mukta', all_)]); } catch {}
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, p.a); bg.addColorStop(1, p.b); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffffffcc'; for (let i = 0; i < 150; i++) { g.beginPath(); g.arc((i * 397) % W, (i * 739) % H, 2 + (i % 4), 0, 7); g.fill(); }
  g.strokeStyle = '#f2c66d'; g.lineWidth = 10; g.strokeRect(28, 28, W - 56, H - 56);
  g.textAlign = 'center';
  const line = (text, y, size, color, font, weight = 700) => { g.fillStyle = color; do { g.font = `${weight} ${size}px ${font}`; size -= 2; } while (g.measureText(text).width > W - 140 && size > 20); g.fillText(text, W / 2, y); };
  line(p.heading || 'Merry Christmas', 165, 110, '#f2c66d', head);
  line(`Dear ${item.t || 'Friend'},`, 260, 64, '#ffb3bf', head);
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(p));
  await img.decode();
  g.drawImage(img, 120, 290, 840, 840);
  g.font = `400 40px ${body}`;
  const rows = ['']; for (const ch of message(item).split(/(\s+)/)) { const next = rows[rows.length - 1] + ch; if (g.measureText(next).width > W - 180 && rows[rows.length - 1]) rows.push(ch.trim()); else rows[rows.length - 1] = next; }
  rows.slice(0, 4).forEach((r, i) => line(r.trim(), 1200 + i * 54, 40, '#f5f7ff', body, 400));
  line(`With love, ${item.f || 'Your Friend'}`, 1430, 62, '#ffe3a3', head);
  if (preview) { g.save(); g.translate(W / 2, H / 2); g.rotate(-.5); g.font = `700 70px ${body}`; g.fillStyle = '#ffffff70';
    for (let y = -900; y <= 900; y += 230) g.fillText('PREVIEW  •  SNOWLIGHT CARDS', (y / 230 % 2) * 140, y); g.restore(); }
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
function save(blob, name) {
  const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: name});
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function share(data, say) {
  try {
    if (navigator.share && (!data.files || navigator.canShare?.({files: data.files}))) { await navigator.share(data); return; }
    if (!data.url) return say('This browser cannot share files. Use Download instead.');
    await navigator.clipboard.writeText(data.url); say('Link copied. Paste it into any chat.');
  } catch (e) { if (e.name !== 'AbortError') say(data.url ? 'Copy this link: ' + data.url : 'Sharing failed. Use Download instead.'); }
}

/* Jingle Bells (J. L. Pierpont, 1857, public domain), generated in the browser.
   Kept as a self-contained function so downloaded cards can include it. */
function jingle() {
  let ac = null;
  const set = t => document.querySelectorAll('.music').forEach(b => b.textContent = t);
  const stop = () => { if (ac) { ac.close(); ac = null; } set('Play music'); };
  document.addEventListener('click', e => {
    if (!e.target.closest('.music')) return;
    if (ac) return stop();
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); let t = ac.currentTime + .05, last;
    const F = {C: 262, D: 294, E: 330, F: 349, G: 392};
    for (const n of 'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2'.split(' ')) {
      const d = parseFloat(n.slice(1)) * .26, o = ac.createOscillator(), v = ac.createGain();
      o.type = 'triangle'; o.frequency.value = F[n[0]] * 2; v.gain.setValueAtTime(.18, t); v.gain.exponentialRampToValueAtTime(.001, t + d * .95);
      o.connect(v).connect(ac.destination); o.start(t); o.stop(t + d); t += d; last = o;
    }
    last.onended = stop; set('Stop music');
  });
}
jingle();

/* paid card as a standalone animated web page */
async function animatedFile(item) {
  const css = await (await fetch('assets/style.css')).text(), p = find(item.p);
  const body = `<div class="card" style="--a:${p.a};--b:${p.b}"><h3>${esc(p.heading || 'Merry Christmas')}</h3><p class="to">Dear <b>${esc(item.t)}</b>,</p><div class="art">${svg(p)}</div><p class="msg">${esc(message(item))}</p><p class="from">With love, ${esc(item.f)}</p></div><p style="text-align:center"><button class="btn red music">Play music</button></p>`;
  const flakes = Array.from({length: 40}, (_, i) => `<i style="position:fixed;top:-12px;left:${(i * 37) % 100}%;width:6px;height:6px;border-radius:9px;background:#fff;pointer-events:none;animation:fall ${7 + i % 7}s ${-(i % 11)}s linear infinite"></i>`).join('');
  return new Blob([`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>A Christmas card for ${esc(item.t)}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&family=Mukta:wght@400;600&display=swap"><style>${css}\nbody{padding:28px 18px}@keyframes fall{to{transform:translateY(105vh)}}</style>${flakes}${body}<script>(${jingle})()<\/script>`], {type: 'text/html'});
}

/* server calls */
async function api(name, body) {
  try {
    const res = await fetch('/.netlify/functions/' + name, body ? {method: 'POST', body: JSON.stringify(body)} : undefined);
    const data = await res.json();
    return {status: res.status, ...data};
  } catch { return {status: 0, error: 'offline'}; }
}
all('canvas.snow').forEach(c => snow(c, 110));

/* product listing card */
function productCard(p) {
  return `<article class="box item">${thumb(p)}<h3>${p.name}</h3><p>${p.desc}</p><span class="price">${inr(p.price)}</span>
  <div class="actions"><a class="btn" href="product.html?p=${p.id}">View Details</a><a class="btn solid" href="customize.html#p=${p.id}">Customize</a>
  <button class="btn" data-add="${p.id}">Add to Cart</button><a class="btn red" href="customize.html#p=${p.id}&buy=1">Buy Now</a></div></article>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const problem = cart.add({p: b.dataset.add, t: '', f: '', m: 0});
  b.textContent = problem || 'Added. Add names in cart';
});
