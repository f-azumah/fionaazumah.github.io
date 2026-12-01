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

// Hero brush: paint once on load, repaint on hover, rest when done.
(function(){
  var art=document.querySelector('.brush-art'); if(!art) return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){art.classList.add('done');return;}
  function play(){ art.classList.remove('play','done'); void art.offsetWidth; art.classList.add('play'); }
  art.addEventListener('animationend',function(e){ if(e.animationName==='paintFA'){ art.classList.remove('play'); art.classList.add('done'); }});
  art.addEventListener('mouseenter',function(){ if(!art.classList.contains('play')) play(); });
  setTimeout(play,400);
})();
