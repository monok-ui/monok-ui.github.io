// Runs before first paint, so the page never flashes the wrong color mode or platform.
(function () {
  var root = document.documentElement;
  var query = matchMedia('(prefers-color-scheme: dark)');
  var platforms = ['react', 'vue', 'angular', 'react-native'];
  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }
  function applyMode() {
    var saved = read('monok-mode');
    root.setAttribute('data-mk-mode', saved === 'dark' || saved === 'light' ? saved : query.matches ? 'dark' : 'light');
  }
  // The styles read `data-theme`. The choice of the reader is kept in `data-mk-mode`.
  function applyTheme() {
    root.setAttribute('data-theme', root.getAttribute('data-mk-mode'));
  }
  function applyPlatform() {
    // A link such as `?platform=vue` wins, so people can send what they see.
    var asked = new URLSearchParams(location.search).get('platform');
    var saved = read('monok-platform');
    var platform = platforms.indexOf(asked) >= 0 ? asked : platforms.indexOf(saved) >= 0 ? saved : 'react';
    root.setAttribute('data-platform', platform);
  }
  applyMode();
  applyTheme();
  applyPlatform();
  new MutationObserver(applyTheme).observe(root, { attributeFilter: ['data-mk-mode'] });
  query.addEventListener('change', applyMode);
  addEventListener('storage', function (event) {
    if (event.key === 'monok-platform') applyPlatform();
    else applyMode();
  });
})();
