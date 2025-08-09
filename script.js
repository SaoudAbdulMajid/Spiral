// Spiral starfield + interactions
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let w, h, stars;
const DPR = Math.min(window.devicePixelRatio || 1, 2);

function resize(){
  w = canvas.width = Math.floor(window.innerWidth * DPR);
  h = canvas.height = Math.floor(window.innerHeight * DPR);
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  const count = Math.floor((w*h) / (12000 * DPR));
  stars = Array.from({length: count}).map(() => ({
    x: Math.random() * w,
    y: Math.random() * h,
    z: Math.random() * 0.6 + 0.4,
    s: Math.random() * 1.6 + 0.2,
    vx: (Math.random() * 0.2 - 0.1) * DPR,
    vy: (Math.random() * 0.2 - 0.1) * DPR
  }));
}
resize();
window.addEventListener('resize', resize);

function tick(){
  ctx.clearRect(0,0,w,h);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for(const star of stars){
    star.x += star.vx * star.z;
    star.y += star.vy * star.z;
    if(star.x < 0) star.x = w; if(star.x > w) star.x = 0;
    if(star.y < 0) star.y = h; if(star.y > h) star.y = 0;
    const g = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, 2.5 * DPR * star.s);
    g.addColorStop(0, `rgba(200,220,255,${0.9*star.z})`);
    g.addColorStop(1, 'rgba(200,220,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(star.x, star.y, 2.2 * DPR * star.s, 0, Math.PI*2);
    ctx.fill();
  }
  ctx.restore();
  requestAnimationFrame(tick);
}
tick();

// Minor UI behavior
document.getElementById('year').textContent = new Date().getFullYear();

// Simple form handler
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! Your message has been noted.');
});
