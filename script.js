// Home / Shop toggle
const tabs = document.querySelector('.tabs');
const buttons = document.querySelectorAll('.tab');
const panels = { home: document.getElementById('panel-home'), shop: document.getElementById('panel-shop') };

buttons.forEach(btn => btn.addEventListener('click', () => {
  const key = btn.dataset.tab;
  buttons.forEach(b => {
    const on = b === btn;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on);
  });
  tabs.classList.toggle('shop', key === 'shop');
  Object.entries(panels).forEach(([k, el]) => el.hidden = k !== key);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}));

// Share (top-right button and the three-dot menus)
async function share(url) {
  const data = { title: document.title, url };
  try {
    if (navigator.share) { await navigator.share(data); return; }
    await navigator.clipboard.writeText(url);
    toast('Link copied');
  } catch (e) { /* user cancelled */ }
}
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    Object.assign(t.style, {
      position: 'fixed', left: '50%', bottom: '28px', transform: 'translateX(-50%)',
      background: '#fff', color: '#000', padding: '10px 18px', borderRadius: '999px',
      font: '700 14px Manrope, sans-serif', zIndex: 99, transition: 'opacity .25s'
    });
    document.body.appendChild(t);
  }
  t.textContent = msg; t.style.opacity = 1;
  clearTimeout(t._h); t._h = setTimeout(() => t.style.opacity = 0, 1600);
}
document.getElementById('shareBtn').addEventListener('click', () => share(location.href));
document.querySelectorAll('[data-share]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault(); e.stopPropagation();
  share(b.closest('a').href);
}));


// Structured background: staggered grid of product elements + hearts
(function () {
  const layer = document.getElementById('bgElements');
  const page = document.querySelector('.page');
  const seq = [
    ['tumbler', 62], ['heart1', 54], ['hoodie', 84], ['heart2', 50], ['glasses', 96], ['heart1', 46],
    ['hoodie', 78], ['tumbler', 58], ['heart2', 56], ['glasses', 90], ['heart1', 50], ['tumbler', 64]
  ];
  const rot = [-12, 9, -7, 12, -10, 8];
  function build() {
    layer.innerHTML = '';
    const H = page.scrollHeight, W = page.clientWidth;
    const top = 340, rowH = 128;
    let n = 0;
    for (let y = top, r = 0; y < H - 60; y += rowH, r++) {
      [0, 1].forEach(side => {
        const [name, size] = seq[(n * 2 + side * 3) % seq.length];
        const img = new Image();
        img.src = 'assets/' + name + '.png';
        img.alt = '';
        const w = Math.round(size * 0.9);
        img.style.width = w + 'px';
        img.style.left = (side ? W - w + 22 : -22) + 'px';
        img.style.top = (y + (side ? 48 : 0)) + 'px';
        img.style.transform = 'rotate(' + (side ? 1 : -1) * Math.abs(rot[(n + side) % rot.length]) + 'deg)';
        layer.appendChild(img);
      });
      n++;
    }
  }
  build();
  window.addEventListener('load', build);
  window.addEventListener('resize', build);
  document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => setTimeout(build, 30)));
})();
