const { C, FONT_TITLE, FONT_BODY, makeShadow, addRBRMark, addChevronMotif, chevronBullet, pageFooter, bulletBlock } = require("./helpers");

let slideCounter = 0;

function renderTitle(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.indigo };
  addChevronMotif(slide, -0.3, -0.3, 2.6, [C.cobalto, C.royal, C.grafite]);
  addChevronMotif(slide, 7.4, 4.1, 2.2, [C.royal, C.ceu, C.grafite]);
  slide.addText("UNIVERSIDADE RBR", {
    x: 0.8, y: 1.95, w: 8.4, h: 1.1, fontFace: FONT_TITLE, bold: true, fontSize: 46,
    color: C.white, align: "center", charSpacing: 2, margin: 0,
  });
  slide.addText(spec.subtitle, {
    x: 1.2, y: 3.05, w: 7.6, h: 0.6, fontFace: FONT_BODY, fontSize: 17,
    color: C.ceu, align: "center", margin: 0,
  });
  addRBRMark(slide, 4.45, 0.55, 0.34);
  slide.addNotes(spec.note || "Abertura impactante. Sugestão de imagem de fundo/vídeo: estrada, peças automotivas, tecnologia e equipe RBR em ação. Tocar música institucional e dar boas-vindas calorosas à turma.");
  return slide;
}

function renderAgenda(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  slide.addShape("rect", { x: 0, y: 0, w: 10, h: 1.05, fill: { color: C.cobalto } });
  slide.addText(spec.title, { x: 0.6, y: 0.22, w: 8.5, h: 0.6, fontFace: FONT_TITLE, bold: true, fontSize: 26, color: C.white, margin: 0 });
  addRBRMark(slide, 8.7, 0.34, 0.3);
  const cols = 2;
  const items = spec.items;
  const colW = 4.3;
  const startX = [0.6, 5.1];
  const rowH = 0.62;
  items.forEach((it, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX[col];
    const y = 1.45 + row * rowH;
    slide.addShape("roundRect", { x, y, w: colW, h: rowH - 0.12, rectRadius: 0.06, fill: { color: C.lightBg }, line: { type: "none" }, shadow: makeShadow() });
    slide.addText(String(it.num).padStart(2, "0"), { x: x + 0.12, y, w: 0.5, h: rowH - 0.12, fontFace: FONT_TITLE, bold: true, fontSize: 16, color: C.royal, valign: "middle", margin: 0 });
    slide.addText(it.label, { x: x + 0.6, y, w: colW - 0.7, h: rowH - 0.12, fontFace: FONT_BODY, fontSize: 11.5, color: C.ink, valign: "middle", margin: 0 });
  });
  pageFooter(slide, ++slideCounter, "Universidade RBR");
  slide.addNotes(spec.note || "Apresentar a jornada completa do treinamento e o que será entregue ao final de cada módulo.");
  return slide;
}

function renderSection(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.cobalto };
  addChevronMotif(slide, 7.6, -0.4, 2.4, [C.indigo, C.royal, C.ceu]);
  addChevronMotif(slide, -0.5, 3.9, 2.0, [C.grafite, C.royal, C.ceu]);
  slide.addText(`MÓDULO ${spec.num}`, {
    x: 0.9, y: 1.55, w: 6, h: 0.5, fontFace: FONT_BODY, fontSize: 15, color: C.ceu, charSpacing: 3, margin: 0,
  });
  slide.addText(spec.title, {
    x: 0.85, y: 2.05, w: 7.6, h: 1.5, fontFace: FONT_TITLE, bold: true, fontSize: 38, color: C.white, margin: 0, lineSpacingMultiple: 1.0,
  });
  if (spec.subtitle) {
    slide.addText(spec.subtitle, { x: 0.9, y: 3.5, w: 7.3, h: 0.6, fontFace: FONT_BODY, fontSize: 14, color: C.white, italic: true, margin: 0 });
  }
  addRBRMark(slide, 0.9, 4.85, 0.26);
  slide.addNotes(spec.note || "Transição de módulo — pausar, contextualizar a importância do tema para o dia a dia da equipe.");
  return slide;
}

