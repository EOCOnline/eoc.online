// Loaded as a file, not inline, because the site's Content-Security-Policy blocks inline scripts.

// Turn protected email addresses and phone numbers back into links. The page holds them reversed
// and base64-encoded in <span class="protect" data-k="…" data-kind="email|phone">, so simple
// scrapers don't find them (protectContacts in stefanfreelan.com's src/lib/content.ts makes them).
document.querySelectorAll('.protect[data-k]').forEach(function (el) {
  var value = decodeURIComponent(escape(atob(el.dataset.k))).split('').reverse().join('');
  var a = document.createElement('a');
  if (el.dataset.kind === 'text') { el.replaceWith(value); return; }
  a.href = (el.dataset.kind === 'phone' ? 'tel:' + value.replace(/[^\d+]/g, '') : 'mailto:' + value);
  a.textContent = value;
  el.replaceWith(a);
});

// mailto links keep their own text; the build moves the address into data-mailto.
document.querySelectorAll('a[data-mailto]').forEach(function (a) {
  a.href = 'mailto:' + decodeURIComponent(escape(atob(a.dataset.mailto))).split('').reverse().join('');
});

// Light/dark toggle (<button class="theme-toggle">). theme-init.js set the starting theme.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  function label() { btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); }
  label();
  function flip() {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  }
  // Colors blend where the browser has view transitions; otherwise, and for reduced motion, they switch at once.
  btn.addEventListener('click', function () {
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(flip);
    } else {
      flip();
    }
  });
})();

// Phone menu (<details class="menu">): close on Escape (focus back to "Menu") or on a tap outside it.
(function () {
  var menu = document.querySelector('details.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
})();
