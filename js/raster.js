/* Ferret — um quadro de pixels (RGBA) com o pouco que a folha precisa: retângulos, linhas, texto e imagem.
   Tudo em contas inteiras ou arredondadas do mesmo jeito em toda máquina: o mesmo desenho dá os mesmos pixels.
   A linha de comando grava o quadro em PNG (cli/png.js); a página pode pô-lo num <canvas>. */
(function (F) {
  'use strict';
  const font = F.font;
  const colors = new Map();

  // '#rrggbb' -> [r, g, b]
  function rgb(c) {
    if (Array.isArray(c)) return c;
    let v = colors.get(c);
    if (!v) {
      const n = parseInt(c.slice(1), 16);
      v = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      colors.set(c, v);
    }
    return v;
  }

  class Raster {
    constructor(w, h, bg = '#000000') {
      this.w = w; this.h = h;
      this.data = new Uint8ClampedArray(w * h * 4);
      const [r, g, b] = rgb(bg);
      for (let i = 0; i < w * h; i++) { this.data[i * 4] = r; this.data[i * 4 + 1] = g; this.data[i * 4 + 2] = b; this.data[i * 4 + 3] = 255; }
    }

    // um pixel, misturado com o que já está lá (a = 0..1)
    px(x, y, c, a = 1) {
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
      const i = (y * this.w + x) * 4, d = this.data;
      if (a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; return; }
      d[i] = Math.round(d[i] + (c[0] - d[i]) * a);
      d[i + 1] = Math.round(d[i + 1] + (c[1] - d[i + 1]) * a);
      d[i + 2] = Math.round(d[i + 2] + (c[2] - d[i + 2]) * a);
    }

    // retângulo; as bordas são arredondadas (x e y podem ser frações)
    rect(x, y, w, h, color, a = 1) {
      const c = rgb(color);
      const x0 = Math.max(0, Math.round(x)), x1 = Math.min(this.w, Math.round(x + w));
      const y0 = Math.max(0, Math.round(y)), y1 = Math.min(this.h, Math.round(y + h));
      for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) this.px(xx, yy, c, a);
    }

    // linha de espessura t, de (x0,y0) a (x1,y1): passos de meio pixel, cada um um quadradinho
    line(x0, y0, x1, y1, color, t = 1, a = 1) {
      const c = rgb(color);
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2));
      const seen = new Set();
      const h = (t - 1) / 2;
      for (let k = 0; k <= n; k++) {
        const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n;
        for (let yy = Math.round(y - h); yy <= Math.round(y + h); yy++) {
          for (let xx = Math.round(x - h); xx <= Math.round(x + h); xx++) {
            const key = yy * this.w + xx;
            if (seen.has(key)) continue;
            seen.add(key);
            this.px(xx, yy, c, a);
          }
        }
      }
    }

    // uma polilinha: [[x, y], …]
    path(points, color, t = 1, a = 1) {
      for (let i = 1; i < points.length; i++) this.line(points[i - 1][0], points[i - 1][1], points[i][0], points[i][1], color, t, a);
    }

    // texto com a fonte de pixels. y é o meio da altura das maiúsculas; s é o tamanho do pixel da fonte (2 = dobro).
    // align: 'left', 'right' ou 'center'. Devolve a largura.
    text(str, x, y, color, s = 2, align = 'left') {
      const c = rgb(color);
      const chars = [...String(str)];
      const w = Raster.textWidth(str, s);
      let cx = Math.round(align === 'right' ? x - w : align === 'center' ? x - w / 2 : x);
      const top = Math.round(y - 3.5 * s) - font.TOP * s;
      for (const ch of chars) {
        const g = font.glyph(ch);
        for (let gy = 0; gy < font.H; gy++) {
          for (let gx = 0; gx < font.W; gx++) {
            if (!g[gy * font.W + gx]) continue;
            for (let dy = 0; dy < s; dy++) for (let dx = 0; dx < s; dx++) this.px(cx + gx * s + dx, top + gy * s + dy, c);
          }
        }
        cx += font.ADVANCE * s;
      }
      return w;
    }

    static textWidth(str, s = 2) {
      const n = [...String(str)].length;
      return n ? (n * font.ADVANCE - 1) * s : 0;
    }

    // uma imagem pronta (Uint8ClampedArray RGBA de w×h) posta em (x, y)
    image(x, y, w, h, rgba) {
      for (let yy = 0; yy < h; yy++) {
        const ty = y + yy;
        if (ty < 0 || ty >= this.h) continue;
        for (let xx = 0; xx < w; xx++) {
          const tx = x + xx;
          if (tx < 0 || tx >= this.w) continue;
          const s = (yy * w + xx) * 4, d = (ty * this.w + tx) * 4;
          this.data[d] = rgba[s]; this.data[d + 1] = rgba[s + 1]; this.data[d + 2] = rgba[s + 2]; this.data[d + 3] = 255;
        }
      }
    }
  }

  F.raster = { Raster, rgb };
})(globalThis.Ferret = globalThis.Ferret || {});