function contentHeader(slide, spec) {
  slide.addShape("rect", { x: 0, y: 0, w: 10, h: 0.95, fill: { color: C.lightBg } });
  if (spec.kicker) {
    slide.addText(spec.kicker.toUpperCase(), { x: 0.6, y: 0.14, w: 8, h: 0.3, fontFace: FONT_BODY, fontSize: 10.5, color: C.royal, bold: true, charSpacing: 1.5, margin: 0 });
    slide.addText(spec.title, { x: 0.6, y: 0.42, w: 8, h: 0.5, fontFace: FONT_TITLE, bold: true, fontSize: 22, color: C.indigo, margin: 0 });
  } else {
    slide.addText(spec.title, { x: 0.6, y: 0.22, w: 8, h: 0.6, fontFace: FONT_TITLE, bold: true, fontSize: 24, color: C.indigo, margin: 0 });
  }
  addRBRMark(slide, 8.65, 0.32, 0.24);
}

// Standard content slide: left bullets, right visual card with image-suggestion + icon note
function renderContent(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  contentHeader(slide, spec);
  const leftW = 5.5;
  bulletBlock(slide, spec.bullets, 0.6, 1.35, leftW, { fontSize: 13.5, gap: 0.55 });

  // Right visual card
  const cardX = 6.4, cardY = 1.25, cardW = 3.0, cardH = 3.85;
  slide.addShape("roundRect", { x: cardX, y: cardY, w: cardW, h: cardH, rectRadius: 0.08, fill: { color: C.indigo }, line: { type: "none" }, shadow: makeShadow() });
  addChevronMotif(slide, cardX + 0.65, cardY + 0.25, 0.9, [C.royal, C.ceu, C.grafite]);
  slide.addText("SUGESTÃO VISUAL", { x: cardX + 0.2, y: cardY + 1.35, w: cardW - 0.4, h: 0.3, fontFace: FONT_BODY, fontSize: 9.5, color: C.ceu, bold: true, charSpacing: 1.2, margin: 0 });
  slide.addText(spec.imgHint || "Imagem ilustrativa do tema, equipe RBR em ação.", {
    x: cardX + 0.2, y: cardY + 1.65, w: cardW - 0.4, h: cardH - 1.85, fontFace: FONT_BODY, fontSize: 11.5, color: C.white, valign: "top", margin: 0, italic: true,
  });
  pageFooter(slide, ++slideCounter, spec.module || "");
  slide.addNotes((spec.note || "") + (spec.imgHint ? `\nSugestão de imagem: ${spec.imgHint}` : ""));
  return slide;
}

// Icon/feature grid (2x2 or 2x3 cards)
function renderGrid(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  contentHeader(slide, spec);
  const items = spec.items;
  const cols = spec.cols || 3;
  const rows = Math.ceil(items.length / cols);
  const marginX = 0.6, gap = 0.25;
  const cardW = (9.8 - marginX - gap * (cols - 1) - 0.2) / cols;
  const cardH = rows === 2 ? 1.7 : 1.15;
  const startY = 1.25;
  items.forEach((it, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = marginX + col * (cardW + gap);
    const y = startY + row * (cardH + gap);
    slide.addShape("roundRect", { x, y, w: cardW, h: cardH, rectRadius: 0.07, fill: { color: C.lightBg }, line: { type: "none" }, shadow: makeShadow() });
    chevronBullet(slide, x + 0.18, y + 0.18, 0.16, C.royal);
    slide.addText(it.label, { x: x + 0.18, y: y + 0.4, w: cardW - 0.36, h: 0.32, fontFace: FONT_TITLE, bold: true, fontSize: 12.5, color: C.indigo, margin: 0 });
    slide.addText(it.desc || "", { x: x + 0.18, y: y + 0.74, w: cardW - 0.36, h: cardH - 0.85, fontFace: FONT_BODY, fontSize: 10, color: C.mutedText, margin: 0, valign: "top" });
  });
  pageFooter(slide, ++slideCounter, spec.module || "");
  slide.addNotes(spec.note || "");
  return slide;
}

