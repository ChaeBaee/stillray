const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  add = (a, b, t) => a.map((v, i) => v + b[i] * t),
  unit = (a) => a.map((v) => v / Math.sqrt(dot(a, a)));
export function hit(o, d, c, r) {
  const q = add(o, c, -1),
    b = dot(q, d),
    disc = b * b - dot(q, q) + r * r;
  if (disc < 0) return Infinity;
  const s = Math.sqrt(disc);
  return -b - s > 0.0001 ? -b - s : -b + s > 0.0001 ? -b + s : Infinity;
}
const spheres = [
  [[0.45, 1.1, 0], 1.1],
  [[-1.16, 0.68, 0.52], 0.68],
  [[0.03, 0.38, 1.45], 0.38],
  [[1.62, 0.27, 1], 0.27],
];
const palettes = [
  [
    [1, 0.16, 0.045],
    [0.24, 0.1, 0.21],
    [1, 0.66, 0.32],
    [0.97, 0.87, 0.8],
  ],
  [
    [0.06, 0.31, 0.6],
    [0.62, 0.94, 1],
    [0.05, 0.1, 0.27],
    [0.7, 0.84, 0.95],
  ],
  [
    [0.24, 0.45, 0.12],
    [0.95, 0.52, 0.1],
    [0.85, 1, 0.4],
    [0.9, 0.92, 0.71],
  ],
];
export function scene(index, angle, shine) {
  const colors = palettes[index],
    a = (angle * Math.PI) / 180,
    L = unit([Math.sin(a), 0.98, Math.cos(a)]);
  function trace(o, d, depth) {
    let t = d[1] < 0 ? -o[1] / d[1] : Infinity,
      id = -1;
    spheres.forEach(([c, r], i) => {
      const h = hit(o, d, c, r);
      if (h < t) {
        t = h;
        id = i;
      }
    });
    if (!Number.isFinite(t)) return colors[3];
    const point = add(o, d, t),
      n = id < 0 ? [0, 1, 0] : unit(add(point, spheres[id][0], -1)),
      start = add(point, n, 0.001),
      reflection = add(d, n, -2 * dot(d, n));
    const shadow = spheres.some(([c, r]) => hit(start, L, c, r) < Infinity);
    const light = shadow ? 0 : Math.max(0, dot(n, L)),
      spec = shadow || id < 0 ? 0 : Math.max(0, dot(reflection, L)) ** 65;
    const m = depth ? (id < 0 ? 0.08 : shine) : 0,
      bounce = m ? trace(start, reflection, depth - 1) : [0, 0, 0];
    return colors[id < 0 ? 3 : id].map(
      (v, i) => v * (0.24 + 0.84 * light) * (1 - m) + bounce[i] * m + spec,
    );
  }
  return (x, y) =>
    trace([0, 2.3, 5.8], unit([x, y - 0.24, -1 - y * 0.24]), 2).map(
      (v) => 255 * Math.sqrt(Math.min(1, v)),
    );
}
