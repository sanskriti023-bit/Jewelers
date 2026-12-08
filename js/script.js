// Product data: file, name, product code (as shown on the catalogue photo), category
const pieces = [
  ['01-lakshmi-kada-bangles', 'Lakshmi kada bangles', 'BG22-3739 / 3740', 'antique'],
  ['02-emerald-floral-bangles', 'Emerald floral bangles', 'BG22-4297 / 4298', 'antique'],
  ['03-aqua-stone-necklace-set', 'Aqua stone necklace set', 'NL18-334 / NTS18-346', 'polki'],
  ['04-pearl-moonstone-choker', 'Pearl and moonstone choker set', 'NEC14-5 / NET14-2', 'polki'],
  ['05-polki-emerald-necklace-set', 'Polki emerald necklace set', 'NL18-282 / NTS18-230', 'polki'],
  ['06-emerald-diamond-studs', 'Emerald diamond studs', 'DTS18-2194', 'diamond'],
  ['07-diamond-jhumkas', 'Diamond jhumkas', 'DBU18-8', 'diamond'],
  ['08-emerald-drop-earrings', 'Emerald drop earrings', 'DTS18-2062', 'diamond'],
  ['09-diamond-vaddanam', 'Diamond vaddanam', 'DVD18-114', 'diamond'],
  ['10-peacock-diamond-vaddanam', 'Peacock diamond vaddanam', 'DVD18-104', 'diamond'],
  ['11-ruby-diamond-necklace-set', 'Ruby diamond necklace set', 'DNL18-631 / DNT18-255', 'diamond'],
  ['12-emerald-diamond-necklace-set', 'Emerald diamond necklace set', 'DNL18-629 / DNT18-253', 'diamond'],
  ['13-diamond-bridal-necklace', 'Diamond bridal necklace', 'DNL18-524', 'diamond'],
  ['14-lakshmi-antique-choker', 'Lakshmi antique choker', 'CHK22-82', 'antique'],
  ['15-kasu-temple-necklace', 'Kasu temple necklace', 'NL22-3354', 'antique'],
  ['16-kemp-bridal-choker', 'Kemp bridal choker', 'CHK22-131', 'antique'],
  ['17-lakshmi-kemp-necklace-set', 'Lakshmi kemp necklace set', 'NL22-2617 / NTS22-381', 'antique']
].map(([file, name, code, cat]) => ({ src: `images/products/${file}.jpg`, name, code, cat }));

/* ---------- Gallery ---------- */
const gallery = document.getElementById('gallery');
gallery.innerHTML = pieces.map((p, i) => `
  <button class="item" data-cat="${p.cat}" data-i="${i}" aria-label="View ${p.name}">
    <img src="${p.src}" alt="${p.name}" loading="lazy">
    <span class="cap"><span class="name">${p.name}</span><span class="code">${p.code}</span></span>
  </button>`).join('');

let visible = pieces.map((_, i) => i);

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    const f = btn.dataset.filter;
    visible = [];
    gallery.querySelectorAll('.item').forEach(el => {
      const show = f === 'all' || el.dataset.cat === f;
      el.classList.toggle('hide', !show);
      if (show) visible.push(Number(el.dataset.i));
    });
  });
});

/* ---------- Lightbox ---------- */
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbName = document.getElementById('lbName');
const lbCode = document.getElementById('lbCode');
let pos = 0, opener = null;

function show(i) {
  const p = pieces[visible[i]];
  lbImg.src = p.src; lbImg.alt = p.name;
  lbName.textContent = p.name; lbCode.textContent = 'Code: ' + p.code;
  pos = i;
}
function openLb(index, trigger) {
  opener = trigger;
  show(visible.indexOf(index));
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lbClose').focus();
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = '';
  if (opener) opener.focus();
}
const step = d => show((pos + d + visible.length) % visible.length);

gallery.addEventListener('click', e => {
  const item = e.target.closest('.item');
  if (item) openLb(Number(item.dataset.i), item);
});
document.getElementById('lbClose').addEventListener('click', closeLb);
document.getElementById('lbPrev').addEventListener('click', () => step(-1));
document.getElementById('lbNext').addEventListener('click', () => step(1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

/* ---------- Reviews slider ---------- */
const slides = document.querySelectorAll('.slide');
const count = document.getElementById('count');
let cur = 0, timer;
function go(n) {
  slides[cur].classList.remove('active');
  cur = (n + slides.length) % slides.length;
  slides[cur].classList.add('active');
  count.textContent = `${cur + 1} / ${slides.length}`;
}
function auto() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 7000); }
document.getElementById('prev').addEventListener('click', () => { go(cur - 1); auto(); });
document.getElementById('next').addEventListener('click', () => { go(cur + 1); auto(); });
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) auto();

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', navLinks.classList.toggle('open'));
});
navLinks.addEventListener('click', e => {
  if (e.target.tagName === 'A') { navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});

/* ---------- Viewing request form (front-end demo) ---------- */
document.getElementById('visitForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const phone = document.getElementById('fPhone').value.replace(/\s+/g, '');
  const msg = document.getElementById('formMsg');
  if (!name || !/^\+?\d{10,13}$/.test(phone)) {
    msg.textContent = 'Please enter your name and a valid phone number.';
    return;
  }
  msg.textContent = `Thank you, ${name}. Our team will call you on ${phone} shortly.`;
  e.target.reset();
});