// Comparison slide (ex: ruim/bom/excelente, antes/depois)
function renderCompare(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  contentHeader(slide, spec);
  const cols = spec.columns; // [{label, color, items}]
  const n = cols.length;
  const gap = 0.25, marginX = 0.6;
  const colW = (9.8 - marginX - gap * (n - 1) - 0.2) / n;
  const y = 1.25, h = 3.85;
  cols.forEach((c, i) => {
    const x = marginX + i * (colW + gap);
    slide.addShape("roundRect", { x, y, w: colW, h, rectRadius: 0.08, fill: { color: C.lightBg }, line: { type: "none" }, shadow: makeShadow() });
    slide.addShape("roundRect", { x, y, w: colW, h: 0.55, rectRadius: 0.08, fill: { color: c.color }, line: { type: "none" } });
    slide.addShape("rect", { x, y: y + 0.3, w: colW, h: 0.25, fill: { color: c.color }, line: { type: "none" } });
    slide.addText(c.label, { x: x + 0.12, y, w: colW - 0.24, h: 0.55, fontFace: FONT_TITLE, bold: true, fontSize: 13, color: C.white, valign: "middle", margin: 0 });
    bulletBlock(slide, c.items, x + 0.18, y + 0.78, colW - 0.32, { fontSize: 10.5, gap: 0.55, bulletColor: c.color });
  });
  pageFooter(slide, ++slideCounter, spec.module || "");
  slide.addNotes(spec.note || "");
  return slide;
}

// Checklist slide
function renderChecklist(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  contentHeader(slide, spec);
  const groups = spec.groups; // [{label, items}]
  const colW = groups.length > 1 ? 4.6 : 8.8;
  const startX = [0.6, 5.4];
  groups.forEach((g, gi) => {
    const x = groups.length > 1 ? startX[gi] : 0.6;
    slide.addText(g.label, { x, y: 1.2, w: colW, h: 0.3, fontFace: FONT_TITLE, bold: true, fontSize: 13, color: C.cobalto, margin: 0 });
    let cy = 1.58;
    g.items.forEach((it) => {
      slide.addShape("roundRect", { x, y: cy + 0.02, w: 0.18, h: 0.18, rectRadius: 0.03, fill: { color: C.white }, line: { color: C.royal, width: 1.25 } });
      slide.addText(it, { x: x + 0.3, y: cy - 0.05, w: colW - 0.3, h: 0.32, fontFace: FONT_BODY, fontSize: 11, color: C.ink, margin: 0, valign: "top" });
      cy += 0.34;
    });
  });
  pageFooter(slide, ++slideCounter, spec.module || "");
  slide.addNotes(spec.note || "Usar como checklist imprimível para a equipe de campo.");
  return slide;
}

// Photo placeholder slide for "Casos reais"
function renderPhotoPlaceholder(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  contentHeader(slide, spec);
  slide.addShape("roundRect", { x: 0.6, y: 1.25, w: 8.8, h: 3.45, rectRadius: 0.08, fill: { color: C.lightBg }, line: { color: C.grafite, width: 1, dashType: "dash" } });
  addChevronMotif(slide, 4.4, 2.3, 1.0, [C.cobalto, C.royal, C.grafite]);
  slide.addText("ESPAÇO RESERVADO PARA FOTO", { x: 0.6, y: 3.45, w: 8.8, h: 0.3, fontFace: FONT_BODY, fontSize: 10.5, color: C.mutedText, align: "center", charSpacing: 1, margin: 0 });
  slide.addText(`Legenda sugerida: "${spec.caption}"`, { x: 1.2, y: 4.8, w: 7.6, h: 0.4, fontFace: FONT_BODY, italic: true, fontSize: 11.5, color: C.ink, align: "center", margin: 0 });
  pageFooter(slide, ++slideCounter, spec.module || "");
  slide.addNotes(spec.note || "Substituir pelo material real de campanhas, eventos e ativações da RBR.");
  return slide;
}

