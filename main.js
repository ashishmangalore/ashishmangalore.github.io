{
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

/* Portrait: a small event-camera simulator.
   Each pixel remembers the log brightness at its last event and fires
   (blue for darker, black for brighter) once the change passes a threshold. */
{
  const { gw: W, gh: H } = DATA, L = new Float32Array(W * H);
  bytes(DATA.portrait).forEach((v, i) => L[i] = Math.log(v + 14));
  const fig = document.getElementById('portrait'), img = fig.querySelector('img');
  const cv = fig.querySelector('canvas'), btn = document.getElementById('see');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), out = g.createImageData(W, H), px = new Uint32Array(out.data.buffer);
  const mem = L.slice(), heat = new Float32Array(W * H);
  const TH = .16;
  let x = 0, y = 0, tx = 0, ty = 0, show = 0, until = 0, raf = 0, last = null;

  const frame = now => {
    const auto = now < until;
    if (auto) { const s = now / 1000; tx = Math.sin(s * 5.1) * 2.6; ty = Math.sin(s * 3.7) * 1.7; }
    else { tx *= .9; ty *= .9; }
    const ox = x, oy = y;
    x += (tx - x) * .3; y += (ty - y) * .3;
    const speed = Math.hypot(x - ox, y - oy), on = auto || speed > .05;
    show += ((on ? 1 : 0) - show) * (on ? .14 : .05);
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    for (let r = 0, i = 0; r < H; r++) {
      const r0 = Math.min(H - 1, Math.max(0, r + iy)) * W, r1 = Math.min(H - 1, Math.max(0, r + iy + 1)) * W;
      for (let c = 0; c < W; c++, i++) {
        const c0 = Math.min(W - 1, Math.max(0, c + ix)), c1 = Math.min(W - 1, Math.max(0, c + ix + 1));
        const v = (L[r0 + c0] * (1 - fx) + L[r0 + c1] * fx) * (1 - fy) + (L[r1 + c0] * (1 - fx) + L[r1 + c1] * fx) * fy;
        const d = v - mem[i];
        if (d > TH) { heat[i] = 1; mem[i] = v; } else if (d < -TH) { heat[i] = -1; mem[i] = v; } else heat[i] *= .86;
        const h = heat[i], a = Math.min(255, Math.abs(h) * 300) | 0;
        px[i] = a < 12 ? 0 : (a << 24) | (h > 0 ? 0x141213 : 0xe02b1a);
      }
    }
    g.putImageData(out, 0, 0);
    img.style.opacity = 1 - show; cv.style.opacity = Math.min(1, show * 1.6);
    if (on || show > .01) raf = requestAnimationFrame(frame);
    else { raf = 0; img.style.opacity = 1; cv.style.opacity = 0; }
    btn.setAttribute('aria-pressed', auto);
  };
  const wake = () => raf ||= requestAnimationFrame(frame);
  btn.setAttribute('aria-pressed', false);
  btn.onclick = () => { until = until > performance.now() ? 0 : performance.now() + 6000; wake(); };
  fig.addEventListener('pointermove', e => {
    if (calm.matches) return;
    if (last) {
      const lim = v => Math.max(-6, Math.min(6, v));
      tx = lim(tx + (e.clientX - last[0]) * .12); ty = lim(ty + (e.clientY - last[1]) * .12); wake();
    }
    last = [e.clientX, e.clientY];
  });
  fig.addEventListener('pointerleave', () => last = null);
}

