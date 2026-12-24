// Pengganti kecil untuk animasi per frame: React biasa, tanpa Remotion.
import React from 'react';
export const Frame = React.createContext(0);
export const useCurrentFrame = () => React.useContext(Frame);
export const staticFile = (f) => '/public/' + f;
export const Img = (p) => <img {...p} />;
export const AbsoluteFill = ({ style, children }) => <div style={{ position: 'absolute', inset: 0, ...style }}>{children}</div>;
const bezier = (x1, y1, x2, y2) => (x) => {
  if (x <= 0 || x >= 1) return Math.min(1, Math.max(0, x));
  const at = (a, b, t) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (at(x1, x2, m) < x) lo = m; else hi = m; }
  return at(y1, y2, (lo + hi) / 2);
};
export const Easing = { bezier, linear: (x) => x };
// Selalu berhenti di nilai ujung.
export const interpolate = (f, from, to, { easing = Easing.linear } = {}) => {
  if (f <= from[0]) return to[0];
  const i = from.findIndex((x, k) => k && f <= x);
  if (i < 0) return to[to.length - 1];
  const e = Array.isArray(easing) ? easing[i - 1] : easing;
  return to[i - 1] + (to[i] - to[i - 1]) * e((f - from[i - 1]) / (from[i] - from[i - 1]));
};
