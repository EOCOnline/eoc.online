// Set the theme before the page paints, so there is no flash of the wrong colors.
// Loaded as a file, not inline, because the site's Content-Security-Policy blocks inline scripts.
(function () {
  var t = null;
  try { t = localStorage.getItem('theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
})();
