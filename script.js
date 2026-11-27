// Hero: spiral DNA with base letters + faint falling code
(function () {
  const canvas = document.getElementById('helix');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glyphs = '01ATGC{}</>;=()'.split('');
  const pairs = [['A','T'],['T','A'],['G','C'],['C','G']];
  let w, h, t = 0, drops = [], boost = 0;
  window.addEventListener('pointermove', () => { boost = 0.035; });

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drops = Array.from({ length: Math.ceil(w / 26) }, () => Math.random() * h);
  }

  function rain() {
    ctx.font = '13px monospace';
    ctx.fillStyle = 'rgba(94,234,212,.13)';
    drops.forEach((y, i) => {
      ctx.fillText(glyphs[(i * 7 + (y / 18 | 0)) % glyphs.length], i * 26, y);
      drops[i] = y > h + 20 ? -20 : y + 1.2 + (i % 4) * .4;
    });
  }

  function dot(x, y, z, rgb) {
    ctx.fillStyle = 'rgba(' + rgb + ',' + (0.6 + z * 0.4) + ')';
    ctx.beginPath(); ctx.arc(x, y, 3.5 + z * 2, 0, 6.283); ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    rain();
    const narrow = w < 860;
    const cx = narrow ? w / 2 : w * 0.72;
    const amp = Math.min(narrow ? w * 0.42 : 250, 250);
    const step = 15;
    let prev1, prev2;
    ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
    for (let y = -20, n = 0; y < h + 20; y += step, n++) {
      const a = y * 0.022 + t, s = Math.sin(a), z1 = Math.cos(a);
      const x1 = cx + s * amp, x2 = cx - s * amp;
      // backbone ribbons
      ctx.lineWidth = 3;
      if (prev1) {
        ctx.strokeStyle = 'rgba(94,234,212,.55)'; ctx.beginPath(); ctx.moveTo(prev1[0], prev1[1]); ctx.lineTo(x1, y); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,122,107,.55)'; ctx.beginPath(); ctx.moveTo(prev2[0], prev2[1]); ctx.lineTo(x2, y); ctx.stroke();
      }
      prev1 = [x1, y]; prev2 = [x2, y];
      // base-pair rung with letters
      if (n % 2 === 0) {
        const g = ctx.createLinearGradient(x1, y, x2, y);
        g.addColorStop(0, 'rgba(94,234,212,.4)'); g.addColorStop(1, 'rgba(255,122,107,.4)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        const p = pairs[(n / 2) % 4];
        ctx.fillStyle = 'rgba(234,244,241,' + (0.5 + Math.abs(s) * 0.4) + ')';
        ctx.fillText(p[0], x1 + (x2 - x1) * 0.22, y + 4);
        ctx.fillText(p[1], x1 + (x2 - x1) * 0.78, y + 4);
      }
      dot(x1, y, z1, '94,234,212');
      dot(x2, y, -z1, '255,122,107');
    }
    if (!still) { t += 0.018 + boost; boost *= 0.95; requestAnimationFrame(draw); }
  }

  window.addEventListener('resize', () => { resize(); if (still) draw(); });
  resize(); draw();
})();

// Typing code card
(function () {
  const el = document.getElementById('typed');
  if (!el) return;
  const src = '# reverse complement\nseq = "ATGCGTAC"\ncomp = {"A":"T","T":"A","G":"C","C":"G"}\nrev = "".join(comp[b] for b in seq[::-1])\nprint(rev)  # GTACGCAT';
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const paint = s => esc(s).replace(/(#.*)|(&quot;|"[^"]*")|\b(for|in|print|join)\b/g,
    (m, c, str, k) => c ? '<span class="c">' + c + '</span>' : str ? '<span class="s">' + str + '</span>' : '<span class="k">' + k + '</span>');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.innerHTML = paint(src); return; }
  let i = 0;
  (function tick() {
    el.innerHTML = paint(src.slice(0, i));
    i = i > src.length + 40 ? 0 : i + 1;
    setTimeout(tick, i > src.length ? 60 : 55);
  })();
})();

// Photo follows the cursor with a soft 3D tilt
(function () {
  const img = document.querySelector('.photo img');
  const hero = document.getElementById('home');
  if (!img || !hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  hero.addEventListener('pointermove', e => {
    const r = img.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
    const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
    img.style.transform = 'rotateY(' + (x * 22).toFixed(2) + 'deg) rotateX(' + (-y * 16).toFixed(2) + 'deg) translate(' + (x * 14).toFixed(1) + 'px,' + (y * 10).toFixed(1) + 'px)';
  });
  hero.addEventListener('pointerleave', () => { img.style.transform = ''; });
})();