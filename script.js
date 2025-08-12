/* Shared script for both pages:
   - Canvas starfield
   - Background color / gradient changer
   - Reveal animation for cards (discover page)
*/

(() => {
  /* ---------- Starfield Canvas ---------- */
  const canvas = document.getElementById('starfield');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = canvas.width = innerWidth;
    let h = canvas.height = innerHeight;
    const numStars = Math.floor((w*h) / 12000); // density
    const stars = [];

    function rand(min, max){ return Math.random()*(max-min)+min }

    function initStars(){
      stars.length = 0;
      for(let i=0;i<numStars;i++){
        stars.push({
          x: Math.random()*w,
          y: Math.random()*h,
          z: rand(0.2,1),
          r: rand(0.3,1.6),
          vx: rand(-0.05,0.05),
          vy: rand(-0.08,0.08)
        });
      }
    }

    function resize(){
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      initStars();
    }
    addEventListener('resize', resize);

    function draw(){
      ctx.clearRect(0,0,w,h);
      // subtle gradient background overlay (canvas above body background)
      const grad = ctx.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'rgba(5,8,20,0.0)');
      grad.addColorStop(1,'rgba(7,17,40,0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0,0,w,h);

      for(const s of stars){
        s.x += s.vx;
        s.y += s.vy;
        // wrap
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;

        const alpha = s.z * 0.9;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.arc(s.x, s.y, s.r * (s.z*1.6), 0, Math.PI*2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    initStars();
    draw();
  }

  /* ---------- Background color/gradient changer ---------- */
  const bgBtn = document.getElementById('bgBtn');
  function randomCosmicGradient(){
    const palette = [
      ['#0f0c29','#302b63','#24243e'],
      ['#0f2027','#203a43','#2c5364'],
      ['#1f1c2c','#281e5d','#1a2980'],
      ['#000428','#004e92','#0f2027'],
      ['#070d2d','#2a2b63','#4b6cb7']
    ];
    const p = palette[Math.floor(Math.random()*palette.length)];
    return `linear-gradient(180deg, ${p[0]}, ${p[1]}, ${p[2]})`;
  }
  if (bgBtn){
    bgBtn.addEventListener('click', () => {
      document.body.style.background = randomCosmicGradient();
      // tiny particle flash by toggling canvas opacity for effect (optional)
      const c = document.getElementById('starfield');
      if (c) { c.style.opacity = 0.7; setTimeout(()=> c.style.opacity = 1, 220); }
    });
  }

  /* ---------- Reveal cards on scroll (Discover page) ---------- */
  const cards = document.querySelectorAll('.card');
  if (cards.length){
    const obs = new IntersectionObserver((entries) => {
      for(const e of entries){
        if (e.isIntersecting) {
          e.target.classList.add('show');
        }
      }
    }, { threshold: 0.18 });

    cards.forEach(c => obs.observe(c));
  }

  /* Accessibility: keyboard focus improvement for nav links */
  document.querySelectorAll('.navbar a').forEach(a => {
    a.addEventListener('focus', () => a.classList.add('focused'));
    a.addEventListener('blur', () => a.classList.remove('focused'));
  });

})();