const say = T;   // for the hand below, where T holds times
/* Hand: real events. Depth is the deviation of each timestamp from the steady sweep of the light. */
{
  const n = DATA.n, b = bytes(DATA.hand), raw = new Uint16Array(b.buffer);
  const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n), T = new Float32Array(n);
  let my = 0, mt = 0, syy = 0, syt = 0;
  for (let i = 0; i < n; i++) { X[i] = raw[i * 3]; Y[i] = raw[i * 3 + 1]; T[i] = raw[i * 3 + 2] / 1e4; my += Y[i] / n; mt += T[i] / n; }
  for (let i = 0; i < n; i++) { syy += (Y[i] - my) ** 2; syt += (Y[i] - my) * (T[i] - mt); }
  for (let i = 0; i < n; i++) { Z[i] = (T[i] - mt - syt / syy * (Y[i] - my)) * 150; X[i] -= 178; Y[i] -= 150; }
  const end = T[n - 1];
  const cv = document.getElementById('cloud'), g = cv.getContext('2d');
  let w = 0, h = 0, out, px, yaw = -.42, clock = end, drag = null, seen = false, raf = 0, prev = 0, idle = 0, loop = 0;

  /* the light passes again and again: time of the sweep, or null while it rests */
  const REST = 2.2, FLY = .75;
  const sweep = () => clock < end ? clock : calm.matches ? end * .5 : loop < end + FLY ? loop : null;
  const scale = () => Math.min(w / 360, h / 262);
  const place = i => {
    const s = scale(), c = Math.cos(yaw), q = Math.sin(yaw), u = X[i] * c + Z[i] * q, z = Z[i] * c - X[i] * q, k = 700 / (700 + z);
    return [w / 2 + u * k * s, h * .57 + (Y[i] * Math.cos(.16) + z * Math.sin(.16)) * k * s];
  };
  const after = t => { let a = 0, b = n; while (a < b) { const m = a + b >> 1; T[m] < t ? a = m + 1 : b = m; } return a; };
  /* the projector and the event camera, drawn in; what passes between them follows the recording */
  const setup = t => {
    const s = scale(), r = cv.width / cv.clientWidth, p = Math.max(1.6 * r, s * 1.05), D = 1.35, lens = [w - 66 * s, 54 * s], lamp = [60 * s, 46 * s];
    const dot = (x, y, a = p) => g.fillRect(x - a / 2, y - a / 2, a, a);
    const line = (x0, y0, x1, y1) => { const m = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / (3.1 * s))); for (let i = 0; i <= m; i++) dot(x0 + (x1 - x0) * i / m, y0 + (y1 - y0) * i / m); };
    /* a housing whose lens sits at a point and looks along an angle */
    const device = ([x, y], angle, inside) => {
      const at = (a, b) => [x + (a * Math.cos(angle) - b * Math.sin(angle)) * s * D, y + (a * Math.sin(angle) + b * Math.cos(angle)) * s * D];
      const path = (...q) => q.slice(1).forEach((e, i) => line(...at(...q[i]), ...at(...e)));
      path([-10, -12], [-40, -12], [-40, 12], [-10, 12], [-10, -12]); path([-10, -7], [0, -9], [0, 9], [-10, 7]); inside(at);
    };
    if (t !== null && t <= end) {
      const i0 = after(t - .035), i1 = after(t); let A = null, B = null;
      for (let i = i0; i < i1; i += 2) { const q = place(i); if (!A || q[0] < A[0]) A = q; if (!B || q[0] > B[0]) B = q; }
      if (A && B) {
        const y = (A[1] + B[1]) / 2, f = g.createLinearGradient(lamp[0], lamp[1], (A[0] + B[0]) / 2, y); f.addColorStop(0, 'rgba(255,157,46,.34)'); f.addColorStop(1, 'rgba(255,157,46,.07)');
        g.fillStyle = f; g.beginPath(); g.moveTo(...lamp); g.lineTo(...A); g.lineTo(...B); g.fill();
      }
      g.fillStyle = '#ff9d2e'; for (let i = i0; i < i1; i++) dot(...place(i), p * 1.25);
    }
    if (t !== null) {   // each event leaves the skin when the light touches it, and flies to the camera
      const from = after(t - FLY), to = after(Math.min(t, end));
      for (let i = from + (90 - from % 90) % 90; i < to; i += 90) { const f = ((t - T[i]) / FLY) ** 1.6, q = place(i); g.globalAlpha = .35 + .65 * f; g.fillStyle = '#fff'; dot(q[0] + (lens[0] - q[0]) * f, q[1] + (lens[1] - q[1]) * f, p * 1.3); }
      g.globalAlpha = 1;
    }
    g.fillStyle = '#a9a5a3'; const on = t !== null && t <= end;
    device(lamp, .62, at => { g.fillStyle = on ? '#ff9d2e' : '#5b585a'; for (let a = -34; a <= -16; a += 6) dot(...at(a, 0), p * 1.5); });
    g.fillStyle = '#e9e6e3';
    device(lens, Math.PI - .55, at => {   // its sensor: the row of pixels that sees the light speaks, the others stay silent
      const row = t === null ? -1 : Math.round((t - FLY * .8) / end * 4);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const live = j === row; g.fillStyle = live ? '#fff' : '#5468ff'; g.globalAlpha = live ? 1 : .55; dot(...at(-35 + i * 4, 8 - j * 4), live ? p * 1.7 : p * 1.2); }
      g.globalAlpha = 1;
    });
    g.font = `${13 * r}px "Host Grotesk",sans-serif`; g.fillStyle = '#a9a5a3'; const word = say('event camera');
    g.fillText(say('projector'), 74 * s, 16 * s); g.fillText(word, w - g.measureText(word).width - 76 * s, 16 * s);
  };

  const draw = () => {
    if (!w) return;
    px.fill(0);
    const s = scale(), c = Math.cos(yaw), q = Math.sin(yaw), ct = Math.cos(.16), st = Math.sin(.16);
    const dot = Math.max(1, Math.ceil(s * .62));
    for (let i = 0; i < n && T[i] <= clock; i++) {
      const u = X[i] * c + Z[i] * q, z = Z[i] * c - X[i] * q, v = Y[i] * ct + z * st;
      const k = 700 / (700 + z), sx = (w / 2 + u * k * s) | 0, sy = (h * .57 + v * k * s) | 0;
      if (sx < 0 || sy < 0 || sx > w - dot || sy > h - dot) continue;
      const f = clock < end ? Math.max(0, 1 - (clock - T[i]) * 5) : 0, m = Math.max(0, Math.min(1, .5 - Z[i] / 75));
      const R = 70 + 150 * m + (255 - 70 - 150 * m) * f, G = 84 + 144 * m + (255 - 84 - 144 * m) * f;
      const col = 0xff000000 | 255 << 16 | G << 8 | R;
      for (let a = 0; a < dot; a++) for (let e = 0; e < dot; e++) px[(sy + a) * w + sx + e] = col;
    }
    g.putImageData(out, 0, 0); setup(sweep());
  };
  const tick = now => {
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    if (clock < end) { clock = Math.min(end, clock + dt); loop = clock; } else loop = (loop + dt) % (end + FLY + REST);
    const sway = !calm.matches && !drag && now > idle;
    if (sway) yaw += (-.1 + .5 * Math.sin(now / 3400) - yaw) * Math.min(1, dt * .8);
    draw();
    raf = seen && (sway || clock < end || (!calm.matches && !drag)) ? requestAnimationFrame(tick) : 0;
  };
  const run = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
  const turn = d => { yaw = Math.max(-1.35, Math.min(1.35, yaw + d)); idle = performance.now() + 2500; draw(); };
  new ResizeObserver(() => {
    const r = Math.min(2, devicePixelRatio || 1);
    w = cv.width = Math.round(cv.clientWidth * r); h = cv.height = Math.round(cv.clientHeight * r);
    if (w) { out = g.createImageData(w, h); px = new Uint32Array(out.data.buffer); draw(); }
  }).observe(cv);
  /* several changes can arrive at once after a quick scroll: only the last one is true now */
  new IntersectionObserver(all => { const e = all.at(-1); seen = e.isIntersecting; if (seen) run(); }).observe(cv);
  cv.addEventListener('pointerdown', e => { drag = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (drag !== null) { turn((e.clientX - drag) * .008); drag = e.clientX; } });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { drag = null; run(); });
  cv.addEventListener('keydown', e => { const d = { ArrowLeft: -.12, ArrowRight: .12 }[e.key]; if (d) { e.preventDefault(); turn(d); } });
  document.addEventListener('language', draw);
  document.getElementById('replay').onclick = () => { clock = 0; run(); };
}
}

