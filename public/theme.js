// Runs before first paint, so the page never flashes the wrong color mode, platform, or design style.
(function () {
  var root = document.documentElement;
  var query = matchMedia('(prefers-color-scheme: dark)');
  var platforms = ['react', 'vue', 'angular', 'react-native'];
  var designs = ['solid', 'glass', 'island'];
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
  function applyPlatform() {
    // A link such as `?platform=vue` wins, so people can send what they see.
    var asked = new URLSearchParams(location.search).get('platform');
    var saved = read('monok-platform');
    var platform = platforms.indexOf(asked) >= 0 ? asked : platforms.indexOf(saved) >= 0 ? saved : 'react';
    root.setAttribute('data-platform', platform);
  }
  function applyDesign() {
    var asked = new URLSearchParams(location.search).get('design');
    var saved = read('monok-design');
    var design = designs.indexOf(asked) >= 0 ? asked : designs.indexOf(saved) >= 0 ? saved : 'solid';
    root.setAttribute('data-site-design', design);
  }
  applyMode();
  applyPlatform();
  applyDesign();
  query.addEventListener('change', applyMode);
  addEventListener('storage', function (event) {
    if (event.key === 'monok-platform') applyPlatform();
    else if (event.key === 'monok-design') applyDesign();
    else applyMode();
  });
})();
