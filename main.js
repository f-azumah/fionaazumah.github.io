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

// Hero brush: paints "fa" with JavaScript (works in every browser), repaints on hover.
(function(){
  var art=document.querySelector('.brush-art'); if(!art) return;
  var data=JSON.parse(art.getAttribute('data-timeline'));
  var svg=art.querySelector('svg');
  var travel=svg.querySelector('.travel');
  var brush=svg.querySelector('.brush');
  var tip=svg.querySelector('.tip');
  var rvs=[].slice.call(svg.querySelectorAll('.rv'));
  var lens=rvs.map(function(p){ var l=p.getTotalLength(); p.style.strokeDasharray=l+' '+l; return l; });
  var travelLen=travel.getTotalLength();
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var playing=false, t0=0;
  function ease(x){ return x<.5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2; }
  function clamp(x){ return x<0?0:x>1?1:x; }
  function setReveal(t){
    rvs.forEach(function(p,i){
      var r=data.reveals[i], k=ease(clamp((t-r[0])/r[1]));
      p.style.strokeDashoffset=lens[i]*(1-k);
    });
  }
  function distAt(t){
    var sg=data.segs;
    for(var i=0;i<sg.length;i++){
      var s=sg[i];
      if(t<=s[1]){ var k=clamp((t-s[0])/((s[1]-s[0])||1)); if(s[4]) k=ease(k); return s[2]+(s[3]-s[2])*k; }
    }
    return data.totalDist;
  }
  function place(x,y,a,flex){
    brush.setAttribute('transform','translate('+x.toFixed(2)+','+y.toFixed(2)+') rotate('+a.toFixed(2)+') translate(-130,-13)');
    tip.setAttribute('transform','rotate('+flex.toFixed(2)+' 88 13)');
  }
  function restPose(){ place(data.rest.x,data.rest.y,data.rest.angle,0); }
  function frame(now){
    var t=(now-t0)/1000;
    setReveal(t);
    if(t<data.paintEnd){
      var p=travel.getPointAtLength(distAt(t)/data.totalDist*travelLen);
      place(p.x,p.y,data.paintAngle,Math.sin(t*10.5)*8);
      requestAnimationFrame(frame);
    } else if(t<data.paintEnd+data.restDur){
      var k=ease(clamp((t-data.paintEnd)/data.restDur));
      var e=travel.getPointAtLength(travelLen);
      var x=e.x+(data.rest.x-e.x)*k, y=e.y+(data.rest.y-e.y)*k, a=data.paintAngle+(data.rest.angle-data.paintAngle)*k;
      var settle=Math.sin(k*Math.PI*3)*7*(1-k);
      place(x,y,a,settle);
      requestAnimationFrame(frame);
    } else { setReveal(1e6); restPose(); playing=false; }
  }
  function play(){ if(playing) return; playing=true; t0=performance.now(); requestAnimationFrame(frame); }
  if(reduce){ setReveal(1e6); restPose(); return; }
  setReveal(0);
  var e=travel.getPointAtLength(0); place(e.x,e.y-60,data.paintAngle,0);
  art.addEventListener('mouseenter',play);
  art.addEventListener('click',play);
  setTimeout(play,500);
})();
