{
/* The research problems, each shown beside the same 16 x 10 grid of cores.
   A core lights up when it sends or receives a message, and stays dark otherwise. */
const COLS = 16, ROWS = 10, N = COLS * ROWS;
const SKY = '#9aa7ff', PALE = '#e9e6e3', DIM = '#4a474b', FAINT = '#2b292c', HOT = '#5468ff';
const rnd = Math.random, pick = n => Math.floor(rnd() * n), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const heat = new Float32Array(N), tint = new Array(N).fill(null), wall = new Uint8Array(N);
let msgs = [];
const emit = (a, b) => { heat[a] = 1; if (b !== undefined && b !== a) { heat[b] = Math.max(heat[b], .55); if (msgs.length < 260) msgs.push([a, b, 0]); } };

/* generic background activity, for work that is not published yet */
const murmur = () => { for (let q = 0; q < 2; q++) if (rnd() < .7) { const i = pick(N), c = i % COLS, r = Math.floor(i / COLS); emit(i, clamp(r + pick(5) - 2, 0, ROWS - 1) * COLS + clamp(c + pick(5) - 2, 0, COLS - 1)); } };

/* a jittered planar network */
const network = () => {
  const P = [], A = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) P.push([(i % COLS + .5 + (rnd() - .5) * .62) / COLS, (Math.floor(i / COLS) + .5 + (rnd() - .5) * .62) / ROWS]);
  const link = (a, b, p) => { if (rnd() < p) { const w = Math.hypot((P[a][0] - P[b][0]) * 1.6, P[a][1] - P[b][1]) * (.7 + rnd() * .9); A[a].push([b, w]); A[b].push([a, w]); } };
  for (let i = 0; i < N; i++) {
    const c = i % COLS, r = Math.floor(i / COLS);
    if (c < COLS - 1) link(i, i + 1, .8);
    if (r < ROWS - 1) link(i, i + COLS, .8);
    if (c < COLS - 1 && r < ROWS - 1) rnd() < .5 ? link(i, i + COLS + 1, .5) : link(i + 1, i + COLS, .5);
  }
  return { P, A };
};
const disc = (g, x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };

