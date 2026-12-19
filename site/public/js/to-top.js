// "Back to top" arrow for long pages, on the public site (loaded by src/layouts/Base.astro) and the
// admin pages (loaded by public/admin/nav.js; not the editor, which scrolls inside its own panes).
// It appears bottom right only on pages at least 2.5 screens tall, once the reader is a screen down.
// It sits in a shadow root, so page styles don't reach it. Colors come from the page's own tokens:
// the admin pages' --a-* (public/admin/admin.css) or the public site's --ink and --paper.
(() => {
  if (window.__siteToTop) return; // loaded twice: keep one
  window.__siteToTop = true;

  const host = document.createElement('div');
  host.className = 'site-to-top';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host { all: initial; }
    button {
      --fg: var(--a-strong, var(--ink, #111)); --bg: var(--a-panel, var(--paper, #fff));
      --line: var(--a-line, var(--muted, #777)); --focus: var(--a-accent-text, #1a5fb4);
      position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom));
      z-index: 50; width: 44px; height: 44px; padding: 0; display: grid; place-items: center;
      border: 1px solid var(--line); border-radius: 50%; background: var(--bg); color: var(--fg);
      box-shadow: 0 2px 10px rgba(0, 0, 0, .18); cursor: pointer;
      opacity: 0; visibility: hidden; transform: translateY(8px);
      transition: opacity .25s ease, transform .25s ease, visibility 0s linear .25s;
    }
    button.on { opacity: .9; visibility: visible; transform: none; transition: opacity .25s ease, transform .25s ease; }
    button:hover { opacity: 1; transform: translateY(-2px); }
    button:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; opacity: 1; }
    svg { display: block; }
    @media (prefers-reduced-motion: reduce) { button, button.on, button:hover { transition: none; transform: none; } }
    @media print { button { display: none; } }
  </style><button type="button" aria-label="Back to top" title="Back to top">
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </button>`;
  const btn = root.querySelector('button');

  let queued = false;
  const update = () => {
    queued = false;
    const screen = window.innerHeight;
    const long = document.documentElement.scrollHeight >= screen * 2.5;
    btn.classList.toggle('on', long && window.scrollY > screen);
  };
  const soon = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  btn.addEventListener('click', () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    // Keyboard and screen-reader users continue from the top too: focus the page's main heading.
    const target = document.querySelector('main h1') || document.querySelector('h1') || document.querySelector('main');
    if (target) {
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
      target.focus({ preventScroll: true });
    }
  });

  const start = () => {
    document.body.append(host);
    addEventListener('scroll', soon, { passive: true });
    addEventListener('resize', soon);
    update();
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
