const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
// PPTX_SKILL_DIR: path to the Anthropic "pptx" skill folder (contains scripts/apply_theme.js)
if (!process.env.PPTX_SKILL_DIR) { console.error("Set PPTX_SKILL_DIR to the pptx skill folder (the one containing scripts/apply_theme.js)."); process.exit(1); }
const { applyTheme } = require(require("path").join(process.env.PPTX_SKILL_DIR, "scripts", "apply_theme.js"));

const OUT = process.argv[2];
const DATE = process.argv[3]; // e.g. 2026년 12월 10일

const THEME = {
  name: "AI Drug Discovery",
  headFontFace: "맑은 고딕",
  bodyFontFace: "맑은 고딕",
  colors: {
    dk1: "1F2140", lt1: "FFFFFF", dk2: "23264F", lt2: "F1F0FA",
    accent1: "2EC4B6", accent2: "6C63FF", accent3: "FF8A5B",
    accent4: "FFC857", accent5: "4D5B9E", accent6: "8D90B5",
    hlink: "6C63FF", folHlink: "4D5B9E",
  },
};
const HEX = THEME.colors;

async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "덕성여자대학교 AI신약학과";
  pres.author = "AI신약학과 육건우";
  const C = pres.SchemeColor;

  // ---------- Layouts ----------
  pres.defineSlideMaster({
    title: "DARK",
    background: { color: C.text2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.7, w: 6.8, h: 1.2, fontSize: 36, bold: true, color: C.background1, align: "left", valign: "middle", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.background1 },
    objects: [
      { text: { text: "덕성여자대학교 AI신약학과", options: { x: 0.6, y: 5.22, w: 5, h: 0.25, fontSize: 10, color: C.accent6, margin: 0 } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 8.8, h: 0.7, fontSize: 28, bold: true, color: C.text2, valign: "middle", margin: 0 }, text: "" } },
    ],
    slideNumber: { x: 9.0, y: 5.18, w: 0.4, h: 0.3, fontSize: 10, color: "8D90B5", align: "right" },
  });

  // ---------- Icons ----------
  const I = {
    flask: await icon(fa.FaFlask, HEX.accent1),
    brain: await icon(fa.FaBrain, HEX.lt1),
    clock: await icon(fa.FaHourglassHalf, HEX.lt1),
    book: await icon(fa.FaBookOpen, HEX.lt1),
    industry: await icon(fa.FaIndustry, HEX.lt1),
    users: await icon(fa.FaUsers, HEX.lt1),
    landmark: await icon(fa.FaLandmark, HEX.lt1),
    micro: await icon(fa.FaMicroscope, HEX.lt1),
    scale: await icon(fa.FaBalanceScale, HEX.lt1),
    phone: await icon(fa.FaPhoneAlt, HEX.accent1),
    mail: await icon(fa.FaEnvelope, HEX.accent1),
    pills: await icon(fa.FaPills, HEX.lt1),
  };

  // hexagon badge with an icon or text inside (the deck's motif)
  function hexBadge(slide, x, y, s, fill, img, name) {
    slide.addShape(pres.shapes.HEXAGON, { x, y, w: s, h: s * 0.88, fill: { color: fill }, line: { type: "none" }, objectName: name + " badge" });
    if (img) slide.addImage({ data: img, x: x + s * 0.27, y: y + s * 0.88 / 2 - s * 0.23, w: s * 0.46, h: s * 0.46, objectName: name + " icon" });
  }
  function hexNum(slide, x, y, s, fill, num, name) {
    slide.addShape(pres.shapes.HEXAGON, { x, y, w: s, h: s * 0.88, fill: { color: fill }, line: { type: "none" }, objectName: name + " badge" });
    slide.addText(num, { x, y, w: s, h: s * 0.88, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: name + " number" });
  }
  function card(slide, x, y, w, h, fill, name) {
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { type: "none" }, objectName: name });
  }
  // decorative molecule cluster for dark slides
  function molecule(slide) {
    const pts = [[7.6, 0.9, 0.9, C.accent1], [8.7, 1.6, 0.7, C.accent2], [7.9, 2.5, 1.1, C.accent5], [8.9, 3.3, 0.6, C.accent1], [7.4, 3.8, 0.75, C.accent2]];
    const links = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4]];
    links.forEach(([a, b], i) => {
      const [x1, y1, s1] = pts[a], [x2, y2, s2] = pts[b];
      const cx1 = x1 + s1 / 2, cy1 = y1 + s1 * 0.44, cx2 = x2 + s2 / 2, cy2 = y2 + s2 * 0.44;
      slide.addShape(pres.shapes.LINE, { x: Math.min(cx1, cx2), y: Math.min(cy1, cy2), w: Math.abs(cx2 - cx1) || 0.01, h: Math.abs(cy2 - cy1) || 0.01,
        flipH: (cx2 - cx1) * (cy2 - cy1) < 0, line: { color: C.accent6, width: 1.5 }, objectName: "bond " + i });
    });
    pts.forEach(([x, y, s, c], i) => slide.addShape(pres.shapes.HEXAGON, { x, y, w: s, h: s * 0.88, fill: { color: c, transparency: 15 }, line: { type: "none" }, objectName: "atom " + i }));
  }
  const T = (slide, text, opts) => slide.addText(text, Object.assign({ isTextBox: true, margin: 0, color: C.text1, fontSize: 14 }, opts));

  // ---------- 1. Cover ----------
  pres.addSection({ title: "표지" });
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: "표지" });
  molecule(s);
  T(s, "Department of AI-Based Drug Development", { x: 0.6, y: 1.25, w: 6.4, h: 0.35, fontSize: 14, color: C.accent1, bold: true, objectName: "English name" });
  s.addText("덕성여자대학교 AI신약학과", { placeholder: "title" });
  T(s, "AI신약학과 육건우", { x: 0.6, y: 3.3, w: 6, h: 0.35, fontSize: 14, color: C.background2, objectName: "Author" });
  T(s, "제작일: " + DATE, { x: 0.6, y: 3.65, w: 6, h: 0.35, fontSize: 14, color: C.background2, objectName: "Date" });

  // ---------- 2. TOC ----------
  pres.addSection({ title: "목차" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "목차" });
  s.addText("목차", { placeholder: "title" });
  const toc = [
    ["01", "설립 배경 및 학과 소개", "왜 AI신약학과가 생겼을까요?", C.accent1],
    ["02", "교육과정 소개", "4년 동안 무엇을 배울까요?", C.accent2],
    ["03", "교수진 소개", "누구에게 배울까요?", C.accent5],
    ["04", "진로 안내", "졸업 후 어디로 갈 수 있을까요?", C.accent3],
  ];
  toc.forEach(([n, t, sub, col], i) => {
    const x = 0.6 + (i % 2) * 4.5, y = 1.35 + Math.floor(i / 2) * 1.85;
    card(s, x, y, 4.3, 1.55, C.background2, "TOC card " + n);
    hexNum(s, x + 0.3, y + 0.38, 0.9, col, n, "TOC " + n);
    T(s, t, { x: x + 1.45, y: y + 0.35, w: 2.7, h: 0.45, fontSize: 18, bold: true, color: C.text2, objectName: "TOC title " + n });
    T(s, sub, { x: x + 1.45, y: y + 0.82, w: 2.7, h: 0.4, fontSize: 13, color: C.accent5, objectName: "TOC sub " + n });
  });

  // ---------- 3. Background ----------
  pres.addSection({ title: "학과 소개" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "학과 소개" });
  s.addText("설립 배경 및 학과 소개", { placeholder: "title" });
  card(s, 0.6, 1.25, 3.9, 1.35, C.background2, "Traditional card");
  hexBadge(s, 0.85, 1.5, 0.95, C.accent3, I.clock, "Traditional");
  T(s, "전통적인 신약 개발", { x: 2.0, y: 1.42, w: 2.4, h: 0.4, fontSize: 16, bold: true, color: C.text2 });
  T(s, "막대한 비용이 들고\n10년 이상 긴 시간이 걸려요", { x: 2.0, y: 1.82, w: 2.4, h: 0.65, fontSize: 13 });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: 4.68, y: 1.72, w: 0.64, h: 0.4, fill: { color: C.accent6 }, line: { type: "none" }, objectName: "Arrow" });
  card(s, 5.5, 1.25, 3.9, 1.35, C.background2, "AI card");
  hexBadge(s, 5.75, 1.5, 0.95, C.accent2, I.brain, "AI");
  T(s, "AI(인공지능)의 등장", { x: 6.9, y: 1.42, w: 2.4, h: 0.4, fontSize: 16, bold: true, color: C.text2 });
  T(s, "이 복잡한 과정을 효율적으로\n개선하는 첨단 기술이에요", { x: 6.9, y: 1.82, w: 2.4, h: 0.65, fontSize: 13 });
  card(s, 0.6, 2.85, 8.8, 1.0, C.text2, "Mission box");
  T(s, [
    { text: "AI신약학과는 ", options: { bold: true, color: C.accent1 } },
    { text: "4년 동안 약학 + AI 기술(컴퓨터공학) + 융합 과목을 배우고, 신약 후보물질 발굴 프로젝트와 산업현장실습을 통해 AI 기반 첨단 신약개발 산업을 이끌 전문 인재를 키워요.", options: { color: C.background1 } },
  ], { x: 0.9, y: 2.95, w: 8.2, h: 0.8, fontSize: 14, valign: "middle", objectName: "Mission text" });
  // timeline
  s.addShape(pres.shapes.LINE, { x: 1.0, y: 4.45, w: 8.0, h: 0, line: { color: C.accent6, width: 2 }, objectName: "Timeline" });
  [[1.3, "2024년 5월", "교육부 학과 신설 승인 (모집정원 40명)"], [5.3, "2025년 3월", "AI신약학과 신설·운영 시작"]].forEach(([x, d, t], i) => {
    s.addShape(pres.shapes.OVAL, { x: x, y: 4.33, w: 0.24, h: 0.24, fill: { color: C.accent1 }, line: { color: C.background1, width: 2 }, objectName: "Dot " + i });
    T(s, d, { x: x + 0.4, y: 4.05, w: 3.3, h: 0.3, fontSize: 14, bold: true, color: C.accent2 });
    T(s, t, { x: x + 0.4, y: 4.6, w: 3.4, h: 0.3, fontSize: 13 });
  });

  // ---------- 4. Goals ----------
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "학과 소개" });
  s.addText("교육목표와 전공목표", { placeholder: "title" });
  T(s, "교육목표", { x: 0.6, y: 1.15, w: 3, h: 0.35, fontSize: 16, bold: true, color: C.accent5 });
  const goals = [
    [I.book, C.accent1, "기초·전문지식", "AI를 활용한 혁신 신약 연구를 위한 기초 및 전문지식 교육"],
    [I.industry, C.accent2, "산업 실무", "다양한 관련 분야에 대한 산업 실무 교육"],
    [I.users, C.accent3, "소통과 협업", "실험 및 현장실습을 통한 소통과 협업 능력 교육"],
  ];
  goals.forEach(([img, col, h, d], i) => {
    const x = 0.6 + i * 3.0;
    card(s, x, 1.6, 2.8, 1.75, C.background2, "Goal card " + i);
    hexBadge(s, x + 0.25, 1.8, 0.7, col, img, "Goal " + i);
    T(s, h, { x: x + 1.1, y: 1.88, w: 1.6, h: 0.45, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
    T(s, d, { x: x + 0.25, y: 2.5, w: 2.35, h: 0.75, fontSize: 13 });
  });
  T(s, "전공목표", { x: 0.6, y: 3.55, w: 3, h: 0.35, fontSize: 16, bold: true, color: C.accent5 });
  card(s, 0.6, 3.95, 4.1, 1.05, C.background2, "Major goal 1");
  T(s, [{ text: "1~2학년  ", options: { bold: true, color: C.accent1 } }, { text: "AI를 활용한 신약개발의 기초지식 중심 교육과정" }], { x: 0.85, y: 4.05, w: 3.7, h: 0.85, fontSize: 14, valign: "middle" });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: 4.82, y: 4.3, w: 0.36, h: 0.35, fill: { color: C.accent6 }, line: { type: "none" }, objectName: "Arrow" });
  card(s, 5.3, 3.95, 4.1, 1.05, C.text2, "Major goal 2");
  T(s, [{ text: "3~4학년  ", options: { bold: true, color: C.accent1 } }, { text: "전공기초능력을 바탕으로 심화지식을 쌓는 교육과정", options: { color: C.background1 } }], { x: 5.55, y: 4.05, w: 3.7, h: 0.85, fontSize: 14, valign: "middle" });

  // ---------- 5. Curriculum ----------
  pres.addSection({ title: "교육과정" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "교육과정" });
  s.addText("교육과정 소개", { placeholder: "title" });
  const years = [
    ["1학년", "전공기초 · 7과목", C.accent1, ["AI신약개론", "AI신약 생물학", "AI신약 화학", "AI신약 기초프로그래밍", "기초AI신약실습"], "외 2과목"],
    ["2학년", "전공기초 · 12과목", C.accent2, ["인체구조와 기능", "기초약리학", "AI 머신러닝", "AI딥러닝 기초", "응용AI신약실습"], "외 7과목"],
    ["3학년", "전공선택 · 14과목", C.accent5, ["질병과 약물치료", "화학정보학", "AI딥러닝 심화", "AI기반 합성신약학", "AI신약개발기술윤리"], "외 9과목"],
    ["4학년", "전공선택 · 4과목", C.accent3, ["AI본초학", "AI신약개발실습1", "AI신약개발실습2", "산업현장실습"], ""],
  ];
  years.forEach(([yr, sub, col, list, more], i) => {
    const x = 0.6 + i * 2.25, w = 2.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.2, w, h: 0.75, rectRadius: 0.1, fill: { color: col }, line: { type: "none" }, objectName: yr + " header" });
    T(s, yr, { x, y: 1.23, w, h: 0.38, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
    T(s, sub, { x, y: 1.58, w, h: 0.3, fontSize: 11, color: C.background1, align: "center", valign: "middle" });
    card(s, x, 2.05, w, 2.35, C.background2, yr + " list card");
    const items = list.map((c, j) => ({ text: c, options: { bullet: { indent: 10 }, breakLine: j < list.length - 1 || !!more } }));
    if (more) items.push({ text: more, options: { color: C.accent6, italic: true } });
    T(s, items, { x: x + 0.12, y: 2.15, w: w - 0.2, h: 2.15, fontSize: 12, valign: "top", paraSpaceAfter: 4, objectName: yr + " courses" });
  });
  card(s, 0.6, 4.55, 8.85, 0.5, C.text2, "Total bar");
  T(s, [{ text: "총 37과목 · 105학점", options: { bold: true, color: C.accent1 } }, { text: "    1~2학년 전공기초로 기본을 다지고, 3~4학년 전공선택으로 깊이 있게!", options: { color: C.background1 } }],
    { x: 0.85, y: 4.55, w: 8.4, h: 0.5, fontSize: 13, valign: "middle", objectName: "Total text" });

  // ---------- 6. Faculty ----------
  pres.addSection({ title: "교수진" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "교수진" });
  s.addText("교수진 소개", { placeholder: "title" });
  const profs = [
    ["이용수", "교수", "Loyola University Chicago (박사)", "약학(약물학)", "약408", C.accent1],
    ["강성민", "조교수", "서울대학교 (약학박사)", "물리약학, 구조생물학", "약301", C.accent2],
    ["권은지", "조교수", "서울대학교 (약학박사)", "생화학", "도450", C.accent5],
    ["신현길", "조교수", "연세대학교 (공학박사)", "AI agent 기반 연구 자율화, AI 기반 동물대체시험법 개발, 규제과학을 위한 AX", "도458", C.accent3],
    ["유제혁", "조교수", "고려대학교 (공학박사)", "빅데이터, 머신러닝", "차348", C.accent1],
    ["이진우", "조교수", "충북대학교 (약학박사)", "생약학, 천연물화학", "도447", C.accent2],
  ];
  profs.forEach(([n, pos, deg, field, room, col], i) => {
    const x = 0.6 + (i % 3) * 3.0, y = 1.2 + Math.floor(i / 3) * 2.0;
    card(s, x, y, 2.8, 1.85, C.background2, n + " card");
    s.addShape(pres.shapes.HEXAGON, { x: x + 0.2, y: y + 0.2, w: 0.62, h: 0.55, fill: { color: col }, line: { type: "none" }, objectName: n + " badge" });
    T(s, n.charAt(0), { x: x + 0.2, y: y + 0.2, w: 0.62, h: 0.55, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle" });
    T(s, [{ text: n + " ", options: { fontSize: 17, bold: true, color: C.text2 } }, { text: pos, options: { fontSize: 12, color: C.accent5 } }], { x: x + 0.95, y: y + 0.22, w: 1.75, h: 0.5, valign: "middle" });
    T(s, [
      { text: deg, options: { breakLine: true, color: C.accent5 } },
      { text: field, options: { breakLine: true, bold: true } },
      { text: "연구실 " + room, options: { color: C.accent6 } },
    ], { x: x + 0.2, y: y + 0.85, w: 2.45, h: 0.92, fontSize: field.length > 30 ? 10 : 11.5, valign: "top", paraSpaceAfter: 2, objectName: n + " details" });
  });

  // ---------- 7. Careers ----------
  pres.addSection({ title: "진로" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "진로" });
  s.addText("진로 안내", { placeholder: "title" });
  const bul = (arr) => arr.map((t, j) => ({ text: t, options: { bullet: { indent: 10 }, breakLine: j < arr.length - 1 } }));
  card(s, 0.6, 1.2, 4.6, 3.85, C.background2, "Industry card");
  hexBadge(s, 0.85, 1.4, 0.75, C.accent1, I.pills, "Industry");
  T(s, "산업분야", { x: 1.75, y: 1.45, w: 3, h: 0.55, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
  T(s, bul([
    "국내·외국계 제약회사 (R&D, 의약품 제조·품질관리, 인허가, 제형설계, 임상시험, 공정개발 등)",
    "빅데이터·딥러닝·머신러닝·AI 기반 연구소 및 (벤처)기업",
    "국내외 ICT 기업, 금융 관련 기업",
    "바이오·천연물·합성 및 저분자 화합물 관련 벤처기업·연구소",
    "기능성 화장품 / 건강기능식품 / 동물용 의약품 산업",
    "제약·화장품 산업 영업, 마케팅, 행정 전문 인력",
  ]), { x: 0.85, y: 2.25, w: 4.15, h: 2.7, fontSize: 12, valign: "top", paraSpaceAfter: 5, objectName: "Industry list" });
  const right = [
    [I.landmark, C.accent2, "공공기관", ["식품의약품안전처 등 정부기관"], 0.8],
    [I.micro, C.accent5, "교육 및 연구 분야", ["대학교수 및 연구원", "한국생명공학연구원(KRIBB), 한국과학기술연구원(KIST)", "한국보건의료연구원 등 정부출연연구소"], 1.65],
    [I.scale, C.accent3, "기타 분야", ["지적재산권·특허 관련 업무", "임상시험 수탁기관(CRO)"], 1.1],
  ];
  let ry = 1.2;
  right.forEach(([img, col, h, list, hh], i) => {
    card(s, 5.4, ry, 4.0, hh, C.background2, h + " card");
    hexBadge(s, 5.58, ry + 0.15, 0.5, col, img, h);
    T(s, h, { x: 6.2, y: ry + 0.12, w: 3.1, h: 0.45, fontSize: 15, bold: true, color: C.text2, valign: "middle" });
    if (list.length === 1) T(s, list[0], { x: 6.2, y: ry + 0.47, w: 3.1, h: 0.28, fontSize: 12 });
    else T(s, bul(list), { x: 5.62, y: ry + 0.64, w: 3.68, h: hh - 0.7, fontSize: 11.5, valign: "top", paraSpaceAfter: 2 });
    ry += hh + 0.15;
  });

  // ---------- 8. Thanks ----------
  pres.addSection({ title: "마무리" });
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "마무리" });
  molecule(s);
  s.addText("감사합니다", { placeholder: "title" });
  T(s, "궁금한 점은 언제든 문의해 주세요", { x: 0.6, y: 2.85, w: 6, h: 0.35, fontSize: 14, color: C.background2 });
  s.addImage({ data: I.phone, x: 0.6, y: 3.48, w: 0.3, h: 0.3, objectName: "Phone icon" });
  T(s, "02-901-8727", { x: 1.05, y: 3.43, w: 5, h: 0.4, fontSize: 18, bold: true, color: C.background1, valign: "middle" });
  s.addImage({ data: I.mail, x: 0.6, y: 4.0, w: 0.3, h: 0.3, objectName: "Mail icon" });
  T(s, "이메일 : aipharm@duksung.ac.kr", { x: 1.05, y: 3.95, w: 5.5, h: 0.4, fontSize: 18, bold: true, color: C.background1, valign: "middle" });

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
