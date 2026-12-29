/* Three real robots as jointed point clouds. Each frame: joint angles, forward kinematics, then one point per screen cell, nearest wins. */
const robots = (() => {
  const TURN = .4, TIP = .33, ct = Math.cos(TURN), st = Math.sin(TURN), cp = Math.cos(TIP), sp = Math.sin(TIP);
  const VIEW = [[ct, st, 0], [-st * sp, ct * sp, cp], [st * cp, -ct * cp, sp]];   // right, up, towards the viewer
  const PACE = .78, ZOOM = .42;
  const mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const app = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const quat = q => { const n = Math.hypot(...q), [w, x, y, z] = q.map(v => v / n); return [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)], [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)], [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]]; };
  const spin = (a, t) => quat([Math.cos(t / 2), ...a.map(v => v * Math.sin(t / 2))]);
  const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

  const fk = (r, ang, R0 = I) => { const out = []; r.B.forEach(b => { let R = R0, x = [0, 0, 0]; if (b.p >= 0) { const o = out[b.p]; x = add(o.x, app(o.R, b.x)); R = mul(o.R, b.R); if (ang[b.j]) R = mul(R, spin(b.a, ang[b.j])); } out.push({ R, x }); }); return out; };
  const load = name => {
    const d = ROBOTS[name], s = atob(d.P), n = s.length / 10, v = new DataView(new ArrayBuffer(s.length)); for (let i = 0; i < s.length; i++) v.setUint8(i, s.charCodeAt(i));
    const r = { n, B: d.B.map(([p, x, q, a, j]) => ({ p, x, R: quat(q), a, j })), P: new Float32Array(n * 6), W: new Uint8Array(n) };
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { r.P[i * 6 + k] = v.getInt16(i * 10 + k * 2, true) / 32767 * d.mx; r.P[i * 6 + 3 + k] = v.getInt8(i * 10 + 6 + k) / 127; } r.W[i] = v.getUint8(i * 10 + 9); }
    if (name === 'arm') return r; if (name !== 'quadrotor') legs(r, name); else { let z = 0, k = 0; for (let i = 0; i < n; i++) if (r.W[i]) { z += r.P[i * 6 + 2]; k++; } r.disc = z / k; } return r;
  };
  const lean = (x, z) => Math.atan2(-x, -z);   // angle of a limb from straight down
  const legs = (r, name) => {
    const F = fk(r, {}), id = j => r.B.findIndex(b => b.j === j), two = name === 'humanoid';
    r.legs = (two ? ['left', 'right'] : ['LF', 'RH', 'RF', 'LH']).map((l, i) => {
      const J = two ? [`${l}_hip_pitch_joint`, `${l}_knee_joint`, `${l}_ankle_pitch_joint`] : [`${l}_HFE`, `${l}_KFE`], [a, b, c] = J.map(id);
      let foot; if (two) foot = F[c].x; else {   // the foot is the lowest part of the shank
        let low = []; for (let k = 0; k < r.n; k++) if (r.W[k] === b) low.push(add(F[b].x, app(F[b].R, r.P.subarray(k * 6, k * 6 + 3))));
        const z = Math.min(...low.map(q => q[2])); low = low.filter(q => q[2] < z + .03); foot = [0, 1, 2].map(k => low.reduce((s, q) => s + q[k], 0) / low.length);
      }
      const T = [F[b].x[0] - F[a].x[0], F[b].x[2] - F[a].x[2]], S = [foot[0] - F[b].x[0], foot[2] - F[b].x[2]];
      return { J, sign: [a, b].map(k => Math.sign(app(F[k].R, r.B[k].a)[1])), L: [Math.hypot(...T), Math.hypot(...S)], z0: [lean(...T), lean(...S)], phase: two ? i / 2 : i < 2 ? 0 : .5, bend: two ? 1 : l[1] === 'F' ? -1 : 1, hip: F[a].x };
    });
    const stand = pose(r, name, 0, 0), G = fk(r, stand); let z = 0;
    for (let k = 0; k < r.n; k++) z = Math.min(z, G[r.W[k]].x[2] + app(G[r.W[k]].R, r.P.subarray(k * 6, k * 6 + 3))[2]);
    r.up = -z;
  };
  const pose = (r, name, t, speed) => {
    const two = name === 'humanoid', T = two ? .92 : .62, duty = two ? .6 : .56, high = two ? .07 : .08, a = {};
    for (const l of r.legs) {
      const f = ((t / T + l.phase) % 1 + 1) % 1, half = speed * T * duty / 2, H = (l.L[0] + l.L[1]) * (two ? .965 : .8);
      let x, z = -H; if (f < duty) x = half * (1 - 2 * f / duty); else { const g = (f - duty) / (1 - duty), e = g * g * (3 - 2 * g); x = half * (2 * e - 1); if (speed) z += high * Math.sin(Math.PI * g); }
      const d = Math.min(Math.hypot(x, z), (l.L[0] + l.L[1]) * .999), [p, q] = l.L, up = Math.acos((p * p + d * d - q * q) / (2 * p * d)), kn = Math.acos((p * p + q * q - d * d) / (2 * p * q));
      const hip = lean(x, z) - l.bend * up, shin = hip + l.bend * (Math.PI - kn), qh = hip - l.z0[0], qk = shin - l.z0[1] - qh;
      a[l.J[0]] = l.sign[0] * qh; a[l.J[1]] = l.sign[1] * qk; if (two) a[l.J[2]] = -(qh + qk);
    }
    if (two) { const w = speed ? Math.cos(2 * Math.PI * (t / T - .05)) : 0; Object.assign(a, { left_shoulder_pitch_joint: .15 + .38 * w, right_shoulder_pitch_joint: .15 - .38 * w, left_shoulder_roll_joint: .18, right_shoulder_roll_joint: -.18, left_elbow_joint: .75 - .2 * w, right_elbow_joint: .75 + .2 * w, waist_yaw_joint: .1 * w }); }
    return a;
  };

  const LEVELS = 9, INK = Array.from({ length: LEVELS }, (_, i) => { const t = i / (LEVELS - 1); const [R, G, B] = [[52, 233], [66, 230], [228, 227]].map(([a, b]) => Math.round(a + (b - a) * t)); return (255 << 24 | B << 16 | G << 8 | R) >>> 0; });
  for (const [R, G, B] of [[36, 38, 66], [50, 54, 98], [84, 90, 148], [122, 128, 186]]) INK.push((255 << 24 | B << 16 | G << 8 | R) >>> 0);   // 9 to 12: scenery, kept dimmer than the robots
  const pad = document.createElement('canvas'), pg = pad.getContext('2d'); pad.width = pad.height = 1;
  const cache = {}; let near = new Float32Array(0), tone = new Uint8Array(0);
  const draw = (g, w, h, s, name, o) => {
    const r = cache[name] ||= load(name), fly = name === 'quadrotor', still = name === 'arm', c = (name === 'arm' ? 2.3 : 2.5) * (o.fine || 1) * s, cols = Math.ceil(w / c), rows = Math.ceil(h / c);
    if (near.length < cols * rows) { near = new Float32Array(cols * rows); tone = new Uint8Array(cols * rows); }
    if (still) {   // the platform and the bench never move, so they are placed once and copied
      if (o.scene.key !== `${cols},${rows}`) { near.fill(-1e9, 0, cols * rows); tone.fill(0, 0, cols * rows); for (const [x, y, z, q] of o.scene.points) { const X = VIEW[0][0] * x + VIEW[0][1] * y, Y = VIEW[1][0] * x + VIEW[1][1] * y + VIEW[1][2] * z, Z = VIEW[2][0] * x + VIEW[2][1] * y + VIEW[2][2] * z, u = Math.floor((o.x + X * o.m) / c), v = Math.floor((o.y - Y * o.m) / c); if (u >= 0 && v >= 0 && u < cols && v < rows && Z > near[v * cols + u]) { near[v * cols + u] = Z; tone[v * cols + u] = q; } } Object.assign(o.scene, { key: `${cols},${rows}`, near: near.slice(0, cols * rows), tone: tone.slice(0, cols * rows) }); }
      near.set(o.scene.near); tone.set(o.scene.tone);
    } else near.fill(-1e9, 0, cols * rows);
    let R0, a, m, ox = o.x, oy = o.y;
    if (fly) {
      m = o.m || h * 2.3; R0 = mul(spin([0, 1, 0], .2), spin([1, 0, 0], .07 * Math.sin(o.t * 1.7))); a = {};
      [1, -1, -1, 1].forEach((d, i) => { a['rotor' + i] = d * o.t * 11; });
    } else if (still) { m = o.m; R0 = I; a = o.joints; }
    else {
      m = h * ZOOM; a = pose(r, name, o.t, PACE); R0 = mul(spin([0, 0, 1], .45 * Math.atan2(o.side * .55, PACE)), spin([0, 1, 0], name === 'humanoid' ? .04 : 0)); oy -= r.up * VIEW[1][2] * m;
    }
    const F = fk(r, a, mul(VIEW, R0)), P = r.P;
    for (let i = 0; i < r.n; i++) {
      const { R, x } = F[r.W[i]], k = i * 6, nx = P[k + 3], ny = P[k + 4], nz = P[k + 5], n2 = R[2][0] * nx + R[2][1] * ny + R[2][2] * nz;
      const px = P[k], py = P[k + 1], pz = P[k + 2], z = x[2] + R[2][0] * px + R[2][1] * py + R[2][2] * pz;
      const u = Math.floor((ox + (x[0] + R[0][0] * px + R[0][1] * py + R[0][2] * pz) * m) / c), v = Math.floor((oy - (x[1] + R[1][0] * px + R[1][1] * py + R[1][2] * pz) * m) / c);
      if (u < 0 || v < 0 || u >= cols || v >= rows || z <= near[v * cols + u]) continue;
      const n0 = R[0][0] * nx + R[0][1] * ny + R[0][2] * nz, n1 = R[1][0] * nx + R[1][1] * ny + R[1][2] * nz, l = Math.abs(n2) < .02 ? .2 : (n2 < 0 ? -1 : 1) * (n0 * .35 + n1 * .68 + n2 * .64);
      near[v * cols + u] = z; tone[v * cols + u] = Math.round(Math.max(0, Math.min(1, l)) * (LEVELS - 1));
    }
    if (fly) {   // the discs the propellers sweep
      g.fillStyle = '#9aa7ff'; g.globalAlpha = .55 * o.age;
      for (let b = 1; b < 5; b++) for (let q = 0; q < 44; q++) { const { x } = F[b], t = q / 7, e = [Math.cos(t) * .0235, Math.sin(t) * .0235, r.disc], T = F[0].R, X = ox + (x[0] + T[0][0] * e[0] + T[0][1] * e[1] + T[0][2] * e[2]) * m, Y = oy - (x[1] + T[1][0] * e[0] + T[1][1] * e[1] + T[1][2] * e[2]) * m; g.fillRect(X, Y, 1.6 * s, 1.6 * s); }
      g.globalAlpha = 1;
    }
    /* paint every dot into one image, only as large as the robot */
    let u0 = cols, u1 = -1, v0 = rows, v1 = -1;
    for (let v = 0, k = 0; v < rows; v++) for (let u = 0; u < cols; u++, k++) if (near[k] > -1e8) { if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; }
    if (u1 < 0) return;
    const dot = Math.max(1, Math.round(c - s * .7)), X0 = Math.floor(u0 * c), Y0 = Math.floor(v0 * c), W = Math.ceil((u1 + 1) * c) - X0 + dot, H = Math.ceil((v1 + 1) * c) - Y0 + dot;
    if (pad.width < W || pad.height < H) { pad.width = Math.max(pad.width, W); pad.height = Math.max(pad.height, H); }
    const im = pg.createImageData(W, H), D = new Uint32Array(im.data.buffer);
    for (let v = v0; v <= v1; v++) for (let u = u0; u <= u1; u++) {
      const k = v * cols + u; if (near[k] < -1e8 || (o.age < 1 && (u * 7919 + v * 104729) % 97 / 97 >= o.age)) continue;
      const q = INK[tone[k]], x = Math.floor(u * c) - X0, y = Math.floor(v * c) - Y0;
      for (let b = 0; b < dot; b++) D.fill(q, (y + b) * W + x, (y + b) * W + x + dot);
    }
    pg.putImageData(im, 0, 0); g.drawImage(pad, 0, 0, W, H, X0, Y0, W, H);
  };
  /* the AIMM platform and its workbench: only the faces the viewer can see, tones from 0 (dark) to 8 */
  const aimm = ([base, tray, mast, bench, shelf]) => {
    const pts = [], D = .0105;
    const box = (x0, x1, y0, y1, z0, z1, front, top, end) => {
      const sweep = (a0, a1, b0, b1, put) => { for (let a = a0; a <= a1; a += D) for (let b = b0; b <= b1; b += D) put(a, b); };
      if (front !== null) sweep(x0, x1, z0, z1, (x, z) => pts.push([x, y0, z, front])); if (top !== null) sweep(x0, x1, y0, y1, (x, y) => pts.push([x, y, z1, top])); if (end !== null) sweep(y0, y1, z0, z1, (y, z) => pts.push([x1, y, z, end]));
    };
    const [x0, x1, , z1] = base, F = -.33, B = .33, floor = -.8;
    box(x0, x1, F, B, floor + .24, z1, 10, 11, 9); box(x0, x1, F - .004, F, -.3, -.29, 11, null, null);                 // body and its seam
    box(x0 - .01, x1 + .01, F - .01, B, floor + .225, floor + .24, 8, null, 8);                                     // light strip
    box(x0 + .02, x1 - .02, F + .03, B, floor + .07, floor + .22, 9, null, 9);
    for (const x of [x0 + .2, x1 - .2]) for (let r = 0; r < .125; r += D * .8) for (let t = 0, n = Math.max(1, Math.round(6.283 * r / D)); t < n; t++) { const a = t / n * 6.283, q = r < .03 ? 12 : r > .1 ? 12 : Math.cos(a * 9) > .1 ? 11 : 9; pts.push([x + Math.cos(a) * r, F - .015, floor + .125 + Math.sin(a) * r, q]); }
    box(tray[0], tray[1], -.2, .2, tray[2], tray[3], 11, 9, 10); box(tray[0], tray[1], -.205, -.2, tray[3] - .015, tray[3], 12, null, null);
    box(mast[0], mast[0] + .05, -.03, .03, 0, mast[3] - .1, 11, 12, 10); box(mast[0] - .03, mast[1] + .05, -.09, .09, mast[3] - .1, mast[3], 11, 12, 10); box(mast[1] - .02, mast[1] + .06, -.095, -.05, mast[3] - .075, mast[3] - .03, 8, null, 8);   // camera mast
    box(bench[0], bench[1], -.36, .36, bench[3] - .035, bench[3], 12, 11, 12);
    for (const y of [-.34, .3]) for (const x of [bench[0] + .03, 1.2]) box(x, x + .05, y, y + .05, floor, bench[3] - .035, y < 0 ? 11 : 9, null, 9); box(bench[0] + .03, bench[1], -.34, -.3, floor + .14, floor + .18, 10, 11, null);
    box(shelf[0], shelf[1], -.3, .36, shelf[2], shelf[3], 12, 11, 12); box(1.3, 1.34, .3, .34, bench[3], shelf[2], 10, null, 9); box(1.3, 1.34, -.28, -.24, bench[3], shelf[2], 11, null, 10);
    for (const [x, y] of [[1.02, -.12], [1.14, .02], [1.05, .16]]) box(x, x + .08, y, y + .08, shelf[3], shelf[3] + .07, 12, 5, 11);
    return pts;
  };
  return { draw, aimm, VIEW, PACE, ZOOM };
})();
window.robotsReady = true;
