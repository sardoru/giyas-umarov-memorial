(function () {
  'use strict';

  var THEME_KEY = 'theme';
  var SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function getPreferredTheme() {
    var urlTheme = new URLSearchParams(window.location.search).get('theme');
    if (urlTheme === 'dark' || urlTheme === 'light') return urlTheme;
    var stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (document.body) document.body.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    var btn = document.querySelector('.theme-toggle');
    if (btn) btn.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
  }

  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getPreferredTheme());

    // Reading progress hairline
    var bar = document.createElement('div');
    bar.className = 'reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    // Theme toggle
    var toggleBtn = document.querySelector('.theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    // Upgrade horizontal 13-button .lang-switcher into a sleek compact dropdown
    var switcher = document.querySelector('.lang-switcher');
    if (switcher && !switcher.classList.contains('is-dropdown')) {
      var btns = Array.from(switcher.querySelectorAll('.lang-btn'));
      var active = switcher.querySelector('.lang-btn.active') || btns[0];
      var code = active ? active.textContent.trim() : 'EN';
      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'lang-dropdown-btn';
      trigger.setAttribute('aria-label', 'Select language');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><span>' + code + '</span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      var menu = document.createElement('div');
      menu.className = 'lang-menu';
      btns.forEach(function (b) { menu.appendChild(b); });
      switcher.innerHTML = '';
      switcher.classList.add('is-dropdown');
      switcher.appendChild(trigger);
      switcher.appendChild(menu);

      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = switcher.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (e) {
        if (!switcher.contains(e.target)) {
          switcher.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Mobile menu
    var hamburger = document.querySelector('.nav__hamburger');
    var mobileMenu = document.querySelector('.mobile-menu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function () {
        mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active');
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.remove('open');
          hamburger.classList.remove('active');
        });
      });
    }

    // Scroll progress + smart header hide
    var header = document.querySelector('.site-header');
    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var y = window.pageYOffset;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
      if (header) {
        if (y > lastScroll && y > 140) header.classList.add('hidden');
        else header.classList.remove('hidden');
      }
      lastScroll = y;
    }, { passive: true });

    // Lightbox for article scan/bust images
    var zoomables = document.querySelectorAll('.article-scans__item img');
    if (zoomables.length > 0) {
      var lb = document.querySelector('.lightbox');
      if (!lb) {
        lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.innerHTML = '<button class="lightbox__close" type="button" aria-label="Close">&times;</button><img src="" alt="">';
        document.body.appendChild(lb);
      }
      var lbImg = lb.querySelector('img');
      zoomables.forEach(function (img) {
        img.addEventListener('click', function () {
          lbImg.src = img.src;
          lbImg.alt = img.alt;
          lb.classList.add('open');
        });
      });
      lb.addEventListener('click', function () { lb.classList.remove('open'); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') lb.classList.remove('open');
      });
    }
  });
})();
