/* Vision : trouve une carte sur une image, la redresse et prépare la zone du numéro pour la lecture.
   Travaille sur des objets {data,width,height} (RGBA), comme ImageData : marche dans le navigateur et dans Node. */
(function (g) {
  'use strict';
  const CW = 630, CH = 880;

  /* Réduction rapide (moyenne par blocs) */
  function downscale(img, max) {
    const s = Math.min(1, max / Math.max(img.width, img.height));
    if (s === 1) return { img, s: 1 };
    const w = Math.max(8, Math.round(img.width * s)), h = Math.max(8, Math.round(img.height * s)), o = new Uint8ClampedArray(w * h * 4), D = img.data, W = img.width;
    for (let y = 0; y < h; y++) {
      const y0 = Math.floor(y / s), y1 = Math.max(y0 + 1, Math.floor((y + 1) / s));
      for (let x = 0; x < w; x++) {
        const x0 = Math.floor(x / s), x1 = Math.max(x0 + 1, Math.floor((x + 1) / s));
        let r = 0, gg = 0, b = 0, n = 0;
        for (let yy = y0; yy < y1; yy += 2) for (let xx = x0; xx < x1; xx += 2) { const i = (yy * W + xx) * 4; r += D[i]; gg += D[i + 1]; b += D[i + 2]; n++ }
        const j = (y * w + x) * 4; o[j] = r / n; o[j + 1] = gg / n; o[j + 2] = b / n; o[j + 3] = 255;
      }
    }
    return { img: { data: o, width: w, height: h }, s: w / img.width };
  }

  function hull(p) {
    p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q) }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q) }
    up.pop(); lo.pop(); return lo.concat(up);
  }
  const area = q => Math.abs(q.reduce((a, p, i) => { const n = q[(i + 1) % q.length]; return a + p[0] * n[1] - n[0] * p[1] }, 0)) / 2;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  /* Plus grand quadrilatère inscrit dans un nuage de points (coins d'un rectangle tourné) */
  function bestQuad(pts) {
    const hl = hull(pts); if (hl.length < 4) return null;
    let bq = null, ba = 0;
    for (let deg = 0; deg < 90; deg += 2) {
      const q = [0, 1, 2, 3].map(k => { const an = (deg + 45 + k * 90) * Math.PI / 180, c = Math.cos(an), sn = Math.sin(an); let m = -Infinity, bp = hl[0]; for (const p of hl) { const v = p[0] * c + p[1] * sn; if (v > m) { m = v; bp = p } } return bp });
      const a = area(q); if (a > ba) { ba = a; bq = q }
    }
    return bq ? { q: bq, a: ba, ha: area(hl) } : null;
  }

  /* Met les coins dans l'ordre haut-gauche, haut-droit, bas-droit, bas-gauche, carte en portrait */
  function order(q) {
    const cx = q.reduce((a, p) => a + p[0], 0) / 4, cy = q.reduce((a, p) => a + p[1], 0) / 4;
    q = q.slice().sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
    let i0 = 0; q.forEach((p, i) => { if (p[0] + p[1] < q[i0][0] + q[i0][1]) i0 = i });
    q = q.slice(i0).concat(q.slice(0, i0));
    if (dist(q[0], q[1]) > dist(q[1], q[2])) q.unshift(q.pop());
    return q;
  }
  function plausible(q, W, H) {
    const top = dist(q[0], q[1]), side = dist(q[1], q[2]), bot = dist(q[2], q[3]), left = dist(q[3], q[0]);
    if (!top || !side) return 0;
    const r = (side + left) / (top + bot); /* carte : 88/63 = 1,40 */
    if (r < 1.15 || r > 1.75) return 0;
    if (Math.max(top, bot) / Math.min(top, bot) > 1.5 || Math.max(side, left) / Math.min(side, left) > 1.5) return 0;
    const a = area(q) / (W * H); if (a < 0.05 || a > 0.97) return 0;
    return 1 - Math.abs(r - 1.397) / 0.5;
  }

  /* Méthode 1 : contours (gradient) puis plus grande région fermée à l'intérieur des bords les plus forts */
  function grad(img) {
    const { data: D, width: w, height: h } = img, N = w * h, L = new Float32Array(N), G = new Float32Array(N);
    for (let i = 0; i < N; i++) { const j = i * 4; L[i] = D[j] * .3 + D[j + 1] * .59 + D[j + 2] * .11 }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = -L[i - w - 1] - 2 * L[i - 1] - L[i + w - 1] + L[i - w + 1] + 2 * L[i + 1] + L[i + w + 1];
      const gy = -L[i - w - 1] - 2 * L[i - w] - L[i - w + 1] + L[i + w - 1] + 2 * L[i + w] + L[i + w + 1];
      G[i] = Math.hypot(gx, gy);
    }
    return G;
  }
  function components(mask, w, h, minN) {
    const N = w * h, lab = new Int32Array(N), stk = new Int32Array(N), out = []; let L = 0;
    for (let i = 0; i < N; i++) {
      if (lab[i] || !mask[i]) continue; L++; let n = 0, sp = 0, touch = 0; stk[sp++] = i; lab[i] = L; const pts = [];
      while (sp) {
        const p = stk[--sp]; n++; const x = p % w, y = (p / w) | 0;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touch++;
        if (x > 0 && !lab[p - 1] && mask[p - 1]) { lab[p - 1] = L; stk[sp++] = p - 1 }
        if (x < w - 1 && !lab[p + 1] && mask[p + 1]) { lab[p + 1] = L; stk[sp++] = p + 1 }
        if (p >= w && !lab[p - w] && mask[p - w]) { lab[p - w] = L; stk[sp++] = p - w }
        if (p + w < N && !lab[p + w] && mask[p + w]) { lab[p + w] = L; stk[sp++] = p + w }
      }
      if (n >= minN) out.push({ L, n, touch });
    }
    return { lab, out };
  }
  function regionPts(lab, L, w, h) {
    const pts = [];
    for (let y = 0; y < h; y++) { let a = -1, b = -1; for (let x = 0; x < w; x++) if (lab[y * w + x] === L) { if (a < 0) a = x; b = x } if (a >= 0) { pts.push([a, y]); if (b !== a) pts.push([b, y]) } }
    return pts;
  }

  function detect(img0) {
    const { img, s } = downscale(img0, 320), w = img.width, h = img.height, N = w * h, D = img.data;
    const cands = [];
    /* A : couleur du fond estimée sur le bord de l'image */
    {
      const br = Math.max(2, Math.round(Math.min(w, h) * .04)), R = [], Gc = [], B = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (x >= br && x < w - br && y >= br && y < h - br) continue; const i = (y * w + x) * 4; R.push(D[i]); Gc.push(D[i + 1]); B.push(D[i + 2]) }
      const med = a => { a.sort((p, q) => p - q); return a[a.length >> 1] }, bg = [med(R), med(Gc), med(B)];
      const d = new Float32Array(N); for (let i = 0; i < N; i++) { const j = i * 4; d[i] = Math.abs(D[j] - bg[0]) + Math.abs(D[j + 1] - bg[1]) + Math.abs(D[j + 2] - bg[2]) }
      const hist = new Uint32Array(766); for (let i = 0; i < N; i++) hist[Math.min(765, d[i] | 0)]++;
      let sum = 0; for (let t = 0; t < 766; t++) sum += t * hist[t]; let sB = 0, wB = 0, best = 0, T = 60;
      for (let t = 0; t < 766; t++) { wB += hist[t]; if (!wB) continue; const wF = N - wB; if (!wF) break; sB += t * hist[t]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) ** 2; if (v > best) { best = v; T = t } }
      T = Math.max(T, 45); const m = new Uint8Array(N); for (let i = 0; i < N; i++) m[i] = d[i] > T ? 1 : 0;
      const { lab, out } = components(m, w, h, N * .04);
      out.sort((a, b) => b.n - a.n).slice(0, 3).forEach(c => { const bq = bestQuad(regionPts(lab, c.L, w, h)); if (bq) cands.push({ ...bq, fill: c.n / bq.a, how: 'fond' }) });
    }
    /* B : régions entourées de contours (marche quand d'autres cartes ou le classeur entourent la carte) */
    {
      const G = grad(img), sorted = Float32Array.from(G).sort();
      for (const pc of [.80, .86, .91]) {
        const T = Math.max(30, sorted[Math.floor(N * pc)]), m = new Uint8Array(N);
        for (let i = 0; i < N; i++) m[i] = G[i] > T ? 0 : 1; /* 1 = pas un bord */
        /* épaissir les bords d'un pixel pour fermer les petits trous */
        const m2 = m.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!m[i - 1] || !m[i + 1] || !m[i - w] || !m[i + w]) m2[i] = 0 }
        const { lab, out } = components(m2, w, h, N * .03);
        out.filter(c => c.touch < (w + h) * .05).sort((a, b) => b.n - a.n).slice(0, 4).forEach(c => { const bq = bestQuad(regionPts(lab, c.L, w, h)); if (bq) cands.push({ ...bq, fill: c.n / bq.a, how: 'bords' + pc }) });
      }
    }
    let best = null, bs = 0;
    for (const c of cands) {
      const q = order(c.q), p = plausible(q, w, h); if (!p) continue;
      const fill = Math.min(1, c.fill), sc = p * .4 + fill * .3 + Math.min(1, area(q) / (N * .5)) * .3;
      if (fill < .7) continue;
      if (sc > bs) { bs = sc; best = { q, how: c.how, sc } }
    }
    g.Vision.last = cands.map(c => ({ how: c.how, fill: +c.fill.toFixed(2), a: Math.round(c.a), p: +plausible(order(c.q), w, h).toFixed(2), w, h }));
    if (!best) return null;
    /* les contours internes sont un peu à l'intérieur du bord : on agrandit légèrement */
    let q = best.q;
    if (best.how.startsWith('bords')) { const cx = q.reduce((a, p) => a + p[0], 0) / 4, cy = q.reduce((a, p) => a + p[1], 0) / 4; q = q.map(p => [cx + (p[0] - cx) * 1.012 + Math.sign(p[0] - cx) * 1.2, cy + (p[1] - cy) * 1.012 + Math.sign(p[1] - cy) * 1.2]) }
    return { quad: q.map(p => [p[0] / s, p[1] / s]), how: best.how, score: best.sc };
  }

  function homog(q, W, H) {
    const P = [[0, 0], [W, 0], [W, H], [0, H]], A = [], b = [];
    for (let i = 0; i < 4; i++) { const [x, y] = P[i], [u, v] = q[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v) }
    for (let c = 0; c < 8; c++) {
      let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      [A[c], A[p]] = [A[p], A[c]];[b[c], b[p]] = [b[p], b[c]]; const pv = A[c][c] || 1e-12;
      for (let r = 0; r < 8; r++) { if (r === c) continue; const f = A[r][c] / pv; if (!f) continue; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c] }
    }
    return b.map((v, i) => v / (A[i][i] || 1e-12));
  }
  function warp(src, q, W = CW, H = CH) {
    const sw = src.width, sh = src.height, S = src.data, o = new Uint8ClampedArray(W * H * 4), [a, b, c, d, e, f, gg, hh] = homog(q, W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const z = gg * x + hh * y + 1, u = (a * x + b * y + c) / z, v = (d * x + e * y + f) / z, j = (y * W + x) * 4; o[j + 3] = 255;
      const x0 = Math.floor(u), y0 = Math.floor(v);
      if (x0 < 0 || y0 < 0 || x0 >= sw - 1 || y0 >= sh - 1) { o[j] = o[j + 1] = o[j + 2] = 240; continue }
      const fx = u - x0, fy = v - y0, i0 = (y0 * sw + x0) * 4, i1 = i0 + 4, i2 = i0 + sw * 4, i3 = i2 + 4;
      for (let k = 0; k < 3; k++) o[j + k] = (S[i0 + k] * (1 - fx) + S[i1 + k] * fx) * (1 - fy) + (S[i2 + k] * (1 - fx) + S[i3 + k] * fx) * fy;
    }
    return { data: o, width: W, height: H };
  }
  function defQuad(W, H) { let h = H * .9, w = h * 63 / 88; if (w > W * .9) { w = W * .9; h = w * 88 / 63 } const x = (W - w) / 2, y = (H - h) / 2; return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]] }

  /* Bande du bas de la carte redressée, agrandie et passée en noir et blanc pour la lecture du numéro */
  function strip(card, y0 = .895, y1 = .985, x0 = 0, x1 = 1, k = 3) {
    const W = card.width, H = card.height, sx = Math.round(W * x0), sy = Math.round(H * y0), sw = Math.round(W * (x1 - x0)), sh = Math.round(H * (y1 - y0));
    const ow = sw * k, oh = sh * k, o = new Uint8ClampedArray(ow * oh * 4), Lm = new Float32Array(ow * oh), D = card.data;
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
      const u = sx + x / k, v = sy + y / k, x0_ = Math.min(W - 2, Math.floor(u)), y0_ = Math.min(H - 2, Math.floor(v)), fx = u - x0_, fy = v - y0_;
      const lum = i => D[i] * .3 + D[i + 1] * .59 + D[i + 2] * .11, i0 = (y0_ * W + x0_) * 4;
      Lm[y * ow + x] = (lum(i0) * (1 - fx) + lum(i0 + 4) * fx) * (1 - fy) + (lum(i0 + W * 4) * (1 - fx) + lum(i0 + W * 4 + 4) * fx) * fy;
    }
    /* seuil local (moyenne sur une fenêtre) : texte sombre sur fond clair ou l'inverse */
    const R = Math.round(oh * .5), I = new Float64Array((ow + 1) * (oh + 1));
    for (let y = 0; y < oh; y++) { let row = 0; for (let x = 0; x < ow; x++) { row += Lm[y * ow + x]; I[(y + 1) * (ow + 1) + x + 1] = I[y * (ow + 1) + x + 1] + row } }
    let dark = 0;
    const B = new Uint8Array(ow * oh);
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
      const xa = Math.max(0, x - R), xb = Math.min(ow, x + R + 1), ya = Math.max(0, y - R), yb = Math.min(oh, y + R + 1);
      const m = (I[yb * (ow + 1) + xb] - I[ya * (ow + 1) + xb] - I[yb * (ow + 1) + xa] + I[ya * (ow + 1) + xa]) / ((xb - xa) * (yb - ya));
      const v = Lm[y * ow + x]; B[y * ow + x] = v < m - 12 ? 1 : v > m + 12 ? 2 : 0; if (B[y * ow + x] === 1) dark++;
    }
    const inkDark = dark < ow * oh * .5;
    for (let i = 0; i < ow * oh; i++) { const ink = inkDark ? B[i] === 1 : B[i] === 2; const c = ink ? 0 : 255; o[i * 4] = o[i * 4 + 1] = o[i * 4 + 2] = c; o[i * 4 + 3] = 255 }
    return { data: o, width: ow, height: oh };
  }
  /* Extrait « 149/128 », « 4/102 » ou « 001/103 » d'un texte lu */
  function parseNumber(t) {
    t = String(t || '').replace(/[|Il]/g, '1').replace(/[Oo]/g, '0').replace(/\s+/g, ' ');
    const m = [...t.matchAll(/(\d{1,3})\s?\/\s?(\d{2,3})/g)].map(x => ({ a: x[1], b: x[2] }));
    return m;
  }
  g.Vision = { CW, CH, detect, warp, defQuad, strip, parseNumber, downscale, area };
})(typeof window !== 'undefined' ? window : globalThis);