/* a link to the planes also opens them */
for (const a of document.querySelectorAll('a[href="#vyoma"],a[href="#mind"]')) a.addEventListener('click', () => { document.getElementById(a.hash.slice(1)).open = true; });

/* the plane crosses a field of pixels; each one fires only when the plane reaches it, then fades */
{
  const cv = document.getElementById('flight'), g = cv.getContext('2d'), box = document.getElementById('vyoma'), im = new Image();
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), GAP = 6, FADE = 2600, TILT = .3;
  let w, h, cols, rows, lit, pts = [], x = null, last = 0, raf = 0, seen = false, size, ready = false;
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; if (!w) return;
    cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    cols = Math.ceil(w / GAP); rows = Math.ceil(h / GAP); lit = new Float64Array(cols * rows).fill(-1e9); size = Math.min(h * 1.45, w * .6);
  };
  const paint = now => {
    const y = h * .5 + Math.sin(now / 1700) * h * .05, a = TILT + Math.sin(now / 2300) * .05, c = Math.cos(a), s = Math.sin(a);
    for (const [u, v] of pts) {
      const i = Math.floor((x + (u * c - v * s) * size) / GAP), j = Math.floor((y + (u * s + v * c) * size) / GAP);
      if (i >= 0 && i < cols && j >= 0 && j < rows) lit[j * cols + i] = now;
    }
    const lap = w + size * 1.1, dx = calm.matches ? x - size * .98 : (x + size * .55 + lap / 2) % lap - size * .55, dy = h * .42 + Math.sin(now / 900) * h * .09, rx = size * .2, ry = size * .09;
    for (let j = Math.max(0, Math.floor((dy - ry) / GAP)); j < Math.min(rows, (dy + ry) / GAP); j++) for (let i = Math.max(0, Math.floor((dx - rx) / GAP)); i < Math.min(cols, (dx + rx) / GAP); i++) if (((i * GAP - dx) / rx) ** 2 + ((j * GAP - dy) / ry) ** 2 < 1) lit[j * cols + i] = now;
    g.clearRect(0, 0, w, h);
    for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
      const e = Math.max(0, 1 - (now - lit[k]) / FADE);
      g.globalAlpha = e ? .22 + e * e * .6 : 1; g.fillStyle = e ? '#5468ff' : '#262329'; g.fillRect(i * GAP + 2, j * GAP + 2, 2, 2);
    }
    /* the drone flies half a lap behind the plane, so one of them is always in view */
    if (window.robotsReady) { const d = cv.width / w; g.globalAlpha = 1; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); robots.draw(g, cv.width, cv.height, d, 'quadrotor', { t: now / 1000, x: dx * d, y: dy * d, m: size * 2.9 * d, age: 1 }); g.restore(); }
    g.globalAlpha = 1; g.save(); g.translate(x, y); g.rotate(a); g.scale(-1, 1);
    g.drawImage(im, -size / 2, -size * im.height / im.width / 2, size, size * im.height / im.width); g.restore();
  };
  const still = () => { x = w / 2; const now = performance.now(); lit.fill(-1e9); paint(now); };
  const fly = now => {
    x += Math.min(now - last, 50) * .075; last = now; if (x > w + size * .55) x -= w + size * 1.1;
    paint(now); raf = seen && !box.open && !calm.matches ? requestAnimationFrame(fly) : 0;
  };
  const go = () => { if (!ready || !w) return; if (calm.matches) return still(); if (x === null) { x = w * .5; paint(performance.now()); } if (!raf && seen && !box.open) { last = performance.now(); raf = requestAnimationFrame(fly); } };
  im.onload = () => {
    const W = 180, H = Math.round(W * im.height / im.width), t = Object.assign(document.createElement('canvas'), { width: W, height: H }), q = t.getContext('2d');
    q.drawImage(im, 0, 0, W, H); const p = q.getImageData(0, 0, W, H).data;
    for (let j = 0; j < H; j += 3) for (let i = 0; i < W; i += 3) if (p[(j * W + i) * 4 + 3] > 60) pts.push([.5 - i / W, (j - H / 2) / W]);
    ready = true; go();
  };
  new ResizeObserver(() => { fit(); if (ready && w) { if (calm.matches) still(); else if (!raf && x !== null) paint(performance.now()); } }).observe(cv);
  new IntersectionObserver(all => { const e = all.at(-1); seen = e.isIntersecting; if (seen) { if (!im.src) im.src = 'assets/plane-points.webp'; go(); } }, { rootMargin: '100px' }).observe(cv);
  box.addEventListener('toggle', go); calm.addEventListener('change', go);
}