const SIMS = {
  graph() {
    /* a route through a network that changes. Illustration only: a textbook search, and the chip shows generic activity. */
    let net, src, dst, cut, path, old, k, breaks;
    const key = (a, b) => a < b ? a * N + b : b * N + a;
    const route = from => {
      const D = new Float32Array(N).fill(Infinity), back = new Int16Array(N).fill(-1), open = new Set([from]); D[from] = 0;
      while (open.size) {
        let u = -1; for (const v of open) if (u < 0 || D[v] < D[u]) u = v;
        open.delete(u); if (u === dst) break;
        for (const [v, w] of net.A[u]) if (!cut.has(key(u, v)) && D[u] + w < D[v]) { D[v] = D[u] + w; back[v] = u; open.add(v); }
      }
      if (D[dst] === Infinity) return null;
      const p = [dst]; while (p[0] !== from) p.unshift(back[p[0]]); return p;
    };
    const reset = () => { do { net = network(); cut = new Set(); src = pick(ROWS) * COLS; dst = pick(ROWS) * COLS + COLS - 1; path = route(src); } while (!path); old = null; k = 0; breaks = 0; };
    reset();
    const DRAWN = 70, HOLD = 100;
    return {
      step() {
        murmur();
        if (++k < DRAWN + HOLD) return;
        if (breaks++ === 3) return reset();
        const m = 1 + pick(path.length - 3), e = key(path[m], path[m + 1]); cut.add(e);
        const p = route(src); if (!p) return reset(); old = path; path = p; k = 0;
      },
      draw(g, w, h, s) {
        const X = i => net.P[i][0] * w, Y = i => net.P[i][1] * h, seg = (a, b) => { g.beginPath(); g.moveTo(X(a), Y(a)); g.lineTo(X(b), Y(b)); g.stroke(); };
        for (let a = 0; a < N; a++) for (const [b] of net.A[a]) if (a < b) {
          const gone = cut.has(key(a, b)); g.strokeStyle = gone ? '#ff9d2e' : '#37343a'; g.lineWidth = (gone ? 2 : 1.2) * s; g.setLineDash(gone ? [3 * s, 5 * s] : []); seg(a, b);
        }
        g.setLineDash([]); g.lineJoin = g.lineCap = 'round';
        const trace = (p, col, wd, f) => { const n = f * (p.length - 1); g.strokeStyle = col; g.lineWidth = wd * s; g.beginPath(); g.moveTo(X(p[0]), Y(p[0])); for (let i = 1; i <= Math.ceil(n); i++) { const t = Math.min(1, n - i + 1), a = p[i - 1], b = p[i]; g.lineTo(X(a) + (X(b) - X(a)) * t, Y(a) + (Y(b) - Y(a)) * t); } g.stroke(); };
        if (old && k < DRAWN) { g.globalAlpha = 1 - k / DRAWN; for (let i = 1; i < old.length; i++) if (!cut.has(key(old[i - 1], old[i]))) { g.strokeStyle = '#5468ff'; g.lineWidth = 3 * s; seg(old[i - 1], old[i]); } g.globalAlpha = 1; }
        const f = clamp(k / DRAWN, 0, 1); trace(path, PALE, 4, f * f * (3 - 2 * f));
        for (let a = 0; a < N; a++) disc(g, X(a), Y(a), 2.4 * s, '#5f5b66');
        for (const i of path.slice(0, Math.floor(f * f * (3 - 2 * f) * (path.length - 1)) + 1)) disc(g, X(i), Y(i), 4 * s, SKY);
        for (const i of [src, dst]) { disc(g, X(i), Y(i), 8 * s, PALE); disc(g, X(i), Y(i), 4 * s, HOT); }
      }
    };
  },

  motion() {
    /* AIMM at a workbench, side on. Illustration only: the arm replays stored paths, and the chip shows generic activity. Metres, from the foot of the arm. */
    const Z = .36, L1 = .42, L2 = .4, L3 = .27;
    const solid = [[-.95, .2, -.8, 0], [-.52, -.2, 0, .13], [-.88, -.76, 0, .78], [.42, 1.7, -.8, -.04], [.98, 1.7, .3, .35]];   // platform, tray, mast, bench, shelf: x0 x1 z0 z1
    const PATHS = [[[0.978,1.4,0.764],[0.97,1.321,0.762],[0.963,1.242,0.756],[0.955,1.162,0.746],[0.948,1.083,0.733],[0.942,1.004,0.716],[0.936,0.925,0.696],[0.93,0.846,0.673],[0.925,0.766,0.648],[0.92,0.687,0.619],[0.915,0.608,0.588],[0.911,0.528,0.555],[0.907,0.449,0.519],[0.902,0.37,0.481],[0.898,0.29,0.442],[0.892,0.211,0.4],[0.886,0.132,0.358],[0.879,0.053,0.313],[0.871,-0.026,0.268],[0.86,-0.105,0.222],[0.848,-0.184,0.174],[0.834,-0.262,0.127],[0.816,-0.339,0.078],[0.797,-0.416,0.029],[0.774,-0.492,-0.02],[0.749,-0.568,-0.068],[0.721,-0.642,-0.117],[0.69,-0.715,-0.166],[0.656,-0.787,-0.213],[0.621,-0.858,-0.261],[0.583,-0.928,-0.307],[0.543,-0.997,-0.352],[0.502,-1.065,-0.397],[0.459,-1.132,-0.439],[0.415,-1.198,-0.481],[0.37,-1.264,-0.52],[0.325,-1.329,-0.558],[0.278,-1.393,-0.594],[0.231,-1.457,-0.627],[0.184,-1.521,-0.658],[0.136,-1.585,-0.687],[0.088,-1.648,-0.712],[0.04,-1.711,-0.735],[-0.008,-1.774,-0.755],[-0.056,-1.838,-0.772],[-0.104,-1.901,-0.785],[-0.153,-1.964,-0.795],[-0.201,-2.027,-0.801],[-0.249,-2.09,-0.803]],[[-0.249,-2.09,-0.803],[-0.233,-2.028,-0.8],[-0.216,-1.966,-0.792],[-0.199,-1.904,-0.779],[-0.181,-1.842,-0.762],[-0.163,-1.78,-0.74],[-0.144,-1.719,-0.714],[-0.124,-1.657,-0.684],[-0.103,-1.597,-0.65],[-0.08,-1.536,-0.612],[-0.057,-1.476,-0.571],[-0.032,-1.417,-0.527],[-0.005,-1.358,-0.48],[0.022,-1.3,-0.43],[0.051,-1.243,-0.378],[0.082,-1.186,-0.324],[0.113,-1.13,-0.267],[0.146,-1.074,-0.209],[0.18,-1.019,-0.149],[0.214,-0.965,-0.088],[0.25,-0.912,-0.026],[0.287,-0.859,0.037],[0.325,-0.807,0.101],[0.363,-0.755,0.166],[0.402,-0.704,0.23],[0.442,-0.654,0.294],[0.482,-0.603,0.359],[0.523,-0.554,0.423],[0.564,-0.504,0.486],[0.606,-0.455,0.548],[0.648,-0.407,0.609],[0.691,-0.358,0.669],[0.733,-0.31,0.727],[0.776,-0.262,0.784],[0.82,-0.214,0.838],[0.863,-0.167,0.89],[0.907,-0.12,0.94],[0.951,-0.072,0.987],[0.995,-0.025,1.031],[1.039,0.021,1.072],[1.083,0.068,1.11],[1.127,0.115,1.144],[1.171,0.162,1.174],[1.216,0.208,1.2],[1.26,0.255,1.222],[1.305,0.302,1.239],[1.349,0.348,1.252],[1.394,0.395,1.26],[1.438,0.441,1.263]],[[1.438,0.441,1.263],[1.412,0.383,1.26],[1.386,0.325,1.252],[1.36,0.267,1.239],[1.333,0.209,1.222],[1.306,0.152,1.2],[1.279,0.094,1.174],[1.251,0.037,1.144],[1.223,-0.02,1.11],[1.194,-0.077,1.072],[1.165,-0.133,1.031],[1.135,-0.189,0.987],[1.104,-0.245,0.94],[1.072,-0.3,0.89],[1.04,-0.355,0.838],[1.007,-0.409,0.784],[0.973,-0.463,0.727],[0.939,-0.517,0.669],[0.904,-0.57,0.609],[0.868,-0.622,0.548],[0.832,-0.675,0.486],[0.795,-0.727,0.423],[0.758,-0.778,0.359],[0.72,-0.829,0.294],[0.682,-0.88,0.23],[0.643,-0.931,0.166],[0.604,-0.981,0.101],[0.565,-1.031,0.037],[0.526,-1.081,-0.026],[0.487,-1.131,-0.088],[0.447,-1.181,-0.149],[0.408,-1.231,-0.209],[0.368,-1.281,-0.267],[0.329,-1.331,-0.324],[0.289,-1.381,-0.378],[0.25,-1.431,-0.43],[0.211,-1.481,-0.48],[0.172,-1.531,-0.527],[0.133,-1.581,-0.571],[0.094,-1.632,-0.612],[0.055,-1.682,-0.65],[0.017,-1.733,-0.684],[-0.022,-1.784,-0.714],[-0.06,-1.835,-0.74],[-0.098,-1.886,-0.762],[-0.136,-1.937,-0.779],[-0.174,-1.988,-0.792],[-0.211,-2.039,-0.8],[-0.249,-2.09,-0.803]],[[-0.249,-2.09,-0.803],[-0.201,-2.027,-0.801],[-0.153,-1.964,-0.795],[-0.104,-1.901,-0.785],[-0.056,-1.838,-0.772],[-0.008,-1.774,-0.755],[0.04,-1.711,-0.735],[0.088,-1.648,-0.712],[0.136,-1.585,-0.687],[0.184,-1.521,-0.658],[0.231,-1.457,-0.627],[0.278,-1.393,-0.594],[0.325,-1.329,-0.558],[0.37,-1.264,-0.52],[0.415,-1.198,-0.481],[0.459,-1.132,-0.439],[0.502,-1.065,-0.397],[0.543,-0.997,-0.352],[0.583,-0.928,-0.307],[0.621,-0.858,-0.261],[0.656,-0.787,-0.213],[0.69,-0.715,-0.166],[0.721,-0.642,-0.117],[0.749,-0.568,-0.068],[0.774,-0.492,-0.02],[0.797,-0.416,0.029],[0.816,-0.339,0.078],[0.834,-0.262,0.127],[0.848,-0.184,0.174],[0.86,-0.105,0.222],[0.871,-0.026,0.268],[0.879,0.053,0.313],[0.886,0.132,0.358],[0.892,0.211,0.4],[0.898,0.29,0.442],[0.902,0.37,0.481],[0.907,0.449,0.519],[0.911,0.528,0.555],[0.915,0.608,0.588],[0.92,0.687,0.619],[0.925,0.766,0.648],[0.93,0.846,0.673],[0.936,0.925,0.696],[0.942,1.004,0.716],[0.948,1.083,0.733],[0.955,1.162,0.746],[0.963,1.242,0.756],[0.97,1.321,0.762],[0.978,1.4,0.764]]];   // joint angles: bench, tray, bench, tray
    const arm = (a, b, w) => { const c = a + b + w, P = [[0, Z], [Math.sin(a) * L1, Z + Math.cos(a) * L1]]; P.push([P[1][0] + Math.sin(a + b) * L2, P[1][1] + Math.cos(a + b) * L2]); P.push([P[2][0] + Math.sin(c) * L3, P[2][1] + Math.cos(c) * L3]); return P; };
    const REST = 45, MOVE = 170, scene = { points: robots.aimm(solid) };
    let leg = 0, k = 0;
    const along = f => { const R = PATHS[leg], t = clamp(f, 0, 1) * (R.length - 1), i = Math.min(R.length - 2, Math.floor(t)); return [0, 1, 2].map(j => R[i][j] + (R[i + 1][j] - R[i][j]) * (t - i)); };
    const ease = () => { const f = clamp((k - REST) / MOVE, 0, 1); return f * f * (3 - 2 * f); };
    return {
      step() {
        if (++k > REST * 2 + MOVE) { k = 0; leg = (leg + 1) % PATHS.length; }
        murmur();
      },
      draw(g, w, h, s) {
        const m = h * .43, O = [w * .43, h * .625], V = robots.VIEW, X = p => O[0] + p[0] * V[0][0] * m, Y = p => O[1] - (p[0] * V[1][0] + p[1] * V[1][2]) * m;
        const line = (P, col, wd, dash = []) => { g.strokeStyle = col; g.lineWidth = wd * s; g.setLineDash(dash.map(x => x * s)); g.lineCap = g.lineJoin = 'round'; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p))); g.stroke(); g.setLineDash([]); };
        const f = ease(), [a, b, bend] = along(f), A = arm(a, b, bend), holds = leg % 2 === 0 ? k > REST * .6 && k < REST * 1.5 + MOVE : false;
        robots.draw(g, w, h, s, 'arm', { x: O[0], y: O[1], m, scene, age: 1, joints: { joint2: a, joint4: -b, joint6: bend } });
        const done = [], todo = []; for (let i = 0; i <= 60; i++) { const q = i / 60; if (q <= f) done.push(arm(...along(q))[3]); else todo.push(arm(...along(q))[3]); } done.push(A[3]);
        if (done.length > 1) line(done, PALE, 2); if (todo.length > 1) { line(todo, HOT, 2.5); todo.forEach((q, i) => i % 4 ? 0 : disc(g, X(q), Y(q), 3 * s, SKY)); }
        const c = a + b + bend, e = [Math.sin(c), Math.cos(c)], n = [e[1], -e[0]], at = (d, q) => [A[2][0] + e[0] * d + n[0] * q, A[2][1] + e[1] * d + n[1] * q], grip = holds ? .03 : .05;
        line([at(.15, -grip), at(.15, grip)], PALE, 4); for (const q of [-grip, grip]) line([at(.15, q), at(.25, q)], PALE, 3);
        if (holds) { const p = at(.255, 0); g.fillStyle = '#ff9d2e'; g.fillRect(X(p) - 5 * s, Y(p) - 5 * s, 10 * s, 10 * s); }
      }
    };
  },

  control() {
    /* double integrator, horizon 16, limits on force and position, solved with ADMM, warm-started */
    const H = 16, dt = .12, R = .012, rho = .6, UM = 5.5, YM = .72;
    const S = Array.from({ length: H }, (_, i) => Array.from({ length: H }, (_, j) => j <= i ? dt * dt * (i - j + .5) : 0));
    const M = Array.from({ length: H }, (_, i) => Array.from({ length: H }, (_, j) => { let v = 0; for (let k = 0; k < H; k++) v += S[k][i] * S[k][j]; return v * (1 + rho * 6) + (i === j ? R + rho * .02 : 0); }));
    const I = M.map((r, i) => r.map((_, j) => +(i === j)));
    for (let i = 0; i < H; i++) { const p = M[i][i]; for (let j = 0; j < H; j++) { M[i][j] /= p; I[i][j] /= p; } for (let r = 0; r < H; r++) if (r !== i) { const f = M[r][i]; for (let j = 0; j < H; j++) { M[r][j] -= f * M[i][j]; I[r][j] -= f * I[i][j]; } } }
    const z = () => new Float64Array(H);
    const solver = (ref, row, t) => {   // one per robot, each on its own three rows of cores
      const u = z(), zu = z(), lu = z(), y = z(), zy = z(), ly = z(), last = [z(), z(), z()], o = { p: 0, v: 0, t, past: [], ref, zu, zy };
      o.iterate = () => {
        const b = z(), q = z(), w = z();
        for (let i = 0; i < H; i++) { b[i] = o.p + o.v * dt * (i + 1); w[i] = ref(o.t + dt * (i + 1)) - b[i] + rho * 6 * (zy[i] - ly[i] - b[i]); }
        for (let i = 0; i < H; i++) { q[i] = rho * .02 * (zu[i] - lu[i]); for (let k = 0; k < H; k++) q[i] += S[k][i] * w[k]; }
        for (let i = 0; i < H; i++) { u[i] = 0; for (let j = 0; j < H; j++) u[i] += I[i][j] * q[j]; }
        for (let i = 0; i < H; i++) { y[i] = b[i]; for (let j = 0; j <= i; j++) y[i] += S[i][j] * u[j]; zu[i] = clamp(u[i] + lu[i], -UM, UM); zy[i] = clamp(y[i] + ly[i], -YM, YM); lu[i] += u[i] - zu[i]; ly[i] += y[i] - zy[i]; }
        [u, y, ly].forEach((a, r) => { for (let i = 0; i < H; i++) if (Math.abs(a[i] - last[r][i]) > (r ? .022 : .16)) { last[r][i] = a[i]; const c = (row + r) * COLS + i; emit(c, r < 2 ? c + COLS : c - COLS); if (i) emit(c, c - 1); } });
      };
      o.advance = () => { const f = zu[0]; o.past.push([o.t, o.p]); if (o.past.length > 64) o.past.shift(); o.p += o.v * dt + f * dt * dt / 2; o.v += f * dt; o.t += dt; for (const a of [u, zu, lu, y, zy, ly]) a.copyWithin(0, 1); };
      return o;
    };
    const wave = (a, b, c, d, e) => t => a * Math.sin(t * b) + c * Math.sin(t * d + e);
    const dog = solver(wave(.6, .8, .34, 1.9, 2), 0, 0), man = solver(wave(.62, .95, .42, 2.1, 1), 3, 4), bee = solver(wave(.66, 1.05, .4, 2.3, .4), 6, 9);
    let n = 0;
    return {
      step() { for (const o of [dog, man, bee]) o.iterate(); if (++n % 7 === 0) for (const o of [dog, man, bee]) o.advance(); },
      draw(g, w, h, s) {
        const f = (n % 7) / 7 * dt, V = robots.VIEW, tall = h > w * .8, m = h * robots.ZOOM, gone = (dog.t + f) * robots.PACE;
        const G = (O, x, y) => [O[0] + (x * V[0][0] + y * V[0][1]) * m, O[1] - (x * V[1][0] + y * V[1][1]) * m];
        const track = (o, name, P, fly) => {
          const now = o.t + f, at = o.p + o.v * f + o.zu[0] * f * f / 2, side = o.v + o.zu[0] * f, R = [];
          for (let a = o.t - dt * 60; a < o.t + dt * 17; a += dt / 2) R.push([a, o.ref(a)]);
          const F = [[now, at], ...Array.from(o.zy, (q, i) => [o.t + dt * (i + 1), q])];
          const line = (Q, col, wd, dash = []) => { g.strokeStyle = col; g.lineWidth = wd * s; g.setLineDash(dash.map(x => x * s)); g.lineJoin = g.lineCap = 'round'; g.beginPath(); Q.forEach((q, i) => { const [x, y] = P(q[0] - now, q[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.setLineDash([]); };
          for (const q of [YM, -YM]) line([[now - 9, q], [now + 9, q]], '#4d4a4e', 1.2);
          line(R, '#77727a', 1.5, [2, 6]); line([...o.past, [o.t, o.p], [now, at]], PALE, 2.5); line(F, HOT, 2.5);
          for (const q of F.slice(1)) disc(g, ...P(q[0] - now, q[1]), 3.2 * s, SKY);
          const [x, y] = P(0, at); robots.draw(g, w, h, s, name, { t: now, x, y, side, age: 1, back: '#131214', m: fly && tall ? h * 1.75 : 0 });
          return { F, R, now };
        };
        g.fillStyle = '#343137';
        const q = .16, O = [w * .5, h * .78];
        for (let a = Math.floor((gone - 4) / q); a * q < gone + 4; a++) for (let b = -9; b <= 13; b++) { const [x, y] = G(O, a * q - gone, b * q); if (x > 0 && x < w && y > 0 && y < h) g.fillRect(x - s, y - s, 2 * s, 2 * s); }
        const lane = A => (a, q) => G(A, a * robots.PACE, q * .36);
        track(dog, 'quadruped', lane(tall ? [w * .66, h * .7] : [w * .2, h * .69]));
        track(man, 'humanoid', lane(tall ? [w * .17, h * .86] : [w * .57, h * .88]));
        const mid = h * (tall ? .165 : .17), P = (a, q) => [w * .36 + a / (dt * 34) * w, mid - q * h * (tall ? .1 : .125)], { F, R, now } = track(bee, 'quadrotor', P, true);
        g.font = `${13 * s}px "Host Grotesk",sans-serif`; g.fillStyle = '#a9a5a3';
        const end = R[R.length - 1], [x, y] = P(end[0] - now, end[1]), [a, b] = P(F[8][0] - now, F[8][1]);
        g.fillText(T('target'), x + 8 * s, y + 4 * s); g.fillText(T('plan'), a + 2 * s, b + (b > mid ? -12 : 22) * s); g.fillText(T('limit'), 2 * s, P(0, YM)[1] - 7 * s);
      }
    };
  },

  opt() {
    let net, E, x, k, trace, best; const LEN = 620;
    const energy = () => E.reduce((c, [a, b]) => c + (x[a] === x[b]), 0);
    const reset = () => { net = network(); E = []; net.A.forEach((l, a) => l.forEach(([b]) => a < b && E.push([a, b]))); x = Array.from({ length: N }, () => pick(2)); k = 0; trace = [energy()]; best = trace[0]; };
    reset();
    return {
      step() {
        if (k++ > LEN + 150) return reset(); if (k > LEN) return;
        const T = 1.6 * Math.pow(.09, k / LEN);
        for (let q = 0; q < 9; q++) { const i = pick(N); let same = 0; for (const [j] of net.A[i]) same += x[j] === x[i] ? 1 : -1; if (rnd() < 1 / (1 + Math.exp(-same / T))) { x[i] ^= 1; for (const [j] of net.A[i]) emit(i, j); } }
        trace.push(energy()); best = Math.min(best, trace[trace.length - 1]);
      },
      draw(g, w, h, s) {
        const hh = h * .78, X = i => net.P[i][0] * w, Y = i => net.P[i][1] * hh;
        for (const [a, b] of E) { const bad = x[a] === x[b]; g.strokeStyle = bad ? PALE : '#343a6b'; g.lineWidth = (bad ? 2.6 : 1) * s; g.beginPath(); g.moveTo(X(a), Y(a)); g.lineTo(X(b), Y(b)); g.stroke(); }
        for (let i = 0; i < N; i++) { disc(g, X(i), Y(i), 5.4 * s, SKY); if (x[i]) disc(g, X(i), Y(i), 3.4 * s, '#131214'); }
        const top = h * .84, H2 = h * .14, m = trace[0] * 1.05; g.strokeStyle = SKY; g.lineWidth = 2 * s; g.beginPath();
        trace.forEach((e, i) => { const a = i / LEN * w, b = top + H2 * (1 - e / m); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.stroke();
        g.font = `${13 * s}px "Host Grotesk",sans-serif`; g.fillStyle = '#a9a5a3'; const l = T('conflicts, falling'); g.fillText(l, w - g.measureText(l).width, top + 6 * s);
      }
    };
  },

  comp() {
    /* a transformer block: cut into tiles, placed by simulated annealing, then run */
    const OPS = [['Attention', 40, '#5468ff'], ['Add', 10, '#e9e6e3'], ['Feed-forward', 50, '#ff9d2e'], ['Add', 10, '#c4a2ff'], ['Output', 20, '#4fc3b0']];
    const TILES = OPS.reduce((n, o) => n + o[1], 0), op = [], first = [];
    OPS.forEach(([, n], o) => { first.push(op.length); for (let t = 0; t < n; t++) op.push(o); });
    const near = Array.from({ length: N }, () => []), next = Array.from({ length: N }, () => []);
    const tie = (a, b) => { near[a].push(b); near[b].push(a); };
    OPS.forEach(([, n], o) => {
      for (let t = 0; t < n; t++) { if (t % 5 < 4 && t + 1 < n) tie(first[o] + t, first[o] + t + 1); if (t + 5 < n) tie(first[o] + t, first[o] + t + 5); }
      if (!o) return; const p = OPS[o - 1][1], m = Math.max(n, p);
      for (let q = 0; q < m; q++) { const a = first[o - 1] + Math.floor(q * p / m), b = first[o] + Math.floor(q * n / m); tie(a, b); next[a].push(b); }
    });
    const CUT = 80, LAND = 170, PLACE = 300, RUN = 640, BEAT = 34, END = RUN + BEAT * OPS.length * 3;
    let pos, at, k, fall;
    const dist = (a, b) => Math.abs(a % COLS - b % COLS) + Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS));
    const cost = t => { let c = 0; for (const o of near[t]) c += dist(pos[t], pos[o]); return c; };
    const mix = a => { for (let q = a.length - 1; q > 0; q--) { const r = pick(q + 1);[a[q], a[r]] = [a[r], a[q]]; } return a; };
    const landed = t => k >= LAND + fall[t] * (PLACE - LAND - 25) / TILES;
    const live = () => k >= RUN ? Math.floor((k - RUN) / BEAT) % OPS.length : -1;
    const paint = () => { tint.fill(null); for (let t = 0; t < TILES; t++) if (landed(t)) tint[pos[t]] = OPS[op[t]][2]; };
    const reset = () => { pos = mix([...Array(N).keys()]); at = []; pos.forEach((c, t) => at[c] = t); fall = mix([...Array(TILES).keys()]); k = 0; paint(); };
    reset();
    return {
      step() {
        if (++k > END) return reset();
        if (k > PLACE && k < RUN - 30) {
          const T = 12 * Math.pow(.012, (k - PLACE) / (RUN - 30 - PLACE));
          for (let q = 0; q < 300; q++) {
            const a = pick(TILES), c = rnd() < .5 ? pick(N) : clamp(pos[a] + [1, -1, COLS, -COLS][pick(4)], 0, N - 1), b = at[c]; if (a === b) continue;
            const was = cost(a) + cost(b), pa = pos[a]; pos[a] = c; pos[b] = pa;
            const d = cost(a) + cost(b) - was;
            if (d > 0 && rnd() > Math.exp(-d / T)) { pos[a] = pa; pos[b] = c; } else { at[c] = a; at[pa] = b; }
          }
        }
        if (k < RUN) paint();
        else if ((k - RUN) % BEAT === 0) { const o = live(); for (let t = first[o]; t < first[o] + OPS[o][1]; t++) next[t].length ? next[t].forEach(q => emit(pos[t], pos[q])) : emit(pos[t]); }
      },
      over(g, X, Y, s) {   // who talks to whom: a tangle at first, short links in the end
        const a = clamp((k - PLACE + 40) / 40, 0, 1); if (!a) return;
        g.strokeStyle = PALE; g.lineWidth = 1.2 * s; g.globalAlpha = a * (k >= RUN ? .3 : .42); g.beginPath();
        for (let t = 0; t < TILES; t++) for (const q of next[t]) { g.moveTo(X(pos[t]), Y(pos[t])); g.lineTo(X(pos[q]), Y(pos[q])); }
        g.stroke(); g.globalAlpha = 1;
      },
      draw(g, w, h, s) {
        const z = w / 37, mid = h * .47, on = live(), gap = clamp((k - CUT) / 40, 0, 1) * .2, fs = Math.min(15 * s, z * 1.0);
        g.font = `${fs}px "Host Grotesk",sans-serif`; g.textAlign = 'center';
        const box = o => ({ x: o * 8 * z, rows: OPS[o][1] / 5 });
        OPS.forEach(([name, n, c], o) => {
          const { x, rows } = box(o), y = mid - rows * z / 2;
          if (o) { const a = x - 2.7 * z, b = x - .5 * z; g.strokeStyle = g.fillStyle = on === o ? PALE : '#77727a'; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(a, mid); g.lineTo(b - .5 * z, mid); g.stroke(); g.beginPath(); g.moveTo(b, mid); g.lineTo(b - .7 * z, mid - .45 * z); g.lineTo(b - .7 * z, mid + .45 * z); g.fill(); }
          for (let t = 0; t < n; t++) {
            const gone = landed(first[o] + t); g.globalAlpha = on >= 0 ? (on === o ? 1 : .28) : gone ? .28 : 1; g.fillStyle = c;
            g.fillRect(x + (t % 5) * z, y + Math.floor(t / 5) * z, z * (1 - gap) + (gap ? 0 : .6), z * (1 - gap) + (gap ? 0 : .6));
          }
          g.globalAlpha = 1; g.fillStyle = on === o ? PALE : '#a9a5a3'; g.fillText(name, x + 2.5 * z, mid + 5 * z + fs * 1.7);
        });
        g.textAlign = 'left';
      }
    };
  }
};

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const cp = document.getElementById('problem'), cc = document.getElementById('chip'), gp = cp.getContext('2d'), gc = cc.getContext('2d');
const pause = document.getElementById('pause');
let sim, name = 'control', seen = false, raf = 0, prev = 0, debt = 0, stopped = calm.matches;

const drawChip = () => {
  const w = cc.width, h = cc.height, s = cc.dpr, cw = w / COLS, ch = h / ROWS, X = i => (i % COLS + .5) * cw, Y = i => (Math.floor(i / COLS) + .5) * ch, z = Math.min(cw, ch) * .72;
  gc.clearRect(0, 0, w, h); gc.strokeStyle = FAINT; gc.lineWidth = s; gc.beginPath();
  for (let c = 0; c < COLS; c++) { gc.moveTo(X(c), ch / 2); gc.lineTo(X(c), h - ch / 2); }
  for (let r = 0; r < ROWS; r++) { gc.moveTo(cw / 2, Y(r * COLS)); gc.lineTo(w - cw / 2, Y(r * COLS)); }
  gc.stroke();
  for (let i = 0; i < N; i++) {
    const x = X(i) - z / 2, y = Y(i) - z / 2, a = heat[i];
    if (wall[i]) { gc.strokeStyle = FAINT; gc.strokeRect(x + z * .3, y + z * .3, z * .4, z * .4); continue; }
    gc.fillStyle = '#242226'; gc.fillRect(x, y, z, z);
    if (tint[i]) { gc.globalAlpha = .62; gc.fillStyle = tint[i]; gc.fillRect(x, y, z, z); gc.globalAlpha = 1; }
    if (a > .03) { gc.globalAlpha = Math.min(1, a); gc.fillStyle = tint[i] ? PALE : HOT; gc.fillRect(x, y, z, z); gc.globalAlpha = 1; }
    gc.fillStyle = a > .4 ? PALE : tint[i] ? 'rgba(19,18,20,.45)' : '#3d3a3f'; gc.fillRect(x + z * .14, y + z * .68, z * .72, z * .16);   // its memory
  }
  sim.over?.(gc, X, Y, s);
  gc.fillStyle = PALE;
  for (const [a, b, t] of msgs) {   // along the row first, then the column
    const dx = X(b) - X(a), dy = Y(b) - Y(a), L = Math.abs(dx) + Math.abs(dy), d = t * L, ax = Math.min(Math.abs(dx), d);
    gc.fillRect(X(a) + Math.sign(dx) * ax - 2 * s, Y(a) + Math.sign(dy) * (d - ax) - 2 * s, 4 * s, 4 * s);
  }
};
const draw = () => { if (!cp.width) return; gp.clearRect(0, 0, cp.width, cp.height); sim.draw(gp, cp.width, cp.height, cp.dpr); drawChip(); };
const advance = () => {
  sim.step();
  for (let i = 0; i < N; i++) heat[i] *= .88;
  msgs = msgs.filter(m => (m[2] += .11) < 1);
};
const loop = now => {
  debt = Math.min(4, debt + (now - prev) * .06); prev = now;
  while (debt >= 1) { advance(); debt--; }
  draw(); raf = seen && !stopped ? requestAnimationFrame(loop) : 0;
};
const run = () => { if (!raf && seen && !stopped) { prev = performance.now(); raf = requestAnimationFrame(loop); } };
const choose = k => { name = k; cp.classList.toggle('control', k === 'control'); tint.fill(null); wall.fill(0); heat.fill(0); msgs = []; sim = SIMS[k](); for (let i = 0; i < (stopped ? { comp: 700, graph: 120 }[k] || 200 : 40); i++) advance(); draw(); };
const label = () => { pause.textContent = T(stopped ? 'Play' : 'Pause'); };
document.addEventListener('language', () => { label(); draw(); });
pause.removeAttribute('aria-pressed'); label();
pause.onclick = () => { stopped = !stopped; label(); run(); };
choose(name);
const ro = new ResizeObserver(() => { const d = Math.min(2, devicePixelRatio || 1); for (const c of [cp, cc]) { c.dpr = d; c.width = Math.round(c.clientWidth * d); c.height = Math.round(c.clientHeight * d); } draw(); });
ro.observe(cp); ro.observe(cc);
const io = new IntersectionObserver(all => { seen = all.at(-1).isIntersecting; run(); }); io.observe(document.querySelector('.lab'));

/* tabs */
for (const list of document.querySelectorAll('[role=tablist]')) {
  const tabs = [...list.children];
  const open = (t, focus) => {
    for (const x of tabs) { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }
    if (focus) { t.focus(); } list.scrollTo({ left: t.offsetLeft - list.offsetLeft - 40 });
    if (list.id === 'problems') choose(t.id.slice(2));
  };
  tabs.forEach((t, i) => {
    t.onclick = () => open(t);
    t.onkeydown = e => { const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (j !== undefined) { e.preventDefault(); open(tabs[(j + tabs.length) % tabs.length], true); } };
  });
}
for (const a of document.querySelectorAll('[data-open]')) a.addEventListener('click', () => document.getElementById('r-' + a.dataset.open).click());

/* the milonga beat */
{
  const b = document.getElementById('beat'), dots = [...document.querySelectorAll('.pads button')], name = () => { b.classList.toggle('playing', !!timer); b.querySelector('span').textContent = T(timer ? 'Stop' : 'Play the milonga'); dots.forEach((d, j) => d.setAttribute('aria-label', `${T('Step')} ${j + 1}`)); label(); }; let ac, out, timer = 0, n = 0;
  const hit = (t, f, d, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * 2.2, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); };
  let hiss; const noise = (t, type, f, d, v) => {
    if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate); const s = hiss.getChannelData(0); for (let i = 0; i < s.length; i++) s[i] = Math.random() * 2 - 1; }
    const o = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); o.buffer = hiss; q.type = type; q.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(q).connect(g).connect(out); o.start(t); o.stop(t + d);
  };
  const tom = f => t => { hit(t, f, .34, .42); hit(t, f * 2, .13, .1); };
  /* the kit: how each piece sounds, and where it stands in a drawing 200 by 130 */
  const KIT = {
    kick: { play: t => { hit(t, 55, .3, .7); hit(t, 110, .12, .2); noise(t, 'lowpass', 900, .03, .2); }, at: [100, 88, 30] },
    snare: { play: t => { noise(t, 'bandpass', 1900, .15, .42); hit(t, 185, .1, .22); }, at: [50, 76, 18] },
    high: { play: tom(147), at: [81, 38, 16] }, mid: { play: tom(123), at: [121, 38, 17] }, floor: { play: tom(92), at: [156, 80, 19] },
    hat: { play: t => noise(t, 'highpass', 7000, .05, .09), at: [22, 48, 18] }, crash: { play: t => noise(t, 'highpass', 4200, .28, .2), at: [178, 26, 20] }
  };
  /* three sets of sounds for the same drums: a kit, a club, a kitchen */
  const ping = (t, f, d, v) => { for (const [r, w] of [[1, 1], [2.76, .45], [5.4, .2]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * r; g.gain.setValueAtTime(v * w, t); g.gain.exponentialRampToValueAtTime(.001, t + d / Math.sqrt(r)); o.connect(g).connect(out); o.start(t); o.stop(t + d); } };
  const SOUNDS = [Object.fromEntries(Object.entries(KIT).map(([p, { play }]) => [p, play])), {
    kick: t => { hit(t, 44, .5, .8); noise(t, 'lowpass', 1200, .02, .2); }, snare: t => { for (const d of [0, .013, .027]) noise(t + d, 'bandpass', 1500, d ? .16 : .02, .4); }, high: t => hit(t, 330, .13, .3), mid: t => hit(t, 220, .16, .32), floor: t => hit(t, 66, .42, .55), hat: t => noise(t, 'highpass', 9000, .03, .09), crash: t => noise(t, 'bandpass', 6500, .3, .35)
  }, {
    kick: t => { hit(t, 78, .14, .55); noise(t, 'lowpass', 420, .07, .5); }, snare: t => { ping(t, 870, .16, .16); noise(t, 'highpass', 3000, .05, .22); }, high: t => ping(t, 1390, .4, .15), mid: t => ping(t, 1040, .4, .17), floor: t => ping(t, 415, .45, .26), hat: t => noise(t, 'highpass', 8000, .025, .08), crash: t => { ping(t, 2310, .7, .09); ping(t, 3120, .6, .06); }
  }];
  let sound = 0; for (const p in KIT) KIT[p].play = t => SOUNDS[sound][p](t);
  /* which drum each step strikes. The milonga is 3-1-2-2: steps 1, 4, 5 and 7. The hi-hat keeps time. */
  /* these four are the base of everything: they cannot be switched off, and keep the sound of the kit whatever is played on top */
  const MILONGA = [0, 3, 4, 6];
  const STEPS = ['kick', 'mid', 'high', 'high', 'snare', 'mid', 'floor', 'high'];
  const kit = document.getElementById('kit'), k = kit.getContext('2d'), glow = {}; let kw, kh, frame = 0, before = 0;
  const place = () => { const z = Math.min(kw / 204, kh / 128); return [z, (kw - 200 * z) / 2, (kh - 126 * z) / 2]; };
  const drawKit = () => {
    const [z, X, Y] = place(), dot = (x, y, s = 1.8) => { const q = s * Math.max(.85, z); k.fillRect(X + x * z - q / 2, Y + y * z - q / 2, q, q); };
    const line = (a, b, c, d) => { const m = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 3.6)); for (let i = 0; i <= m; i++) dot(a + (c - a) * i / m, b + (d - b) * i / m); };
    const oval = (x, y, rx, ry, turn = 0, from = 0, to = 2 * Math.PI) => { const m = Math.round((to - from) * Math.max(rx, (rx + ry) / 2) / 3.4); for (let i = 0; i <= m; i++) { const a = from + (to - from) * i / m, p = Math.cos(a) * rx, q = Math.sin(a) * ry; dot(x + p * Math.cos(turn) - q * Math.sin(turn), y + p * Math.sin(turn) + q * Math.cos(turn)); } };
    const pen = (e, a = .75) => { k.globalAlpha = a + (1 - a) * e; k.fillStyle = e > .12 ? '#fff' : '#b4bbff'; };
    const fill = (x, y, rx, ry, e) => { if (e < .04) return; k.fillStyle = '#fff'; for (let q = -ry; q <= ry; q += 4) for (let p = -rx; p <= rx; p += 4) { const d = (p / rx) ** 2 + (q / ry) ** 2; if (d < .92) { k.globalAlpha = e * (1 - d * .6); dot(x + p, y + q, 1.2 + e * 2.2); } } };
    const drum = (name, x, y, r, deep, legs) => { const e = glow[name] || 0, top = y - deep / 2 + e * 1.6; pen(e); oval(x, top, r, r * .28); line(x - r, top + 3, x - r, y + deep / 2); line(x + r, top + 3, x + r, y + deep / 2); oval(x, y + deep / 2, r, r * .28, 0, .25, Math.PI - .25); fill(x, top, r * .9, r * .24 + 2, e); if (legs) { pen(0, .5); line(x - r + 3, y + deep / 2 + 6, x - r - 1, 122); line(x + r - 3, y + deep / 2 + 6, x + r + 1, 122); } };
    k.clearRect(0, 0, kw, kh);
    pen(0, .5); line(22, 54, 22, 112); line(22, 112, 13, 122); line(22, 112, 31, 122); line(180, 32, 186, 112); line(186, 112, 177, 122); line(186, 112, 195, 122);
    const hat = glow.hat || 0, crash = glow.crash || 0, wob = Math.sin(performance.now() / 45);
    pen(hat); oval(22, 48 - 2 + hat * 1.5, 18, 3, wob * hat * .05); oval(22, 53, 18, 3);
    pen(crash); oval(178, 27, 20, 4.2, .22 + wob * crash * .16); fill(178, 27, 18, 5, crash * .8);
    drum('snare', 50, 78, 18, 13, true); drum('floor', 156, 88, 19, 32, true); drum('high', 81, 40, 16, 18); drum('mid', 121, 40, 17, 18);
    const e = glow.kick || 0; k.globalAlpha = 1; pen(e); oval(100, 91, 30 + e * 1.5, 30 + e * 1.5); pen(e, .5); oval(100, 91, 25, 25); fill(100, 91, 24, 24, e); pen(0, .5); line(74, 108, 68, 122); line(126, 108, 132, 122);
    if (timer && matchMedia('(pointer:fine)').matches) { k.globalAlpha = 1; k.fillStyle = '#ff9d2e'; k.font = `500 ${Math.round(7 * z)}px "Host Grotesk",sans-serif`; k.textAlign = 'center'; ORDER.forEach((p, i) => { const [a, b, s] = KIT[p].at; k.fillText(i + 1, X + a * z, Y + (b + (p === 'hat' || p === 'crash' ? 15 : p === 'kick' ? 6 : 4)) * z); }); }
    k.globalAlpha = 1;
  };
  const animate = now => {
    const d = Math.min(60, now - before); before = now; let left = 0; for (const p in glow) { glow[p] *= Math.exp(-d / 130); if (glow[p] < .02) glow[p] = 0; left += glow[p]; }
    drawKit(); frame = left ? requestAnimationFrame(animate) : 0;
  };
  const light = (p, e = 1) => { glow[p] = e; if (!frame) { before = performance.now(); frame = requestAnimationFrame(animate); } };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); kw = kit.clientWidth; kh = kit.clientHeight; if (!kw) return; kit.width = kw * d; kit.height = kh * d; k.setTransform(d, 0, 0, d, 0, 0); drawKit(); }).observe(kit);
  /* The game. While the milonga plays, every hit stays in a loop of four bars, 32 steps, the steps of the milonga.
     Each step has four ticks, so that hits can be finer than the milonga: they snap to 1/8 (a step), 1/16 or 1/32 (a tick).
     Hits go into the newest layer until another is added. Nothing has to be recorded or finished. */
  const LOOP = 32, TICKS = LOOP * 4, FULL = 6, SPEEDS = [.2, .155, .122], ORDER = ['hat', 'snare', 'high', 'kick', 'mid', 'floor', 'crash'], HEIGHT = { crash: 0, hat: 1, high: 2, mid: 3, snare: 4, floor: 5, kick: 6 }, OLD = -999;
  const find = id => document.getElementById(id), band = find('drums'), list = find('layers'), tip = find('tip'), more = find('more'), undo = find('undo'), post = find('post'), plus = find('plus'), fresh = find('fresh'), tape = find('tape'), form = find('form');
  let layers = [], past = [], rolls = new Map(), unit = 4, wait = 0, base = 0, speed = 1, STEP = SPEEDS[1], used = false, hint = 'Tap any drum to start.';
  const extra = (d, i) => !MILONGA.includes(i) && d.getAttribute('aria-pressed') === 'true';
  /* before every change the whole beat is remembered, so that undo can take back anything, even starting over */
  const save = () => { past.push({ dots: dots.map(d => d.getAttribute('aria-pressed')), layers: layers.map(l => ({ on: l.on, mine: l.mine, hits: l.hits.map(h => [...h]) })) }); if (past.length > 300) past.shift(); };
  const label = () => {
    tip.textContent = T(hint); band.classList.toggle('jamming', !!timer); undo.disabled = !past.length; fresh.disabled = !layers.length && !dots.some((d, i) => extra(d, i)); more.disabled = layers.length >= FULL; plus.disabled = layers.length >= FULL || !!layers.at(-1)?.mine && !layers.at(-1).hits.length; post.disabled = !layers.some(l => l.on && l.hits.length);
    layers.forEach((l, i) => { const [m, , x] = l.row.children; m.textContent = i + 1; m.setAttribute('aria-label', `${T('Layer')} ${i + 1}`); m.setAttribute('aria-pressed', l.on); m.className = l.on ? 'on' : ''; l.row.className = l.mine && l.on && l === layers.at(-1) ? 'live' : l.on ? '' : 'mute-on'; x.setAttribute('aria-label', `${T('Remove layer')} ${i + 1}`); });
  };
  const say = text => { hint = text; label(); };
  const drop = l => { layers = layers.filter(o => o !== l); l.row.remove(); say(timer ? layers.length ? 'Your beat is looping. Add a layer, or tap a dot to remove it.' : 'Tap the drums. Every hit repeats by itself.' : layers.length ? hint : 'Tap any drum to start.'); };
  /* a hit: its place in the loop, its drum, and the step at which it was played, so that it is not heard twice at once */
  const put = (l, at, p, born = OLD) => {
    l.hits.push([at, p, born]); const i = document.createElement('i'); i.className = at % 4 ? 'fine' : ''; i.style.left = (at + 2) / TICKS * 100 + '%'; i.style.top = 12 + HEIGHT[p] * 12.7 + '%'; l.row.children[1].append(i);
  };
  const wipe = () => { layers = []; list.replaceChildren(); };
  const layer = (mine, hits = []) => {
    const l = { hits: [], on: true, mine }, row = l.row = document.createElement('li'), m = document.createElement('button'), track = document.createElement('div'), x = document.createElement('button'); m.type = x.type = 'button'; track.className = 'track'; track.append(document.createElement('u')); x.className = 'drop'; x.textContent = '×';
    m.onclick = () => { save(); l.on = !l.on; label(); }; x.onclick = () => { save(); drop(l); };
    /* a tap on a hit takes it out */
    track.onclick = e => {
      let best = -1, near = 20; l.hits.forEach((h, i) => { const r = track.children[i + 1].getBoundingClientRect(), d = Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY); if (d < near) { near = d; best = i; } });
      if (best < 0) return; save(); l.hits.splice(best, 1); track.children[best + 1].remove(); if (l.hits.length) label(); else drop(l);
    };
    row.append(m, track, x); list.append(row); layers.push(l); for (const [at, p] of hits) put(l, at, p); return l;
  };
  /* false if there is nothing to add; a roll is remembered once, as a single change */
  const record = (p, t, known) => {
    let l = layers.at(-1); const open = l?.mine, at = t % TICKS;
    if (!open && layers.length >= FULL) { say('Six layers is the limit. Remove one to add more.'); return false; }
    if (open && l.hits.some(h => h[0] === at && h[1] === p)) return false;
    if (!known) save(); if (!open) l = layer(true); if (!l.hits.length) wait = t + TICKS;
    put(l, at, p, t); say(wait ? 'Keep tapping. It all comes back in a moment.' : 'Your beat is looping. Add a layer, or tap a dot to remove it.'); return true;
  };
  const strike = (p, id) => {
    wake(); const first = !timer; if (first) go(.04); KIT[p].play(first ? base : ac.currentTime + .005); light(p);
    /* what the player hears is a little behind the clock, so the hit belongs a little earlier */
    const t = first ? 0 : Math.max(0, Math.round((ac.currentTime - (ac.outputLatency || ac.baseLatency || 0) - base) / (STEP / 4 * unit)) * unit); let known = record(p, t);
    if (id === undefined || first) return;
    /* held down, a drum repeats at the chosen notes */
    release(id); const from = performance.now(); let next = 0;
    rolls.set(id, setInterval(() => {
      if (performance.now() - from < 230) return; const tick = STEP / 4, now = ac.currentTime; next ||= (Math.floor((now - base) / tick / unit) + 1) * unit;
      while (base + next * tick < now + .03) { KIT[p].play(Math.max(now, base + next * tick)); light(p); known = record(p, next, known) || known; next += unit; }
    }, 12));
  };
  const release = id => { clearInterval(rolls.get(id)); rolls.delete(id); };
  const struck = e => {
    const r = kit.getBoundingClientRect(), [z, X, Y] = place(), x = (e.clientX - r.x - X) / z, y = (e.clientY - r.y - Y) / z; let best = null, near = 1.35;
    for (const p in KIT) { const [a, b, s] = KIT[p].at, d = Math.hypot(x - a, y - b) / s; if (d < near) { near = d; best = p; } }
    if (best) strike(best, e.type === 'pointerdown' ? e.pointerId : undefined);
  };
  /* the first tap counts when the finger lifts, so that scrolling past never starts the music; after that, at once */
  kit.onpointerdown = e => { if (timer) struck(e); };
  for (const end of ['pointerup', 'pointercancel']) addEventListener(end, e => release(e.pointerId));
  addEventListener('blur', () => [...rolls.keys()].forEach(release)); addEventListener('keyup', e => release('key' + e.key)); kit.oncontextmenu = e => e.preventDefault();
  kit.onclick = e => { if (timer) ac.resume(); else struck(e); };
  addEventListener('keydown', e => {
    const p = ORDER[e.key - 1]; if (!p || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea') || !(timer || document.activeElement === kit)) return; strike(p, 'key' + e.key);
  });
  /* patterns that fit the milonga and each other, dealt like cards */
  const every = (n, ...hits) => { const all = []; for (let i = 0; i < LOOP; i += n) for (const [at, p] of hits) all.push([i + at, p]); return all; };
  const PATTERNS = [
    every(16, [0, 'high'], [3, 'high'], [6, 'high'], [10, 'mid'], [12, 'mid']), every(8, [0, 'floor'], [3, 'floor'], [6, 'floor']), every(8, [2, 'snare'], [6, 'snare'], [7, 'snare']), every(4, [0, 'kick']),
    [[0, 'crash'], ...every(16, [5, 'mid'], [7, 'high'], [13, 'mid'], [14, 'high'], [15, 'high'])], [[0, 'crash'], [24, 'high'], [25, 'high'], [26, 'mid'], [27, 'mid'], [28, 'floor'], [29, 'floor'], [30, 'kick'], [31, 'snare']], every(8, [1, 'mid'], [2, 'high'], [5, 'mid'], [7, 'floor'])
  ];
  const FINE = { 2: every(8, [1.5, 'high'], [3.5, 'mid'], [5.5, 'high'], [7, 'snare'], [7.5, 'snare']), 1: [...every(16, [14, 'high'], [14.25, 'high'], [14.5, 'high'], [14.75, 'high'], [15, 'mid'], [15.25, 'mid'], [15.5, 'mid'], [15.75, 'mid']), [0, 'crash'], [7.5, 'snare'], [7.75, 'snare'], [23.5, 'snare'], [23.75, 'snare']] };
  let cards = [];
  more.onclick = () => { if (!timer) { wake(); go(); } if (!cards.length) cards = [...PATTERNS].sort(() => Math.random() - .5); save(); if (layers.at(-1)?.mine && !layers.at(-1).hits.length) layers.pop().row.remove(); layer(false, cards.pop().map(([at, p]) => [at * 4, p])); say(layers.length < FULL ? 'New pattern added. Play along.' : 'Six layers is the limit. Remove one to add more.'); };
  plus.onclick = () => { if (!timer) { wake(); go(); } save(); layer(true); say('New layer ready. Tap the drums.'); };
  undo.onclick = () => {
    const was = past.pop(); if (!was) return; wipe(); dots.forEach((d, i) => d.setAttribute('aria-pressed', was.dots[i]));
    for (const o of was.layers) { const l = layer(o.mine); l.on = o.on; for (const [at, p, born] of o.hits) put(l, at, p, born > n * 4 ? OLD : born); } say('Undone.');
  };
  fresh.onclick = () => { save(); wipe(); dots.forEach((d, i) => d.setAttribute('aria-pressed', MILONGA.includes(i))); say('Cleared. Undo brings it back.'); };
  const choice = (id, set) => { const all = [...find(id).querySelectorAll('button')], pick = i => { all.forEach((o, j) => o.setAttribute('aria-pressed', i === j)); set(i); }; all.forEach((o, i) => { o.onclick = () => pick(i); }); return pick; };
  const setSound = choice('sound', i => { sound = i; }), setSpeed = choice('speed', i => { speed = i; base += n * (STEP - SPEEDS[i]); STEP = SPEEDS[i]; });
  choice('notes', i => { unit = 4 >> i; if (FINE[unit]) cards.push(FINE[unit]); say('Tap for one hit, or hold a drum for a roll.'); });
  /* A beat as a short code in a link: sound, speed, the eight dots, then each layer as pairs: the step, and the drum plus seven for every tick after it. */
  const write = () => `${sound}${speed}${dots.reduce((m, d, i) => m | (d.getAttribute('aria-pressed') === 'true') << i, 0).toString(16).padStart(2, '0')}` + layers.filter(l => l.on && l.hits.length).map(l => '-' + l.hits.map(([at, p]) => (at >> 2).toString(LOOP) + (ORDER.indexOf(p) + 7 * (at & 3)).toString(LOOP)).join('')).join('');
  const read = code => {
    if (!/^[0-2]{2}[0-9a-f]{2}(-([0-9a-v][0-9a-r]){1,896}){1,6}$/.test(code)) return false;
    setSound(+code[0]); setSpeed(+code[1]); const m = MILONGA.reduce((all, i) => all | 1 << i, parseInt(code.slice(2, 4), 16)); dots.forEach((d, i) => d.setAttribute('aria-pressed', !!(m >> i & 1)));
    for (const part of code.slice(5).split('-')) layer(false, part.match(/../g).map(h => { const k = parseInt(h[1], LOOP); return [parseInt(h[0], LOOP) * 4 + (k / 7 | 0), ORDER[k % 7]]; })); return true;
  };
  post.onclick = () => {
    form.dataset.beat = `${document.querySelector('link[rel=canonical]').href}?beat=${write()}#drums`; tape.hidden = false; if (!form.message.value.trim()) form.message.value = T('Here’s a beat for you.');
    if (timer) stop(); form.scrollIntoView({ block: 'center' }); form.elements.name.focus({ preventScroll: true });
  };
  tape.lastElementChild.onclick = () => { delete form.dataset.beat; tape.hidden = true; };
  /* an iPhone on silent mutes page sounds, unless the page says that this is music somebody asked for */
  const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch {} };
  const wake = () => { session('playback'); if (!ac) { ac = new AudioContext(); out = ac.createGain(); out.connect(ac.createDynamicsCompressor()).connect(ac.destination); } ac.resume(); out.gain.cancelScheduledValues(0); out.gain.setValueAtTime(1, ac.currentTime); };
  const stop = () => { clearInterval(timer); timer = wait = 0; [...rolls.keys()].forEach(release); dots.forEach(d => d.className = ''); hint = layers.length ? 'Your beat stays here until you leave the page.' : 'Tap any drum to start.'; name(); if (ac) { out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(0, ac.currentTime, .015); } };
  /* what is seen at a step, when that step is heard */
  const show = (s, struck) => {
    if (!timer) return; dots.forEach((d, j) => d.className = j === s % 8 ? 'on' : ''); light('hat', .6); struck.forEach(p => light(p));
    if (wait && s * 4 >= wait) { wait = 0; say('Your beat is looping. Add a layer, or tap a dot to remove it.'); }
    for (const u of list.querySelectorAll('u')) u.style.left = s % LOOP / LOOP * 100 + '%';
  };
  const go = (lead = .06) => {
    wake(); used = true; n = 0; base = ac.currentTime + lead; for (const l of layers) for (const h of l.hits) h[2] = OLD;
    timer = setInterval(() => {
      while (base + n * STEP < ac.currentTime + .12) {
        const s = n++, i = s % 8, at = Math.max(ac.currentTime, base + s * STEP), struck = new Set(), late = [0, new Set(), new Set(), new Set()], ground = dots[i].getAttribute('aria-pressed') === 'true' ? STEPS[i] : null; SOUNDS[0].hat(at); if (ground) SOUNDS[0][ground](at);
        for (const l of layers) if (l.on) for (const [c, p, born] of l.hits) if (c >> 2 === s % LOOP && s * 4 + (c & 3) >= born + 32) (c & 3 ? late[c & 3] : struck).add(p);
        if (!sound) struck.delete(ground); struck.forEach(p => KIT[p].play(at)); if (ground) struck.add(ground);
        for (const q of [1, 2, 3]) if (late[q].size) { const then = at + q * STEP / 4; late[q].forEach(p => KIT[p].play(then)); setTimeout(() => { if (timer) late[q].forEach(p => light(p)); }, (then - ac.currentTime) * 1000); }
        setTimeout(show, Math.max(0, (at - ac.currentTime) * 1000), s, struck);
      }
    }, 40);
    hint = layers.length ? 'Your beat is looping. Add a layer, or tap a dot to remove it.' : 'Tap the drums. Every hit repeats by itself.'; name();
  };
  b.onclick = () => timer ? stop() : go();
  /* until somebody plays, the big drum glows now and then */
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { let near = false; new IntersectionObserver(all => { near = all.at(-1).isIntersecting; }).observe(kit); const wave = setInterval(() => { if (used) clearInterval(wave); else if (near && !document.hidden) light('kick', .6); }, 2400); }
  if (read(new URLSearchParams(location.search).get('beat') || '')) { hint = 'Somebody made this beat. Press play to hear it.'; document.fonts.ready.then(() => setTimeout(() => band.scrollIntoView({ block: 'center' }), 200)); }
  dots.forEach((d, i) => { d.onclick = () => { const on = MILONGA.includes(i) || d.getAttribute('aria-pressed') !== 'true'; if (!MILONGA.includes(i)) save(); d.setAttribute('aria-pressed', on); label(); if (on && !timer) { wake(); SOUNDS[0][STEPS[i]](ac.currentTime + .02); light(STEPS[i]); } }; });
  /* never plays on in a tab nobody is looking at */
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer) stop(); });
  document.addEventListener('language', name); name();
}

