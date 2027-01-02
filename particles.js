// Nền dải sóng dày: lớp sóng mềm (mờ) + lớp hạt, hạt dạt ra khi rê chuột.
// Dùng: initParticles(canvas, {still:false})
function initParticles(cv, opt) {
  opt = opt || {};
  const ctx = cv.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const reduce = opt.still || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const soft = document.createElement('canvas'), sctx = soft.getContext('2d'), SS = 0.25;
  let W, H, P = [], mouse = { x: -9999, y: -9999 };
  // tím oải hương, đào, hồng phấn: theo ảnh sóng trừu tượng, đặt trên nền trắng ngà
  const RIB = [
    { y: .70, amp: .15, k: 1.25, sp: .00016, th: .17, col: [150, 108, 228], n: 2600, ph: .6 },
    { y: .63, amp: .17, k: 1.7, sp: .00021, th: .15, col: [236, 146, 98], n: 2300, ph: 2.6 },
    { y: .93, amp: .06, k: 1.0, sp: .00012, th: .15, col: [224, 138, 190], n: 1900, ph: 4.2 }
  ];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function build() {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    soft.width = Math.ceil(W * SS); soft.height = Math.ceil(H * SS);
    P = []; seed = 7;
    const scale = Math.min(1.3, Math.max(.4, W / 1440));
    RIB.forEach((r, ri) => {
      for (let i = 0; i < r.n * scale; i++) {
        const v = (rnd() + rnd() + rnd() + rnd()) / 2 - 1;
        P.push({ r: ri, u: rnd() * 1.1 - .05, v, s: .5 + rnd() * rnd() * 2.4, a: .22 + rnd() * .5, dx: 0, dy: 0, j: rnd() * 6.28 });
      }
    });
  }
  function curve(r, u, time) {
    const ph = r.ph + time * r.sp;
    const w = Math.sin(u * Math.PI * r.k + ph) * r.amp + Math.sin(u * Math.PI * r.k * 2.3 + ph * 1.7) * r.amp * .3;
    const thick = r.th * (.6 + .4 * Math.sin(u * Math.PI * 1.3 + ph * .8));
    return [(r.y + w) * H, thick * H];
  }
  function drawSoft(time) {
    const s = SS; sctx.clearRect(0, 0, soft.width, soft.height); sctx.filter = 'blur(10px)';
    RIB.forEach(r => {
      const top = [], bot = [];
      for (let i = 0; i <= 60; i++) { const u = i / 60 * 1.1 - .05; const [c, t] = curve(r, u, time); top.push([u * W * s, (c - t * 1.05) * s]); bot.push([u * W * s, (c + t * 1.05) * s]); }
      const g = sctx.createLinearGradient(0, 0, 0, soft.height);
      g.addColorStop(0, `rgba(${r.col},0)`); g.addColorStop(.45, `rgba(${r.col},.55)`); g.addColorStop(1, `rgba(${r.col},.35)`);
      sctx.fillStyle = g; sctx.beginPath(); sctx.moveTo(...top[0]); top.forEach(p => sctx.lineTo(...p));
      bot.reverse().forEach(p => sctx.lineTo(...p)); sctx.closePath(); sctx.fill();
    });
    sctx.filter = 'none';
  }
  let t = 0, fc = 0; const base = opt.time || 9000;
  function frame(now) {
    t = (now || 0) + base;
    ctx.clearRect(0, 0, W, H);
    if (!(fc++ % 2)) drawSoft(t);
    ctx.globalAlpha = .75; ctx.drawImage(soft, 0, 0, W, H); ctx.globalAlpha = 1;
    for (const p of P) {
      const r = RIB[p.r], [c, th] = curve(r, p.u, t);
      let x = p.u * W + Math.sin(p.j + t * .0004) * 3, y = c + p.v * th;
      if (!reduce) {
        const ddx = x + p.dx - mouse.x, ddy = y + p.dy - mouse.y, d2 = ddx * ddx + ddy * ddy, R = 150;
        if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 5; p.dx += ddx / d * f; p.dy += ddy / d * f; }
        p.dx *= .93; p.dy *= .93;
      }
      x += p.dx; y += p.dy;
      ctx.fillStyle = `rgba(${r.col[0]},${r.col[1]},${r.col[2]},${p.a})`;
      if (p.s < 1.2) ctx.fillRect(x, y, p.s * 1.3, p.s * 1.3);
      else { ctx.beginPath(); ctx.arc(x, y, p.s, 0, 6.283); ctx.fill(); }
    }
    if (!reduce && !document.hidden) requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduce) requestAnimationFrame(frame); });
  addEventListener('resize', () => { build(); if (reduce) frame(); });
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  build(); frame();
}
