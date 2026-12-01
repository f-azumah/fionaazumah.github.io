// Gentle reveal-on-scroll. Skipped entirely when the visitor prefers reduced motion.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll(
    '.hero-text, .section-title, .work-card, .about, .other, .contact, ' +
    '.cs-head, .block, .find, .quotes blockquote, .challenge, .highlight, .analysis, .phone, ' +
    '.art-head, .art-cols figure'
  );
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-reveal');
  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    // small stagger for items that sit side by side
    if (el.matches('.find, .art-cols figure')) el.style.transitionDelay = ((i % 3) * 80) + 'ms';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach(function (el) { io.observe(el); });
})();