/* ---------- a head seen from above, in points of light, nose up. now: what each electrode sees ---------- */
const SITES = [[0, -.42, 1], [-.46, -.2, .4], [0, 0, .9], [.46, -.2, .4], [-.36, .42, .2], [.36, .42, .2]];   /* place, and how strongly each sees a mistake: strongest along the middle */
const drawHead = (g, cx, cy, r, now, gap, cool, warm) => {
  for (let y = cy - r; y <= cy + r; y += gap) for (let x = cx - r; x <= cx + r; x += gap) {
    const a = (x - cx) / r, b = (y - cy) / r; if (a * a + b * b > .9) continue;
    let v = 0; SITES.forEach(([p, q], k) => { v += now[k] * Math.exp(-((a - p) ** 2 + (b - q) ** 2) / .09); });
    const e = Math.min(1, Math.abs(v)); g.globalAlpha = .28 + .72 * e; g.fillStyle = v > .45 ? warm : cool; const s = 2 + e * 2.4; g.fillRect(x - s / 2, y - s / 2, s, s);
  }
  g.globalAlpha = .9; g.fillStyle = '#e9e6e3';
  const dot = (x, y, s) => g.fillRect(x - s / 2, y - s / 2, s, s);
  for (let i = 0, n = Math.round(r * 1.25); i < n; i++) { const a = i / n * 2 * Math.PI; dot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.8); }
  for (let i = -4; i <= 4; i++) dot(cx + i * r * .036, cy - r * (1.17 - Math.abs(i) * .042), 1.8);                          /* nose */
  for (const s of [-1, 1]) for (let i = -4; i <= 4; i++) dot(cx + s * r * (1.1 - i * i * .005), cy + i * r * .045, 1.8);     /* ears */
  for (const [p, q] of SITES) dot(cx + p * r, cy + q * r, r > 40 ? 4 : 3);
};

