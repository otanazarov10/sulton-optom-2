// Festive: snow + 4-side lights + simple music (WebAudio, no external file)
(function () {
  function ready(fn){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  ready(function(){
    // 4-side garlands
    var garlands = Array.prototype.slice.call(document.querySelectorAll('.garland'));
    function buildGarlands(){
      var small = window.innerWidth <= 680;
      garlands.forEach(function(g){
        g.innerHTML = '';
        var isVertical = g.classList.contains('garland-left') || g.classList.contains('garland-right');
        g.style.display = '';
        var size = isVertical ? window.innerHeight : window.innerWidth;
        var spacing = isVertical ? (small ? 42 : 34) : (small ? 34 : 38);
        var count = Math.max(8, Math.floor(size / spacing));
        if (small) count = Math.min(count, isVertical ? 14 : 12);
        for (var i=0;i<count;i++){
          var b=document.createElement('span');
          b.className='bulb';
          b.style.animationDelay = (Math.random()*1.2).toFixed(2) + 's';
          g.appendChild(b);
        }
      });
    }
    if (garlands.length) {
      buildGarlands();
      var rt;
      window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(buildGarlands, 150); });
    }

    // Snow
    var canvas = document.getElementById('snow-canvas');
    var snowOn = true;
    var ctx = canvas ? canvas.getContext('2d') : null;
    var flakes = [];
    var w=0,h=0,raf=0;

    function resize(){
      if(!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    function makeFlakes(){
      var small = window.innerWidth <= 680;
      var n = small ? Math.min(70, Math.max(35, Math.floor(w/12))) : Math.min(160, Math.max(70, Math.floor(w/10)));
      flakes = [];
      for(var i=0;i<n;i++){
        flakes.push({x:Math.random()*w, y:Math.random()*h, r:Math.random()*2.6+0.8, s:Math.random()*0.8+0.3, d:Math.random()*0.8-0.4, a:Math.random()*0.5+0.4});
      }
    }
    function draw(){
      if(!ctx || !canvas) return;
      ctx.clearRect(0,0,w,h);
      if(snowOn){
        for(var i=0;i<flakes.length;i++){
          var f=flakes[i];
          ctx.beginPath();
          ctx.fillStyle = i % 5 === 0 ? 'rgba(233,190,105,'+Math.min(0.85,f.a+0.2)+')' : 'rgba(255,255,255,'+Math.min(0.95,f.a+0.28)+')';
          ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
          ctx.fill();
          f.y += f.s;
          f.x += Math.sin(f.y*0.01) * 0.4 + f.d*0.2;
          if(f.y > h+5){ f.y = -5; f.x = Math.random()*w; }
          if(f.x > w+5) f.x = -5;
          if(f.x < -5) f.x = w+5;
        }
      }
      raf = requestAnimationFrame(draw);
    }

    if(canvas && ctx){
      resize(); makeFlakes(); draw();
      window.addEventListener('resize', function(){ resize(); makeFlakes(); });
    }

    var snowBtn = document.getElementById('snow-toggle');
    function setSnow(on){
      snowOn = !!on;
      if(snowBtn){ snowBtn.textContent = snowOn ? '\u2744 Qor: Yoniq' : '\u2744 Qor: O\'chiq'; snowBtn.setAttribute('aria-pressed', snowOn ? 'true':'false'); }
      if(canvas) canvas.style.display = snowOn ? 'block' : 'none';
    }
    if(snowBtn) snowBtn.addEventListener('click', function(){ setSnow(!snowOn); });
    setSnow(true);

    // Music (pleasant melody via WebAudio). On mobile browsers it starts only after user tap.
    var musicOn = false;
    var audioCtx = null;
    var master = null;
    var timer = null;
    var step = 0;
    var melody = [523.25,659.25,783.99,659.25,587.33,659.25,698.46,587.33,523.25,659.25,783.99,1046.5,783.99,698.46,659.25,587.33];
    var musicBtn = document.getElementById('music-toggle');

    function ensureAudio(){
      if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if(!master){ master = audioCtx.createGain(); master.gain.value = 0.6; master.connect(audioCtx.destination); }
      return audioCtx;
    }
    function playNote(freq, start, dur, vol){
      if(!audioCtx || !master) return;
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(vol || 0.07, start + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur - 0.02);
      o.connect(g); g.connect(master);
      o.start(start);
      o.stop(start + dur);
    }

    function startMusic(){
      var ctx = ensureAudio();
      if(ctx.state === 'suspended') { ctx.resume().catch(function(){}); }
      if(timer) clearInterval(timer);
      step = 0;
      timer = setInterval(function(){
        if(!musicOn || !audioCtx) return;
        var now = audioCtx.currentTime;
        var f = melody[step % melody.length];
        playNote(f, now + 0.01, 0.28, 0.07);
        if(step % 4 === 0) playNote(f/2, now + 0.01, 0.35, 0.035);
        if(step % 2 === 0) playNote(f*2, now + 0.01, 0.12, 0.015);
        step++;
      }, 320);
    }
    function stopMusic(){
      if(timer){ clearInterval(timer); timer = null; }
      // Don't hard-suspend on mobile; just stop scheduling notes.
    }
    function setMusic(on){
      musicOn = !!on;
      if(musicBtn){ musicBtn.textContent = '\uD83C\uDFB5'; musicBtn.setAttribute('aria-pressed', musicOn ? 'true':'false'); }
      if(musicOn) startMusic(); else stopMusic();
    }
    if(musicBtn) {
      musicBtn.addEventListener('click', function(){
        // unlock/resume on explicit gesture for mobile browsers
        try { ensureAudio(); if(audioCtx.state === 'suspended') audioCtx.resume(); } catch(e) {}
        setMusic(!musicOn);
      });
    }
  });
})();
