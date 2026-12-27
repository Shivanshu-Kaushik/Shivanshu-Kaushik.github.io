// One small set of drawings, 24 by 24. Every world makes them out of its own material: cut paper, stitches, solid blocks, flat shapes, two inks.
// f: a solid shape. l: a line in the same colour. c: a line cut out of the shape.
export const ICON = {
  sheet: { f: 'M5 2h10l5 5v15H5Z', c: 'M15 2v5h5M8.5 12.5h8M8.5 16.5h5' },
  invoice: { f: 'M5 2h14v20l-2.33-2-2.34 2L12 20l-2.33 2-2.34-2L5 22Z', c: 'M8.5 7h7M8.5 11h7M8.5 15h3.5' },
  xray: { f: 'M10.4 7.5C6.6 7.5 2.6 12.6 2.6 18.2c0 2.5 1.6 3.2 3.6 2.7 2.8-.7 4.2-1.7 4.2-3.9ZM13.6 7.5c3.8 0 7.8 5.1 7.8 10.7 0 2.5-1.6 3.2-3.6 2.7-2.8-.7-4.2-1.7-4.2-3.9ZM11 2h2v8.5h-2Z', c: 'M4.8 13.2l3.4 1.2M4.2 17l4 .6M19.2 13.2l-3.4 1.2M19.8 17l-4 .6' },
  parcel: { f: 'M12 1.8l9.2 5.1v10.2L12 22.2l-9.2-5.1V6.9Z', c: 'M2.8 6.9L12 12l9.2-5.1M12 12v10.2M7.4 4.4l9.2 5.1' },
  plane: { f: 'M1.5 11.5L22.5 1.5 16 22.5l-5-8.5Z', c: 'M22.5 1.5L11 14' },
  route: { f: 'M17 1.5a5 5 0 0 1 5 5c0 3.8-5 8.5-5 8.5s-5-4.7-5-8.5a5 5 0 0 1 5-5ZM5 17.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z', l: 'M7.5 20h8.5a2.6 2.6 0 0 0 0-5.2H9.5a2.6 2.6 0 0 1 0-5.2h1', c: 'M17 6.4v.2' },
  study: { f: 'M12 3.5L.8 9.2 12 15l11.2-5.8ZM5.5 13.4v4.2c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3v-4.2L12 16.8Z', l: 'M21.8 10.5v6.5' },
  skills: { f: 'M12 1.5L22.5 12 12 22.5 1.5 12Z', c: 'M12 1.5v21M1.5 12h21' },
  eye: { f: 'M.8 12C4 6.8 8 4.8 12 4.8s8 2 11.2 7.2C20 17.2 16 19.2 12 19.2S4 17.2.8 12Z', c: 'M12 8.4a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Z' },
  agents: { f: 'M5 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM19 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM12 14.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z', l: 'M5 6h14l-7 12Z' },
  award: { f: 'M12 8.5a6.7 6.7 0 1 1 0 13.4 6.7 6.7 0 0 1 0-13.4ZM5 1.5h5l2.5 6-3.8 1.6ZM19 1.5h-5l-2.5 6 3.8 1.6Z', c: 'M12 12l1 2.2 2.3.2-1.8 1.6.6 2.3-2.1-1.3-2.1 1.3.6-2.3-1.8-1.6 2.3-.2Z' },
  letter: { f: 'M1.8 4.5h20.4v15H1.8Z', c: 'M1.8 5.5L12 13.5l10.2-8' },
  cv: { f: 'M5 2h10l5 5v15H5Z', c: 'M8.5 9.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0M8 15.5c1-2 4-2 5 0M8.5 18.5h7.5' },
};
const P = d => d ? d.replace(/(\.\d*?)0+(?=\D|$)/g, '$1').replace(/\.(?=\D|$)/g, '') : '';
export const icon = (n, cls = 'ic') => { const i = ICON[n]; return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="${P(i.f)}"/>${i.l ? `<path class="l" d="${P(i.l)}"/>` : ''}${i.c ? `<path class="c" d="${P(i.c)}"/>` : ''}</svg>`; };
// the same drawing on a canvas: x, y is its top left corner
export function stamp(x, n, px, py, size, col, cut, w = 1.5) { const i = ICON[n], k = size / 24; x.save(); x.translate(px, py); x.scale(k, k); x.lineCap = x.lineJoin = 'round'; x.lineWidth = w; x.fillStyle = x.strokeStyle = col; x.fill(new Path2D(i.f)); if (i.l) { x.lineWidth = 2; x.stroke(new Path2D(i.l)); x.lineWidth = w; } if (i.c) { x.strokeStyle = cut; x.stroke(new Path2D(i.c)); } x.restore(); }