// Exercise slide
function renderExercise(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.tiffany };
  addChevronMotif(slide, 7.7, -0.3, 2.0, [C.indigo, C.cobalto, C.grafite]);
  slide.addText("ATIVIDADE PRÁTICA", { x: 0.8, y: 0.9, w: 6, h: 0.4, fontFace: FONT_BODY, fontSize: 13, color: C.white, bold: true, charSpacing: 2, margin: 0 });
  slide.addText(spec.title, { x: 0.8, y: 1.3, w: 7.8, h: 0.8, fontFace: FONT_TITLE, bold: true, fontSize: 26, color: C.white, margin: 0 });
  bulletBlock(slide, spec.bullets, 0.85, 2.3, 7.8, { fontSize: 13.5, gap: 0.45, color: C.white, bulletColor: C.indigo });
  addRBRMark(slide, 0.85, 4.95, 0.24);
  pageFooter(slide, ++slideCounter, spec.module || "");
  slide.addNotes(spec.note || "Dividir a turma em duplas/trios e cronometrar a atividade. Compartilhar resultados ao final.");
  return slide;
}

// Closing / inspirational quote
function renderQuote(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.indigo };
  addChevronMotif(slide, -0.4, 4.0, 2.2, [C.cobalto, C.royal, C.grafite]);
  addChevronMotif(slide, 7.8, -0.4, 2.2, [C.grafite, C.royal, C.ceu]);
  slide.addText(spec.title, { x: 1, y: 1.0, w: 8, h: 0.5, fontFace: FONT_BODY, fontSize: 14, color: C.ceu, align: "center", charSpacing: 2, margin: 0 });
  slide.addText(spec.text, { x: 1.1, y: 1.7, w: 7.8, h: 2.2, fontFace: FONT_TITLE, fontSize: 22, color: C.white, align: "center", italic: true, valign: "middle", margin: 0, lineSpacingMultiple: 1.15 });
  addRBRMark(slide, 4.45, 4.55, 0.3);
  slide.addNotes(spec.note || "Fechamento emocional — falar com pausa e convicção.");
  return slide;
}

function renderClosing(pres, spec) {
  const slide = pres.addSlide();
  slide.background = { color: C.cobalto };
  addChevronMotif(slide, -0.5, -0.4, 2.6, [C.indigo, C.royal, C.grafite]);
  addChevronMotif(slide, 7.4, 3.9, 2.3, [C.royal, C.ceu, C.grafite]);
  slide.addText("OBRIGADO", { x: 0.8, y: 1.9, w: 8.4, h: 1.0, fontFace: FONT_TITLE, bold: true, fontSize: 44, color: C.white, align: "center", charSpacing: 2, margin: 0 });
  slide.addText(spec.subtitle, { x: 1.2, y: 2.95, w: 7.6, h: 0.6, fontFace: FONT_BODY, fontSize: 14, color: C.ceu, align: "center", margin: 0 });
  slide.addText(spec.contact, { x: 1.2, y: 3.7, w: 7.6, h: 0.5, fontFace: FONT_BODY, fontSize: 12, color: C.white, align: "center", margin: 0 });
  addRBRMark(slide, 4.45, 4.55, 0.3);
  slide.addNotes(spec.note || "Encerrar agradecendo a presença e reforçar próximos passos do treinamento.");
  return slide;
}

module.exports = {
  renderTitle, renderAgenda, renderSection, renderContent, renderGrid,
  renderCompare, renderChecklist, renderPhotoPlaceholder, renderExercise,
  renderQuote, renderClosing,
};