/* ---------- brain waves: a head from above, its electrodes, and the swing that follows a machine's mistake ---------- */
{
  const cv = document.getElementById('waves'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const GAP = 6, SPEED = 62, EVERY = 5.2;   /* pixels a second; seconds between mistakes */
  const ROWS = [1, 0, 2, 3, 4];
  let w, h, raf = 0, seen = false;
  const bell = (t, m, s) => Math.exp(-(((t - m) / s) ** 2));
  const reaction = t => { const u = ((t % EVERY) + EVERY) % EVERY; return -.75 * bell(u, .45, .13) + 1.25 * bell(u, .82, .19) - .35 * bell(u, 1.3, .22); };
  const wave = (k, t) => .2 * Math.sin(t * 9.1 + k * 2.1) * (.6 + .4 * Math.sin(t * .9 + k)) + .13 * Math.sin(t * 15.7 + k * 4.4) + .12 * Math.sin(t * 4.3 + k * 1.3) + SITES[k][2] * reaction(t);
  /* the elbow exoskeleton of the study: told to go up or down, and sometimes it goes the other way */
  const arm = (x, y, reach, t) => {
    const beat = Math.floor(t / (EVERY / 2)), u = t - beat * EVERY / 2, wrong = beat % 2 === 0, told = Math.sin(beat * 2.7 + 1) > 0 ? -1 : 1;
    const lift = Math.sin(Math.PI * Math.min(1, u / 1.7)) ** 2, turn = (wrong ? -told : told) * lift * .72, c = Math.cos(turn), s = Math.sin(turn), off = wrong && u < 1.7;
    const dot = (a, b, z) => g.fillRect(a - z / 2, b - z / 2, z, z), at = (a, b, z) => dot(x + a * c - b * s, y + a * s + b * c, z);
    g.globalAlpha = .9; g.fillStyle = '#a9a5a3'; const up = reach * .82;
    for (let a = 9; a <= up; a += 4) { dot(x - 6, y - a, 1.9); dot(x + 6, y - a, 1.9); }
    for (let i = -4; i <= 4; i++) for (const k of [.5, .85]) dot(x + i * 2.9, y - up * k - (1 - (i / 4) ** 2) * 3, 1.9);
    g.fillStyle = off ? '#ff9d2e' : '#9aa7ff'; g.globalAlpha = 1;
    for (let a = 9; a <= reach; a += 4) { at(a, -5, 2); at(a, 5, 2); }
    for (const k of [.42, .8]) for (let i = -4; i <= 4; i++) at(reach * k + (1 - (i / 4) ** 2) * 3, i * 2.9, 2);
    for (let i = -2; i <= 2; i++) at(reach + 3, i * 2.6, 2.4);
    g.fillStyle = '#e9e6e3'; for (let i = 0; i < 16; i++) dot(x + Math.cos(i * .3927) * 8.5, y + Math.sin(i * .3927) * 8.5, 2); dot(x, y, 4);
    /* the command */
    g.globalAlpha = u < 1.7 ? .95 : .25; const ax = x + reach + 22, ay = y + told * 4;
    for (let i = 0; i <= 5; i++) dot(ax, ay - told * (10 - i * 4), 2); for (let i = 1; i <= 3; i++) for (const e of [-1, 1]) dot(ax + e * i * 2.8, ay + told * (10 - i * 2.8), 2);
    g.globalAlpha = 1;
  };
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const paint = t => {
    g.clearRect(0, 0, w, h);
    const reach = h * .47, side = reach + 44, r = h * .39, cx = w - side - r * 1.12 - 14, cy = h * .54, from = cx - r * 1.12 - 20;
    drawHead(g, cx, cy, r, SITES.map((_, k) => wave(k, t)), GAP, '#5468ff', '#9aa7ff');
    arm(w - side + 8, h * .56, reach, t);
    /* newest at the head, older to the left, so time reads from left to right */
    for (let m = Math.floor(t / EVERY); m >= 0; m--) { const x = from - (t - m * EVERY) * SPEED; if (x < 0) break; g.fillStyle = '#ff9d2e'; for (let y = 4; y < h - 2; y += GAP) { g.globalAlpha = .85; g.fillRect(x, y, 2, 2); } }
    const step = (h - 20) / ROWS.length;
    ROWS.forEach((k, i) => {
      const y = 10 + step * (i + .5);
      for (let x = from; x > 0; x -= 2.5) { const v = wave(k, t - (from - x) / SPEED), e = Math.min(1, Math.abs(v)); g.globalAlpha = .5 + .5 * e; g.fillStyle = e > .5 ? '#e9e6e3' : '#7d8cff'; g.fillRect(x, y - v * step * .8, 1.9, 1.9); }
    });
    g.globalAlpha = 1;
  };
  const START = 9.2, tick = now => { paint(START + now / 1000); raf = seen && !calm.matches ? requestAnimationFrame(tick) : 0; };
  const go = () => { if (!cv.clientWidth) return; if (calm.matches) paint(START + 7.1); else if (!raf && seen) raf = requestAnimationFrame(tick); };
  new ResizeObserver(() => { fit(); if (w) paint(calm.matches ? START + 7.1 : START + performance.now() / 1000); }).observe(cv);
  new IntersectionObserver(all => { const e = all.at(-1); seen = e.isIntersecting; go(); }, { rootMargin: '100px' }).observe(cv);
  calm.addEventListener('change', go);
}

/* ---------- a circuit that learns: a two-population stabilized supralinear network, with weak and with learned connections ---------- */
{
  const cv = document.getElementById('circuit'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const TRIALS = 7, STEP = 12, PACE = 180, PX = 2.4, CYCLE = 120, KEEP = 220, ON = 15, OFF = 2;   /* ms per sample, ms shown per second, pixels per sample, samples per on-off cycle */
  let w, h, raf = 0, seen = false, last = 0, rest = 0, n = 0, spare = null;
  const gauss = () => { if (spare !== null) { const s = spare; spare = null; return s; } const r = Math.sqrt(-2 * Math.log(1 - Math.random())), a = 2 * Math.PI * Math.random(); spare = r * Math.sin(a); return r * Math.cos(a); };
  /* s: strength of the connections. from, to: mean response without and with the signal. sd: size of the noise without it. */
  const nets = [{ s: .05, from: 2, to: 17.5, sd: .192, name: 'before learning' }, { s: 1, from: 3.18, to: 6.07, sd: .745, name: 'after learning' }]
    .map(o => ({ ...o, cells: Array.from({ length: TRIALS + 1 }, () => [o.from, o.from, 0, 0]), past: [] }));
  const on = k => ((k % CYCLE) + CYCLE) % CYCLE >= CYCLE / 2;
  const advance = () => {
    const input = on(n) ? ON : OFF, K = Math.sqrt(2 / 50);
    for (const o of nets) {
      o.cells.forEach((c, i) => {   /* the last one runs without noise and gives the mean */
        for (let q = 0; q < STEP; q++) {
          if (i < TRIALS) { c[2] += -c[2] / 50 + K * .2 * gauss(); c[3] += -c[3] / 50 + K * .1 * gauss(); }
          const e = .3 * Math.max(0, c[0]) ** 2, b = .3 * Math.max(0, c[1]) ** 2;
          c[0] += (-c[0] + input + c[2] + o.s * (1.25 * e - .65 * b)) / 20; c[1] += (-c[1] + input + c[3] + o.s * (1.2 * e - .5 * b)) / 10;
        }
      });
      o.past.push(o.cells.map(c => c[0])); if (o.past.length > KEEP) o.past.shift();
    }
    n++;
  };
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return x - Math.floor(x); };
  const curve = (p, size, alpha, tone, beat) => {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = p;
    for (let i = 0; i <= 14; i++) {
      const t = i / 14, u = 1 - t, x = u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, y = u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3;
      const glow = beat === null ? 0 : Math.max(0, 1 - Math.abs(t - beat) * 5), s = size + glow * 2; g.globalAlpha = Math.min(1, alpha + glow * .5); g.fillStyle = tone; g.fillRect(x - s / 2, y - s / 2, s, s);
    }
  };
  const panel = (o, X, Y, W, H, k) => {
    const now = n + rest / STEP, sec = now * STEP / PACE, live = on(n), learned = o.s === 1, E = [X + 42, Y + H * .56], I = [X + 112, Y + H * .56], left = X + 158, right = X + W - 4;
    g.font = '14px "Host Grotesk",sans-serif'; g.globalAlpha = 1; g.fillStyle = '#e9e6e3'; g.fillText(T(o.name), X, Y + 14);
    /* connections */
    const size = learned ? 2.6 : 1.3, alpha = learned ? .75 : .4, beat = learned ? sec * (live ? 1.1 : .5) % 1 : null, late = learned ? (sec * (live ? 1.1 : .5) + .5) % 1 : null;
    curve([E[0] + 16, E[1] - 17, E[0] + 30, E[1] - 36, I[0] - 24, I[1] - 34, I[0] - 7, I[1] - 14], size, alpha, '#7d8cff', beat);
    curve([I[0] - 7, I[1] + 14, I[0] - 24, I[1] + 34, E[0] + 30, E[1] + 36, E[0] + 16, E[1] + 17], size, alpha, '#e9e6e3', late);
    curve([E[0] - 14, E[1] - 19, E[0] - 34, E[1] - 52, E[0] + 24, E[1] - 56, E[0] + 6, E[1] - 23], size, alpha, '#7d8cff', beat);
    curve([I[0] + 9, I[1] + 12, I[0] + 30, I[1] + 38, I[0] - 14, I[1] + 44, I[0] + 1, I[1] + 15], size, alpha, '#e9e6e3', late);
    /* the two groups of cells */
    const cells = (c, count, r, tone, id) => { for (let i = 0; i < count; i++) { const a = i * 2.39996, d = r * Math.sqrt((i + .5) / count), lit = hash(i + id, Math.floor(sec * 4 + hash(i, id))) < (live ? .5 : .16), s = lit ? 4.4 : 2.6; g.globalAlpha = lit ? 1 : .5; g.fillStyle = tone; g.fillRect(c[0] + Math.cos(a) * d - s / 2, c[1] + Math.sin(a) * d - s / 2, s, s); } };
    cells(E, 30, 20, '#7d8cff', 7 + k * 50); cells(I, 10, 11, '#e9e6e3', 31 + k * 50);
    g.font = '12px "Host Grotesk",sans-serif'; g.globalAlpha = 1; g.textAlign = 'center'; g.fillStyle = '#a9a5a3'; g.fillText(T('excite'), E[0], Y + H - 6); g.fillText(T('inhibit'), I[0] + 2, Y + H - 6); g.textAlign = 'left';
    /* the trials, newest at the right */
    g.save(); g.beginPath(); g.rect(left, Y, right - left, H); g.clip();
    const gain = H * .085 / o.sd, slide = rest / STEP;
    for (let a = 0; a < o.past.length; a++) {
      const x = right - (a + slide) * PX; if (x < left) break; const row = o.past[o.past.length - 1 - a], m = row[TRIALS], idx = n - 1 - a, base = Y + H * .72 - (m - o.from) / (o.to - o.from) * H * .3, edge = Math.min(1, (x - left) / 40);
      g.fillStyle = '#ff9d2e';
      if (on(idx)) { g.globalAlpha = .75 * edge; g.fillRect(x, Y + H - 5, 1.6, 2); }
      if (on(idx) && !on(idx - 1)) { g.globalAlpha = .85 * edge; for (let y = Y + 22; y < Y + H - 4; y += 6) g.fillRect(x, y, 2, 2); g.font = '12px "Host Grotesk",sans-serif'; g.globalAlpha = edge * Math.max(0, Math.min(1, (right - x - 6 - g.measureText(T('signal')).width) / 20)); g.fillText(T('signal'), x + 6, Y + 14); }
      for (let i = 0; i < TRIALS; i++) { g.globalAlpha = (i ? .6 : 1) * edge; g.fillStyle = i ? '#7d8cff' : '#e9e6e3'; g.fillRect(x, base - (row[i] - m) * gain - .9, 1.8, 1.8); }
    }
    g.restore();
  };
  const paint = () => {
    g.clearRect(0, 0, w, h);
    if (w < 560) { const H = (h - 26) / 2; panel(nets[0], 0, 0, w, H, 0); panel(nets[1], 0, H + 26, w, H, 1); }
    else { const W = (w - 36) / 2; panel(nets[0], 0, 0, W, h, 0); panel(nets[1], W + 36, 0, W, h, 1); }
    g.globalAlpha = 1;
  };
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; if (!w) return; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); if (!n) while (n < CYCLE * 2 - 14) advance(); paint(); };
  const tick = now => {
    rest += Math.min(now - last, 50) * PACE / 1000; last = now; while (rest >= STEP) { rest -= STEP; advance(); }
    paint(); raf = seen && !calm.matches ? requestAnimationFrame(tick) : 0;
  };
  const go = () => { if (w && seen && !raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  new ResizeObserver(() => { fit(); go(); }).observe(cv);
  new IntersectionObserver(all => { const e = all.at(-1); seen = e.isIntersecting; go(); }, { rootMargin: '100px' }).observe(cv);
  calm.addEventListener('change', go); document.addEventListener('language', () => { if (w) paint(); });
}

/* ---------- the testbed: a small chip, drawn from its public core count and not from its real layout ---------- */
{
  const cv = document.getElementById('die'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const A = 16, B = 8, heat = new Float32Array(A * B);
  let w, h, raf = 0, seen = false, last = 0, wait = 0, spot = 60;
  const paint = t => {
    const yaw = -.62 + Math.sin(t / 3.1) * .16, c = Math.cos(yaw), s = Math.sin(yaw), z = Math.min(w / 2.75, h / 1.62);
    const dot = (x, y, up, size, tone, alpha) => { g.globalAlpha = alpha; g.fillStyle = tone; g.fillRect(w / 2 + (x * c - y * s) * z - size / 2, h * .53 + (x * s + y * c) * z * .56 - up * z - size / 2, size, size); };
    g.clearRect(0, 0, w, h);
    for (let i = 0; i <= 22; i++) { const p = -1 + i / 11; for (const e of [-.78, .78]) dot(p, e, 0, 1.6, '#a9a5a3', .75); }          /* the package */
    for (let i = 0; i <= 17; i++) { const p = -.78 + i / 17 * 1.56; for (const e of [-1, 1]) dot(e, p, 0, 1.6, '#a9a5a3', .75); }
    for (let i = 0; i <= 22; i++) dot(-1 + i / 11, .78, -.09, 1.4, '#a9a5a3', .35);
    for (let i = 0; i <= 17; i++) dot(yaw < 0 ? -1 : 1, -.78 + i / 17 * 1.56, -.09, 1.4, '#a9a5a3', .35);
    const k = z / 48;
    for (let b = 0; b < B; b++) for (let a = 0; a < A; a++) { const e = heat[b * A + a]; dot(-.7 + a / (A - 1) * 1.4, -.46 + b / (B - 1) * .8, .1, (2.3 + e * 1.7) * k, e > .6 ? '#e9e6e3' : '#5468ff', .55 + .45 * e); }
    for (let i = 0; i < 6; i++) dot(-.5 + i * .2, .54, .1, 3 * k, '#9aa7ff', .8);                                                        /* its six processors */
    g.globalAlpha = 1;
  };
  const beat = () => { const x = spot % A, y = spot / A | 0; heat[spot] = 1; const [p, q] = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.random() * 4 | 0]; spot = Math.random() < .12 ? Math.random() * A * B | 0 : Math.max(0, Math.min(B - 1, y + q)) * A + Math.max(0, Math.min(A - 1, x + p)); };
  const tick = now => {
    const d = Math.min(now - last, 50); last = now; for (let i = 0; i < heat.length; i++) heat[i] *= Math.exp(-d / 420);
    if ((wait -= d) < 0) { wait = 90; beat(); } paint(now / 1000); raf = seen && !calm.matches ? requestAnimationFrame(tick) : 0;
  };
  const go = () => { if (w && seen && !raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  for (let i = 0; i < 9; i++) { heat.forEach((e, k) => { heat[k] = e * .82; }); beat(); }
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; if (!w) return; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); paint(calm.matches ? 0 : performance.now() / 1000); go(); }).observe(cv);
  new IntersectionObserver(all => { const e = all.at(-1); seen = e.isIntersecting; go(); }, { rootMargin: '100px' }).observe(cv);
  calm.addEventListener('change', go);
}

