// Ray, açılmış hücrelerin dış çizgisidir. Her blok kalkınca yeniden çizilir, yeni köşeler eski çizgiden yerine kayar.
const SUB = 3; // her köşe için uzunluk örneği
export class Yol {
  constructor(W) { this.W = W; this.v = []; this.px = []; this.pz = []; this.tx = []; this.tz = []; this.yer = new Map(); this.ic = new Uint8Array(W * W); this.L = [0]; this.S = []; this.C = 1; this.oynar = 0; this.no = 0; }
  // acik(x, z): hücre boş mu. (hx, hz): başlangıç karesinin sol üst köşesi. Döner: { yeni, delik: [hücre listesi] }
  ciz(acik, hx, hz) {
    const W = this.W, N = W * W, o = new Uint8Array(N); for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) if (acik(x, z)) o[z * W + x] = 1;
    // dört köşeden en az üçü boşsa kare (ya da üçgen) içeridedir; ortak kenardan yayılır
    const ic = this.ic = new Uint8Array(N), gor = new Uint8Array(N), k = [hz * W + hx], E = new Map(); gor[k[0]] = 1;
    const kenar = (a, b) => { const t = E.get(b); if (t) { const j = t.indexOf(a); if (j >= 0) { t.splice(j, 1); if (!t.length) E.delete(b); return; } } const l = E.get(a); if (l) l.push(b); else E.set(a, [b]); };
    while (k.length) { const p = k.pop(), x = p % W, z = p / W | 0, A = p, B = p + 1, D = p + W, G = D + 1, l = [A, B, G, D].filter(i => o[i]); if (l.length < 3) continue; for (let i = 0; i < l.length; i++) { ic[l[i]] = 1; kenar(l[i], l[(i + 1) % l.length]); }
      const git = (q, a, b, ok) => { if (ok && o[a] && o[b] && !gor[q]) { gor[q] = 1; k.push(q); } }; git(p + 1, B, G, x < W - 2); git(p - 1, A, D, x > 0); git(p + W, D, G, z < W - 2); git(p - W, A, B, z > 0); }
    // kenarları halkalara diz; bir köşede iki çıkış varsa dışarıya yakın olan seçilir
    const H = []; while (E.size) { const a0 = E.keys().next().value; let a = a0, dx = 0, dz = 0; const h = []; do { const l = E.get(a); let j = 0; if (l.length > 1 && (dx || dz)) { let e = 9; l.forEach((b, i) => { const bx = b % W - a % W, bz = (b / W | 0) - (a / W | 0), t = Math.atan2(dx * bz - dz * bx, dx * bx + dz * bz); if (t < e) { e = t; j = i; } }); } const b = l.splice(j, 1)[0]; if (!l.length) E.delete(a); h.push(a); dx = b % W - a % W; dz = (b / W | 0) - (a / W | 0); a = b; } while (a !== a0 && h.length < 9999); H.push(h); }
    const alan = h => { let s = 0; for (let i = 0; i < h.length; i++) { const a = h[i], b = h[(i + 1) % h.length]; s += a % W * (b / W | 0) - b % W * (a / W | 0); } return s / 2; }; let en = 0, dis = H[0]; for (const h of H) { const a = alan(h); if (a > en) { en = a; dis = h; } }
    const delik = []; for (const h of H) if (h !== dis && alan(h) < 0) { let x0 = W, x1 = 0, z0 = W, z1 = 0; for (const i of h) { x0 = Math.min(x0, i % W); x1 = Math.max(x1, i % W); z0 = Math.min(z0, i / W | 0); z1 = Math.max(z1, i / W | 0); } const c = []; for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (!acik(x, z)) { let v = 0; for (let i = 0, j = h.length - 1; i < h.length; j = i++) { const ax = h[i] % W, az = h[i] / W | 0, bx = h[j] % W, bz = h[j] / W | 0; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) v ^= 1; } if (v) c.push(z * W + x); } if (c.length) delik.push(c); }
    return { yeni: this.tak(dis), delik };
  }
  tak(h) {
    const W = this.W, n = h.length, eski = this.yer, m = this.v.length, px = Array(n), pz = Array(n), yer = new Map(); h.forEach((c, i) => yer.set(c, i)); let yeni = 0, s = h.findIndex(c => eski.has(c));
    if (s < 0) h.forEach((c, i) => { px[i] = c % W; pz[i] = c / W | 0; yeni++; });
    else for (let q = 0; q < n;) { const i = (s + q) % n, a = eski.get(h[i]); px[i] = this.px[a]; pz[i] = this.pz[a]; let r = 1; while (r < n && !eski.has(h[(i + r) % n])) r++; if (r > 1) { const b = eski.get(h[(i + r) % n]), f = ((b - a) % m + m) % m || m; for (let j = 1; j < r; j++) { let u = f > m / 2 ? 0 : j / r * f; const t = (a + Math.floor(u)) % m, w = (t + 1) % m, k = (i + j) % n; u -= Math.floor(u); px[k] = this.px[t] + (this.px[w] - this.px[t]) * u; pz[k] = this.pz[t] + (this.pz[w] - this.pz[t]) * u; if (f > m / 2) { px[k] = h[k] % W; pz[k] = h[k] / W | 0; } yeni++; } } q += r; }
    this.v = h; this.yer = yer; this.px = px; this.pz = pz; this.tx = Array(n); this.tz = Array(n); for (let i = 0; i < n; i++) { const a = h[(i + n - 1) % n], b = h[(i + 1) % n], x = h[i] % W, z = h[i] / W | 0; this.tx[i] = x + ((a % W + b % W) / 2 - x) * .2; this.tz[i] = z + (((a / W | 0) + (b / W | 0)) / 2 - z) * .2; }
    this.oynar = 1; this.no++; this.olc(); return yeni;
  }
  otur() { this.px = [...this.tx]; this.pz = [...this.tz]; this.oynar = 0; this.olc(); }
  kay(dt) { if (!this.oynar) return 0; const f = Math.min(1, dt * 9); let k = 0; for (let i = 0; i < this.px.length; i++) { const a = this.tx[i] - this.px[i], b = this.tz[i] - this.pz[i]; if (a || b) { if (Math.abs(a) + Math.abs(b) < .008) { this.px[i] = this.tx[i]; this.pz[i] = this.tz[i]; } else { this.px[i] += a * f; this.pz[i] += b * f; k = 1; } } } this.oynar = k; this.olc(); return 1; }
  egri(k, u, o) { const n = this.px.length, a = (k + n - 1) % n, b = (k + 1) % n, X = this.px, Z = this.pz, ax = (X[a] + X[k]) / 2, az = (Z[a] + Z[k]) / 2, bx = (X[k] + X[b]) / 2, bz = (Z[k] + Z[b]) / 2, w = 1 - u; o.x = w * w * ax + 2 * u * w * X[k] + u * u * bx; o.z = w * w * az + 2 * u * w * Z[k] + u * u * bz; o.dx = w * (X[k] - ax) + u * (bx - X[k]); o.dz = w * (Z[k] - az) + u * (bz - Z[k]); const d = Math.hypot(o.dx, o.dz) || 1; o.dx /= d; o.dz /= d; o.k = k; return o; }
  olc() { const n = this.px.length, L = this.L = new Float64Array(n * SUB + 1), o = {}; let s = 0, x, z; this.egri(0, 0, o); x = o.x; z = o.z; for (let k = 0; k < n; k++) for (let j = 1; j <= SUB; j++) { this.egri(k, j / SUB, o); s += Math.hypot(o.x - x, o.z - z); x = o.x; z = o.z; L[k * SUB + j] = s; } this.C = s; }
  mod(s) { const C = this.C; return ((s % C) + C) % C; }
  // s uzunluğundaki nokta: x, z, yön (dx, dz), a açısı, k köşe sırası, u köşe içi oran
  pos(s, o = {}) { s = this.mod(s); const L = this.L; let a = 0, b = L.length - 1; while (b - a > 1) { const m = a + b >> 1; if (L[m] <= s) a = m; else b = m; } const u = (a % SUB + (s - L[a]) / (L[b] - L[a] || 1)) / SUB; this.egri(a / SUB | 0, u, o); o.u = u; o.a = Math.atan2(o.dx, o.dz); return o; }
  s(k, u = .5) { const j = Math.min(SUB - 1, Math.floor(u * SUB)), a = k * SUB + j; return this.L[a] + (this.L[a + 1] - this.L[a]) * (u * SUB - j); }
  yakin(x, z) { let e = 1e9, k = 0; for (let i = 0; i < this.px.length; i++) { const d = (this.px[i] - x) ** 2 + (this.pz[i] - z) ** 2; if (d < e) { e = d; k = i; } } return k; }
  yakinS(x, z) { const o = {}; let e = 1e9, r = 0; for (let k = 0; k < this.px.length; k++) for (let j = 0; j < 4; j++) { this.egri(k, j / 4, o); const d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < e) { e = d; r = this.s(k, j / 4); } } for (const h of [.1, .03]) for (const q of [r - h, r + h]) { this.pos(q, o); const d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < e) { e = d; r = q; } } return this.mod(r); }
  fark(a, b) { const C = this.C; return ((a - b) % C + C * 1.5) % C - C / 2; }
}
