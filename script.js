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
