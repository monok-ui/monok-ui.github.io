// Runs before first paint so the page never flashes the wrong color mode.
(function () {
  var root = document.documentElement;
  var query = matchMedia('(prefers-color-scheme: dark)');
  function read() {
    try {
      return localStorage.getItem('monok-mode');
    } catch (error) {
      return null;
    }
  }
  function apply() {
    var saved = read();
    root.setAttribute('data-mk-mode', saved === 'dark' || saved === 'light' ? saved : query.matches ? 'dark' : 'light');
  }
  apply();
  query.addEventListener('change', apply);
  addEventListener('storage', apply);
})();