/* "Build with me" leads to the form, with a first line to start from */
document.querySelector('.build').addEventListener('click', () => { const f = document.getElementById('f-text'); if (!f.value.trim()) f.value = T('Hi Ashish, I’d like to build with you. I’m curious about '); });

/* ---------- VibeLight: two friends, their brain waves, and the lamp that answers ---------- */
{
  const cv = document.getElementById('vibe'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const PHASE = 4.4, SPEED = 110, MOODS = [[0, 0], [1, 0], [1, 1], [0, 1]], LIGHT = [[41, 197, 255], [255, 238, 205], [196, 72, 255]];   /* 0 stressed, 1 relaxed */
  let w, h, raf = 0, seen = false;
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const mood = (who, t) => { const p = Math.floor(t / PHASE), a = MOODS[(p + 3) % 4][who], b = MOODS[p % 4][who]; return a + (b - a) * ease((t - p * PHASE) / .9); };
  /* stressed: quick and jagged. relaxed: slow and round. */
  const wave = (k, t, m) => (1 - m) * (.3 * Math.sin(t * 17 + k * 2) + .24 * Math.sin(t * 29 + k * 5) + .16 * Math.sin(t * 43 + k)) + m * .62 * Math.sin(t * 5.2 + k * .5);
  const paint = t => {
    g.clearRect(0, 0, w, h);
    const small = w < 500, r = small ? 27 : 46, cy = (h - 20) * .54, mid = w / 2, late = t - (w / 2 - r * 2.4 - 14 - (small ? 43 : 72)) / SPEED, glow = mood(0, late) + mood(1, late), i = glow < 1 ? 0 : 1, f = glow - i, tone = LIGHT[i].map((v, k) => Math.round(v + (LIGHT[i + 1][k] - v) * f)), light = `rgb(${tone})`;
    [0, 1].forEach(who => {
      const side = who ? 1 : -1, x = mid + side * (w / 2 - r * 1.2 - 4), m = mood(who, t), start = x - side * (r * 1.2 + 10), end = mid + side * (small ? (who ? 40 : 46) : 72);
      drawHead(g, x, cy, r, SITES.map((_, k) => wave(k, t, m) * .9), small ? 5 : 6, m > .5 ? '#a45cf0' : '#3d8dff', m > .5 ? '#d9a8ff' : '#8fd3ff');
      for (const k of [0, 1, 2]) for (let p = 0, n = Math.abs(end - start); p < n; p += 2.6) {
        const then = mood(who, t - p / SPEED), v = wave(k, t - p / SPEED, then), edge = Math.min(1, p / 14, (n - p) / (small ? 10 : 24)); g.fillStyle = then > .5 ? '#c98bff' : '#5cb8ff'; g.globalAlpha = .8 * edge; g.fillRect(start - side * p, cy + (k - 1) * (small ? 16 : 24) * (1 - .55 * p / n) - v * 9, 1.9, 1.9);
      }
      g.font = '13px "Host Grotesk",sans-serif'; g.textAlign = 'center'; g.globalAlpha = 1; g.fillStyle = '#a9a5a3'; g.fillText(T(m > .5 ? 'relaxed' : 'stressed'), x, h - 5); g.textAlign = 'left';
    });
    /* the lamp: base, two arms, shade, and its light */
    const z = small ? .74 : 1, px = (a, b, s) => g.fillRect(mid + a * z - s / 2, h - 24 - b * z - s / 2, s, s), line = (a, b, c, d) => { const n = Math.round(Math.hypot(c - a, d - b) / 4.5); for (let k = 0; k <= n; k++) px(a + (c - a) * k / n, b + (d - b) * k / n, 2); };
    g.fillStyle = light;
    for (let b = 0; b < 74; b += 6) { const half = 15 + (74 - b) * .42; for (let a = -half; a <= half; a += 6) { const e = (1 - Math.abs(a) / half * .75) * (.35 + .65 * b / 74), s = 1.6 + e * 2.6; g.globalAlpha = e * .95; px(a + 12, b, s); } }
    g.globalAlpha = .95; g.fillStyle = '#e9e6e3';
    line(-50, 0, -28, 0); line(-39, 0, -46, 58); line(-46, 58, 6, 112); line(6, 112, 12, 104); line(4, 100, 20, 100); line(4, 100, -6, 80); line(20, 100, 30, 80); line(-6, 80, 30, 80);
    g.globalAlpha = 1;
  };
  const tick = now => { paint(now / 1000 + 9); raf = seen && !calm.matches ? requestAnimationFrame(tick) : 0; };
  const still = () => paint(calm.matches ? PHASE * 3 - .4 : performance.now() / 1000 + 9);
  const go = () => { if (w && seen && !raf && !calm.matches) raf = requestAnimationFrame(tick); };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; if (!w) return; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); still(); go(); }).observe(cv);
  new IntersectionObserver(all => { const e = all.at(-1); seen = e.isIntersecting; go(); }, { rootMargin: '100px' }).observe(cv);
  calm.addEventListener('change', go); document.addEventListener('language', () => { if (w) still(); });
}
