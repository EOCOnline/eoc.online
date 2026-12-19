// Starts Pagefind's search box (the index is built by `pagefind --site dist` after astro build).
window.addEventListener('DOMContentLoaded', () => {
  if (window.PagefindUI) new window.PagefindUI({ element: '#search', showSubResults: true });
  document.querySelector('#search input')?.setAttribute('aria-label', 'Search eoc.online');
});
