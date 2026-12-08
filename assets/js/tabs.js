(function () {
  var TABS = [
    { id: 'projects', label: 'Open-Source & RF', path: 'portfolio / open-source-rf' },
    { id: 'teknofest', label: 'TEKNOFEST & Robotics', path: 'portfolio / teknofest-robotics' },
    { id: 'skills', label: 'Technical Skills', path: 'portfolio / technical-skills' },
    { id: 'about', label: 'About Me', path: 'portfolio / about-me' }
  ];

  var currentIndex = 0;

  function findIndexById(id) {
    var clean = (id || '').replace(/^#/, '').toLowerCase();
    if (clean === 'robotics') clean = 'teknofest';
    if (clean === 'aboutme') clean = 'about';
    for (var i = 0; i < TABS.length; i++) {
      if (TABS[i].id === clean) return i;
    }
    return -1;
  }

  function activateTab(nextIndex, updateHash) {
    if (nextIndex < 0) nextIndex = TABS.length - 1;
    if (nextIndex >= TABS.length) nextIndex = 0;

    var direction = nextIndex >= currentIndex ? 'slide-right' : 'slide-left';
    var initialRender = currentIndex === nextIndex && !updateHash;
    currentIndex = nextIndex;
    var activeTab = TABS[currentIndex];

    var panels = document.querySelectorAll('.tab-panel');
    for (var i = 0; i < panels.length; i++) {
      var panel = panels[i];
      var isMatch = panel.getAttribute('data-panel') === activeTab.id;
      panel.classList.remove('is-active', 'slide-right', 'slide-left');
      if (isMatch) {
        panel.classList.add('is-active');
        if (!initialRender) {
          void panel.offsetWidth;
          panel.classList.add(direction);
        }
      }
    }

    var triggers = document.querySelectorAll('[data-tab-target]');
    for (var j = 0; j < triggers.length; j++) {
      var btn = triggers[j];
      var match = btn.getAttribute('data-tab-target') === activeTab.id;
      btn.classList.toggle('is-active', match);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', match ? 'true' : 'false');
      }
    }

    var headingEl = document.getElementById('window-heading');
    if (headingEl) headingEl.textContent = activeTab.path;

    var indicatorEl = document.getElementById('tab-indicator');
    if (indicatorEl) indicatorEl.textContent = (currentIndex + 1) + ' / ' + TABS.length + ' — ' + activeTab.label;

    var prevIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    var nextIdx = (currentIndex + 1) % TABS.length;

    var prevLabelEl = document.getElementById('prev-tab-label');
    if (prevLabelEl) prevLabelEl.textContent = TABS[prevIndex].label;

    var nextLabelEl = document.getElementById('next-tab-label');
    if (nextLabelEl) nextLabelEl.textContent = TABS[nextIdx].label;

    if (updateHash) {
      if (history.replaceState) {
        history.replaceState(null, '', '#' + activeTab.id);
      } else {
        window.location.hash = activeTab.id;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var defaultId = window.DEFAULT_TAB || 'projects';
    var fromHash = findIndexById(window.location.hash);
    var startIndex = fromHash !== -1 ? fromHash : Math.max(0, findIndexById(defaultId));

    currentIndex = startIndex;
    activateTab(startIndex, false);

    var triggers = document.querySelectorAll('[data-tab-target]');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = this.getAttribute('data-tab-target');
        var idx = findIndexById(targetId);
        if (idx !== -1) activateTab(idx, true);
      });
    }

    var prevBtns = document.querySelectorAll('[data-tab-prev]');
    for (var p = 0; p < prevBtns.length; p++) {
      prevBtns[p].addEventListener('click', function () {
        activateTab(currentIndex - 1, true);
      });
    }

    var nextBtns = document.querySelectorAll('[data-tab-next]');
    for (var n = 0; n < nextBtns.length; n++) {
      nextBtns[n].addEventListener('click', function () {
        activateTab(currentIndex + 1, true);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') {
        activateTab(currentIndex + 1, true);
      } else if (e.key === 'ArrowLeft') {
        activateTab(currentIndex - 1, true);
      }
    });

    // Touch swipe left / right on mobile
    var windowEl = document.querySelector('.tab-window');
    var touchStartX = null;
    var touchStartY = null;
    if (windowEl) {
      windowEl.addEventListener('touchstart', function (e) {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      }, { passive: true });

      windowEl.addEventListener('touchend', function (e) {
        if (touchStartX === null || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) activateTab(currentIndex + 1, true);
          else activateTab(currentIndex - 1, true);
        }
      }, { passive: true });
    }

    window.addEventListener('hashchange', function () {
      var idx = findIndexById(window.location.hash);
      if (idx !== -1 && idx !== currentIndex) {
        activateTab(idx, false);
      }
    });
  });
})();
