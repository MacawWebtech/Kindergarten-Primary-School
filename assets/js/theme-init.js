/* Runs in <head> before first paint: applies the saved theme + text direction
   and loads the matching Bootstrap build (LTR or RTL) so there is no flash. */
(function () {
  var d = document.documentElement, theme = null, dir = null;
  try { theme = localStorage.getItem('sr-theme'); dir = localStorage.getItem('sr-dir'); } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  dir = dir === 'rtl' ? 'rtl' : 'ltr';
  d.setAttribute('data-bs-theme', theme);
  d.setAttribute('dir', dir);
  var base = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap';
  document.write('<link id="bs-css" rel="stylesheet" href="' + base + (dir === 'rtl' ? '.rtl' : '') + '.min.css">');

  // Preloader: CSS draws it (see style.css, section 11); hide it once everything has loaded
  d.classList.add('preload');
  var done = function () {
    if (d.classList.contains('preload-done')) return;
    d.classList.add('preload-done');
    setTimeout(function () { d.classList.remove('preload', 'preload-done'); }, 600);
  };
  window.addEventListener('load', done);
  window.addEventListener('pageshow', function (e) { if (e.persisted) done(); });
  setTimeout(done, 6000); // safety net: never block the page if an image or font hangs
})();
