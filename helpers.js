const pptxgen = require("pptxgenjs");

// ---- RBR Brand Palette (from Manual de Logomarca RBR V3) ----
const C = {
  cobalto: "005E96",
  indigo: "133F68",
  royal: "0D96D4",
  ceu: "44C8F5",
  grafite: "B6B8BA",
  tiffany: "19B2AC",
  white: "FFFFFF",
  ink: "1B2733",
  mutedText: "5B6A77",
  lightBg: "F5F8FA",
  cardBg: "FFFFFF",
};

const FONT_TITLE = "Arial"; // stand-in (safe-list) for GTEK NOVA display face
const FONT_BODY = "Calibri"; // safe-list, stand-in for Circular Air Pro

function makeShadow() {
  return { type: "outer", color: "1B2733", blur: 8, offset: 3, angle: 90, opacity: 0.12 };
}

// Small RBR brand mark built from the three-chevron construction (own brand shapes, not an image trace)
function addRBRMark(slide, x, y, h, opts = {}) {
  const dark = opts.dark || false;
  const barW = h * 2.1;
  slide.addShape("rect", { x, y, w: barW, h, fill: { color: C.indigo } });
  slide.addText("RBR", {
    x, y, w: barW, h, fontFace: FONT_TITLE, bold: true, fontSize: h * 34,
    color: C.white, align: "center", valign: "middle", margin: 0,
  });
  const chevW = h * 0.62, chevH = h;
  const colors = [C.royal, C.ceu, C.grafite];
  for (let i = 0; i < 3; i++) {
    slide.addShape("chevron", {
      x: x + barW + i * chevW * 0.72, y, w: chevW, h: chevH,
      fill: { color: colors[i] }, line: { type: "none" },
    });
  }
}

// Decorative triple-chevron watermark motif (large, low-opacity, corner placement only)
function addChevronMotif(slide, x, y, scale = 1, colorsOverride) {
  const colors = colorsOverride || [C.indigo, C.royal, C.grafite];
  const w = 1.05 * scale, h = 1.55 * scale;
  for (let i = 0; i < 3; i++) {
    slide.addShape("chevron", {
      x: x + i * w * 0.62, y, w, h,
      fill: { color: colors[i], transparency: i === 2 ? 35 : 15 },
      line: { type: "none" },
    });
  }
}

// Single small chevron used as a bullet glyph (repeated motif instead of generic bullets)
function chevronBullet(slide, x, y, size = 0.13, color = C.royal) {
  slide.addShape("chevron", { x, y, w: size, h: size * 1.35, fill: { color }, line: { type: "none" } });
}

function pageFooter(slide, pageNum, moduleLabel) {
  slide.addText(moduleLabel || "", {
    x: 0.5, y: 5.34, w: 6, h: 0.25, fontFace: FONT_BODY, fontSize: 9,
    color: C.mutedText, align: "left", margin: 0,
  });
  slide.addText(String(pageNum).padStart(2, "0"), {
    x: 9.0, y: 5.34, w: 0.5, h: 0.25, fontFace: FONT_BODY, fontSize: 9,
    color: C.mutedText, align: "right", margin: 0,
  });
  addRBRMark(slide, 8.55, 5.30, 0.16);
}

function bulletBlock(slide, items, x, y, w, opts = {}) {
  const fs = opts.fontSize || 13.5;
  const gap = opts.gap || 0.42;
  const color = opts.color || C.ink;
  let cy = y;
  items.forEach((it) => {
    chevronBullet(slide, x, cy + 0.07, 0.11, opts.bulletColor || C.royal);
    slide.addText(it, {
      x: x + 0.28, y: cy, w: w - 0.28, h: gap, fontFace: FONT_BODY, fontSize: fs,
      color, valign: "top", margin: 0, lineSpacingMultiple: 1.05,
    });
    cy += gap;
  });
  return cy;
}

module.exports = { pptxgen, C, FONT_TITLE, FONT_BODY, makeShadow, addRBRMark, addChevronMotif, chevronBullet, pageFooter, bulletBlock };
