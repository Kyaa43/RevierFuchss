// Revierfuchs – Interaktionen (Reveal, Parallax, mobiles Menü)
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal-Animationen beim Scrollen
  var revealEls = document.querySelectorAll('.reveal, .reveal-up');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Parallax der Baum-Silhouetten im Hero
  var treeBack = document.querySelector('.treeline-back');
  var treeFront = document.querySelector('.treeline-front');
  var heroEl = document.querySelector('.hero');
  if (heroEl && !reduceMotion) {
    var onScroll = function () {
      var y = Math.min(window.scrollY, heroEl.offsetHeight);
      if (treeBack) treeBack.style.transform = 'translateY(' + (y * 0.12) + 'px)';
      if (treeFront) treeFront.style.transform = 'translateY(' + (y * 0.22) + 'px)';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobiles Burger-Menü
  var nav = document.querySelector('nav');
  var toggle = document.querySelector('.nav-toggle');
  if (nav && toggle) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setOpen(false); });
  }
})();
