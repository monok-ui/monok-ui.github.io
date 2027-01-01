// Runs before first paint, so the page never flashes the wrong color mode, platform, or design style.
(function () {
  var root = document.documentElement;
  var query = matchMedia('(prefers-color-scheme: dark)');
  var platforms = ['react', 'vue', 'angular', 'react-native', 'uni-app', 'wc'];
  var designs = ['solid', 'glass', 'nocturne'];
  var presets = { solid: 'crisp', glass: 'frost', nocturne: 'amber' };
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
    if (root.hasAttribute('data-frame-design')) {
      var allowed = (root.getAttribute('data-frame-designs') || '').split(/\s+/).filter(Boolean);
      var effective = allowed.length === 0 || allowed.indexOf(design) >= 0 ? design : allowed[0];
      root.setAttribute('data-mk-design', effective);
      root.setAttribute('data-mk-preset', presets[effective] || 'crisp');
    }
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