/* Contact. The address lives with the form service, never in this page. */
{
  const f = document.getElementById('form'), said = document.getElementById('said'), send = f.querySelector('[type=submit]');
  /* Against floods: a hidden trap field, a pause no person notices, few links, and three messages an hour.
     Bots that skip this page are stopped by the form service. */
  const HOUR = 36e5, LINKS = 2, MOST = 3; let began = 0;
  const sent = () => { try { return JSON.parse(localStorage.getItem('sent') || '[]').filter(t => Date.now() - t < HOUR); } catch { return []; } };
  f.addEventListener('input', () => { began ||= Date.now(); });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = [...f.querySelectorAll('[required]')].filter(x => { const no = !x.value.trim() || !x.checkValidity(); x.setAttribute('aria-invalid', no); return no; });
    if (bad.length) { said.textContent = bad[0].type === 'email' && bad[0].value ? T('That email address looks incomplete.') : T('Please fill in all three fields.'); return bad[0].focus(); }
    if (f.elements._gotcha.value) { said.textContent = T('Thank you.'); return; }
    if ((f.message.value.match(/https?:\/\/|www\./gi) || []).length > LINKS) { said.textContent = T('Please use two links at most.'); return f.message.focus(); }
    if (sent().length >= MOST) { said.textContent = T('That’s three messages within an hour. Please send the next one a little later.'); return; }
    began ||= Date.now(); if (Date.now() - began < 3000) { said.textContent = T('That was quick. Please press send again in a moment.'); return; }
    if (!f.dataset.key) { said.textContent = T('The form isn’t connected yet, so nothing was sent. Please use LinkedIn for now.'); return; }
    send.disabled = true; said.textContent = T('Sending…');
    try {
      const r = await fetch(f.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: f.dataset.key, subject: f.dataset.beat ? 'New beat from your website' : 'New message from your website', ...(f.dataset.beat && { beat: f.dataset.beat }), name: f.elements.name.value, email: f.email.value, message: f.message.value }) });
      if (!r.ok || !(await r.json()).success) throw 0; try { localStorage.setItem('sent', JSON.stringify([...sent(), Date.now()])); } catch {} f.reset(); delete f.dataset.beat; document.getElementById('tape').hidden = true; began = 0; said.textContent = T('Thank you. I’ll get back to you.');
    } catch { said.textContent = T('That didn’t go through. Your message is still here, please try again.'); }
    send.disabled = false;
  });
}
}
