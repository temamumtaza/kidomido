import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const APP_ROOT = "/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm";
const OUT_DIR = __dirname;
const TMP_DIR = path.join(OUT_DIR, ".tmp-html");

const CHROME_BIN =
  process.env.CHROME_HEADLESS_BIN ||
  "/Users/temamumtaza/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.88/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const WIDTH = 1080;
const HEIGHT = 1350;

const LOGO_URL = `file://${path.join(APP_ROOT, "public", "brand", "logo-mark.svg")}`;
const BOWL_URL = `file://${path.join(APP_ROOT, "public", "brand", "illo-bowl.svg")}`;
const HEART_URL = `file://${path.join(APP_ROOT, "public", "brand", "illo-heart.svg")}`;
const FREDOKA_URL = `file://${path.join(APP_ROOT, "public", "fonts", "Fredoka.woff2")}`;

function buildPoppinsFontFaces() {
  const cssDir = path.join(APP_ROOT, ".next", "static", "css");
  const mediaDir = path.join(APP_ROOT, ".next", "static", "media");
  if (!fs.existsSync(cssDir) || !fs.existsSync(mediaDir)) return "";

  const cssFiles = fs.readdirSync(cssDir).filter((f) => f.endsWith(".css"));
  const rules = new Set();
  const faceRegex = /@font-face\{[^}]*font-family:Poppins[^}]*\}/g;

  for (const file of cssFiles) {
    const content = fs.readFileSync(path.join(cssDir, file), "utf8");
    const matches = content.match(faceRegex);
    if (!matches) continue;
    for (const rule of matches) {
      const rewritten = rule.replace(
        /url\(\/_next\/static\/media\/([^)]+)\)/g,
        (_, assetName) => {
          const assetPath = path.join(mediaDir, assetName);
          return fs.existsSync(assetPath)
            ? `url('file://${assetPath}')`
            : `url('/_next/static/media/${assetName}')`;
        }
      );
      rules.add(rewritten);
    }
  }
  return Array.from(rules).join("\n");
}

const POPPINS_CSS = buildPoppinsFontFaces();

const ICONS = {
  x: `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  bookmark: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  send: `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>`,
  shieldCheck: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
};

function dotGridSvg(color, cols, rows, gap = 28, r = 4.5) {
  let circles = "";
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      circles += `<circle cx="${i * gap + r}" cy="${j * gap + r}" r="${r}" fill="${color}"/>`;
    }
  }
  return `<svg width="${cols * gap}" height="${rows * gap}" viewBox="0 0 ${cols * gap} ${rows * gap}" xmlns="http://www.w3.org/2000/svg">${circles}</svg>`;
}

const BASE_CSS = `
@font-face {
  font-family: "Fredoka";
  src: url("${FREDOKA_URL}") format("woff2");
  font-weight: 300 700;
  font-style: normal;
  font-display: block;
}
${POPPINS_CSS}

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: ${WIDTH}px;
  height: ${HEIGHT}px;
  overflow: hidden;
  font-family: "Poppins", system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}

.canvas {
  position: relative;
  width: ${WIDTH}px;
  height: ${HEIGHT}px;
  overflow: hidden;
}

.display {
  font-family: "Fredoka", system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
}

.lockup {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}
.lockup img {
  width: 58px;
  height: 58px;
  display: block;
}
.lockup-text {
  line-height: 1;
}
.lockup-name {
  font-family: "Fredoka", system-ui, sans-serif;
  font-weight: 600;
  font-size: 31px;
  color: #FFFFFF;
}
.lockup-tag {
  font-family: "Fredoka", system-ui, sans-serif;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.22em;
  margin-top: 5px;
}

.footer {
  position: absolute;
  bottom: 54px;
  left: 78px;
  right: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 10;
}
.footer-handle {
  font-family: "Fredoka", system-ui, sans-serif;
  font-weight: 600;
  font-size: 26px;
  color: rgba(255, 255, 255, 0.68);
}
.footer-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.footer-count {
  font-family: "Fredoka", system-ui, sans-serif;
  font-weight: 600;
  font-size: 25px;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.48);
}
.footer-swipe {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: "Fredoka", system-ui, sans-serif;
  font-weight: 600;
  font-size: 25px;
  color: #FF5757;
}
`;

function wrapHtml(bodyHtml, extraCss = "") {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<style>${BASE_CSS}\n${extraCss}</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

function renderCover() {
  const total = 5;
  return wrapHtml(`
  <div class="canvas" style="background: #0F1A30;">
    <!-- Ambient depth layers -->
    <div style="position:absolute; width:680px; height:680px; border-radius:50%; background:radial-gradient(circle, rgba(255,87,87,0.16), rgba(255,87,87,0) 68%); top:-180px; right:-160px;"></div>
    <div style="position:absolute; width:620px; height:620px; border-radius:50%; background:radial-gradient(circle, rgba(18,151,122,0.14), rgba(18,151,122,0) 68%); bottom:-140px; left:-160px;"></div>
    <div style="position:absolute; left:78px; bottom:276px; opacity:0.20;">
      ${dotGridSvg("#5B6B8F", 8, 4, 28, 4)}
    </div>
    <div class="display" style="position:absolute; top:110px; right:30px; font-weight:700; font-size:580px; color:rgba(255,87,87,0.09); line-height:0.85; user-select:none;">!</div>

    <!-- Top header -->
    <div style="position:absolute; top:72px; left:78px; right:78px; display:flex; align-items:center; justify-content:space-between; z-index:5;">
      <div class="lockup">
        <img src="${LOGO_URL}" alt="Kidomido" />
        <div class="lockup-text">
          <div class="lockup-name">Kidomido</div>
          <div class="lockup-tag" style="color:#12977A;">KELAS PARENTING</div>
        </div>
      </div>
      <div class="display" style="border:2px solid #FF5757; background:rgba(255,87,87,0.10); color:#FF5757; font-weight:600; font-size:23px; letter-spacing:0.1em; padding:11px 24px; border-radius:999px;">
        BACA DULU, BUN
      </div>
    </div>

    <!-- Hero Typography -->
    <div style="position:absolute; top:275px; left:78px; right:78px; z-index:5;">
      <div class="display" style="font-weight:700; font-size:102px; color:#FFFFFF; line-height:1.03; letter-spacing:-0.015em;">
        3 jebakan niat baik yang bikin GTM makin <span style="color:#FF5757;">awet</span>
      </div>
      <div style="font-size:37px; font-weight:400; color:rgba(255,255,255,0.74); line-height:1.48; margin-top:42px; max-width:740px;">
        Sering terjadi tanpa sadar di meja makan — ini penjelasan sainsnya dan ganti tenangnya.
      </div>
    </div>

    <!-- Trust pill bottom-left + Official Spot Illustration bottom-right -->
    <div style="position:absolute; left:78px; bottom:185px; z-index:5; display:flex; flex-direction:column; gap:18px; align-items:flex-start;">
      <div style="display:inline-flex; align-items:center; gap:12px; background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.14); padding:14px 24px; border-radius:999px; color:#D5F1E8; font-size:23px; font-weight:500;">
        <span style="color:#12977A; display:inline-flex;">${ICONS.shieldCheck}</span>
        <span>Merujuk WHO · IDAI · ESPGHAN</span>
      </div>
    </div>

    <img src="${BOWL_URL}" alt="" style="position:absolute; right:66px; bottom:158px; width:310px; height:310px; z-index:4;" />

    <!-- Divider line subtle -->
    <div style="position:absolute; left:78px; right:78px; bottom:120px; height:1px; background:rgba(255,255,255,0.10);"></div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-handle">@kidomido</div>
      <div class="footer-right">
        <span class="footer-count">1 / ${total}</span>
        <span class="footer-swipe">Geser ${ICONS.arrowRight}</span>
      </div>
    </div>
  </div>
  `);
}

function renderTrapSlide({ slideNum, trapNum, title, bodyHtml, calmAlt, source }) {
  const total = 5;
  return wrapHtml(`
  <div class="canvas" style="background: #0F1A30;">
    <!-- Ambient depth layers (kept away from top-left numeral so paint-order mask matches bg seamlessly) -->
    <div style="position:absolute; width:560px; height:560px; border-radius:50%; background:radial-gradient(circle, rgba(255,87,87,0.11), rgba(255,87,87,0) 70%); top:-120px; right:-120px;"></div>
    <div style="position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle, rgba(18,151,122,0.13), rgba(18,151,122,0) 70%); bottom:-140px; right:-120px;"></div>
    <div style="position:absolute; right:78px; top:146px; opacity:0.20;">
      ${dotGridSvg("#5B6B8F", 6, 6, 26, 4)}
    </div>

    <!-- Top-right pillar tag -->
    <div style="position:absolute; top:76px; right:78px; z-index:5;">
      <div class="display" style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); color:rgba(255,255,255,0.68); font-weight:600; font-size:21px; letter-spacing:0.12em; padding:10px 22px; border-radius:999px;">
        SAINS TENANG · ANTI-GTM
      </div>
    </div>

    <!-- Giant outlined numeral (paint-order masks variable-font internal stem overlaps cleanly) -->
    <div class="display" style="position:absolute; top:56px; left:64px; font-weight:700; font-size:350px; color:#0F1A30; -webkit-text-stroke:5px rgba(255,87,87,0.48); paint-order:stroke fill; line-height:0.92; user-select:none;">
      ${trapNum}
    </div>

    <!-- Main Editorial Content -->
    <div style="position:absolute; top:414px; left:78px; right:78px; z-index:5;">
      <div style="display:inline-flex; align-items:center; gap:16px; margin-bottom:26px;">
        <span style="width:58px; height:58px; border-radius:16px; background:rgba(255,87,87,0.16); color:#FF5757; display:inline-flex; align-items:center; justify-content:center;">
          ${ICONS.x}
        </span>
        <span class="display" style="font-weight:600; font-size:28px; letter-spacing:0.11em; text-transform:uppercase; color:#FF5757;">
          JEBAKAN ${trapNum}
        </span>
      </div>

      <div class="display" style="font-weight:700; font-size:74px; color:#FFFFFF; line-height:1.06; letter-spacing:-0.01em;">
        ${title}
      </div>

      <div style="font-size:36px; font-weight:400; color:rgba(255,255,255,0.78); line-height:1.52; margin-top:30px;">
        ${bodyHtml}
      </div>

      <!-- Teal Calm Alternative Card (NO left-border stripe, rounded + circular chip) -->
      <div style="margin-top:46px; background:rgba(18,151,122,0.14); border:1.5px solid rgba(18,151,122,0.42); border-radius:24px; padding:28px 30px; display:flex; align-items:flex-start; gap:22px;">
        <div style="width:52px; height:52px; border-radius:999px; background:#12977A; color:#FFFFFF; display:flex; align-items:center; justify-content:center; flex:none; margin-top:4px;">
          ${ICONS.check}
        </div>
        <div>
          <div class="display" style="font-weight:600; font-size:21px; letter-spacing:0.1em; color:#6EE7C7; text-transform:uppercase; margin-bottom:8px;">
            Ganti tenangnya
          </div>
          <div style="font-size:29px; font-weight:500; color:#FFFFFF; line-height:1.44;">
            ${calmAlt}
          </div>
        </div>
      </div>
    </div>

    <!-- Verified Micro Source Line -->
    <div style="position:absolute; left:78px; right:78px; bottom:146px; font-size:22px; font-weight:400; color:rgba(255,255,255,0.48); z-index:5;">
      Sumber: ${source}
    </div>

    <!-- Divider line subtle -->
    <div style="position:absolute; left:78px; right:78px; bottom:120px; height:1px; background:rgba(255,255,255,0.10);"></div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-handle">@kidomido</div>
      <div class="footer-right">
        <span class="footer-count">${slideNum} / ${total}</span>
        <span class="footer-swipe">${ICONS.arrowRight}</span>
      </div>
    </div>
  </div>
  `);
}

function renderCtaSlide() {
  const total = 5;
  const confetti = [
    { x: 96, y: 215, s: 24, r: 16, c: "#FCBF10", round: false },
    { x: 942, y: 205, s: 22, r: -14, c: "#FF5757", round: false },
    { x: 118, y: 830, s: 20, r: 0, c: "#1A2744", round: true },
    { x: 938, y: 780, s: 26, r: 22, c: "#FCBF10", round: false },
    { x: 865, y: 1090, s: 18, r: 0, c: "rgba(255,255,255,0.45)", round: true },
    { x: 170, y: 1110, s: 20, r: -18, c: "#FF5757", round: false },
  ];
  const confettiHtml = confetti
    .map(
      (p) =>
        `<div style="position:absolute; left:${p.x}px; top:${p.y}px; width:${p.s}px; height:${p.s}px; background:${p.c}; border-radius:${p.round ? "50%" : "6px"}; transform:rotate(${p.r}deg);"></div>`
    )
    .join("\n");

  return wrapHtml(`
  <div class="canvas" style="background: #12977A;">
    <!-- Ambient depth layers -->
    <div style="position:absolute; width:760px; height:760px; border-radius:50%; background:radial-gradient(circle, rgba(255,255,255,0.14), rgba(255,255,255,0) 68%); top:-180px; left:50%; transform:translateX(-50%);"></div>
    <div style="position:absolute; width:700px; height:700px; border-radius:50%; background:radial-gradient(circle, rgba(15,26,48,0.22), rgba(15,26,48,0) 68%); bottom:-260px; left:50%; transform:translateX(-50%);"></div>
    <div style="position:absolute; left:74px; top:260px; opacity:0.14;">
      ${dotGridSvg("#FFFFFF", 5, 7, 26, 4)}
    </div>
    ${confettiHtml}

    <!-- Top header -->
    <div style="position:absolute; top:72px; left:78px; right:78px; display:flex; align-items:center; justify-content:space-between; z-index:5;">
      <div class="lockup">
        <img src="${LOGO_URL}" alt="Kidomido" />
        <div class="lockup-text">
          <div class="lockup-name">Kidomido</div>
          <div class="lockup-tag" style="color:#D5F1E8;">KELAS PARENTING</div>
        </div>
      </div>
      <div class="display" style="background:rgba(15,26,48,0.22); color:#FFFFFF; font-weight:600; font-size:21px; letter-spacing:0.11em; padding:10px 22px; border-radius:999px;">
        KURSUS ANTI-GTM
      </div>
    </div>

    <!-- Center message -->
    <div style="position:absolute; top:224px; left:78px; right:78px; text-align:center; z-index:5;">
      <div class="display" style="font-weight:700; font-size:76px; color:#FFFFFF; line-height:1.09; letter-spacing:-0.01em;">
        Tenang, Bunda dan Ayah.<br/>Kebiasaan bisa ditata<br/>ulang pelan-pelan.
      </div>
      <div style="font-size:32px; font-weight:400; color:rgba(255,255,255,0.92); line-height:1.52; margin:34px auto 0; max-width:910px;">
        Pelajari langkah penggantinya — dari akar medis<br/>hingga aturan makan harian — di <strong style="font-weight:600; color:#FFFFFF; white-space:nowrap;">Kursus Anti-GTM</strong>.
      </div>
    </div>

    <!-- Spot illustration centered -->
    <img src="${HEART_URL}" alt="" style="position:absolute; left:50%; transform:translateX(-50%); top:658px; width:272px; height:272px; z-index:5;" />

    <!-- Action Pills -->
    <div style="position:absolute; left:78px; right:78px; bottom:168px; display:flex; flex-direction:column; align-items:center; gap:22px; z-index:5;">
      <div style="display:flex; align-items:center; justify-content:center; gap:20px;">
        <div class="display" style="display:inline-flex; align-items:center; gap:12px; background:#FFFFFF; color:#1A2744; font-weight:600; font-size:28px; padding:18px 34px; border-radius:999px; box-shadow:0 10px 24px rgba(15,26,48,0.14);">
          ${ICONS.bookmark} Simpan
        </div>
        <div class="display" style="display:inline-flex; align-items:center; gap:12px; background:#FFFFFF; color:#1A2744; font-weight:600; font-size:28px; padding:18px 34px; border-radius:999px; box-shadow:0 10px 24px rgba(15,26,48,0.14);">
          ${ICONS.send} Kirim ke Pasangan
        </div>
      </div>

      <div class="display" style="display:inline-flex; align-items:center; gap:14px; background:#1A2744; color:#FFFFFF; font-weight:600; font-size:32px; padding:22px 46px; border-radius:999px; box-shadow:0 14px 32px rgba(15,26,48,0.28);">
        Coba Preview Gratis di Bio ${ICONS.arrowRight}
      </div>
    </div>

    <!-- Divider subtle -->
    <div style="position:absolute; left:78px; right:78px; bottom:120px; height:1px; background:rgba(255,255,255,0.20);"></div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-handle" style="color:rgba(255,255,255,0.90);">@kidomido</div>
      <div class="footer-right">
        <span class="footer-count" style="color:rgba(255,255,255,0.75);">5 / ${total}</span>
      </div>
    </div>
  </div>
  `);
}

const SLIDES = [
  {
    filename: "slide-01-cover.png",
    html: renderCover(),
  },
  {
    filename: "slide-02-jebakan-01.png",
    html: renderTrapSlide({
      slideNum: 2,
      trapNum: "01",
      title: "Suap paksa sampai<br/>mangkuk habis",
      bodyHtml:
        `Studi pada batita menunjukkan memaksa makan berjalan seiring dengan <em>picky eating</em> dan <strong style="color:#FFFFFF; font-weight:600;">tidak terbukti menaikkan berat badan</strong>.`,
      calmAlt:
        "Tawarkan makanan tanpa memaksa, dan hargai sinyal cukup dari si kecil.",
      source: "Lumeng et al. (2018); WHO Guideline (2023)",
    }),
  },
  {
    filename: "slide-03-jebakan-02.png",
    html: renderTrapSlide({
      slideNum: 3,
      trapNum: "02",
      title: "Makan sambil nonton layar",
      bodyHtml:
        `Layar mengalihkan perhatian dari rasa dan sinyal kenyang (<em>mindless eating</em>). Tinjauan <strong style="color:#FFFFFF; font-weight:600; white-space:nowrap;">13 studi (n = 61.674)</strong> mencatat kualitas asupan turun saat TV menyala di meja makan.`,
      calmAlt:
        "Matikan TV dan gawai, jadikan meja makan zona bebas layar bersama keluarga.",
      source: "Avery et al. (2017); Calcaterra et al. (2026); IDAI (2015)",
    }),
  },
  {
    filename: "slide-04-jebakan-03.png",
    html: renderTrapSlide({
      slideNum: 4,
      trapNum: "03",
      title: "Menutup porsi dengan<br/>susu berlebih",
      bodyHtml:
        `Untuk batita <strong style="color:#FFFFFF; font-weight:600; white-space:nowrap;">usia ≥ 12 bulan</strong>, batas susu harian IDAI adalah <strong style="color:#FCBF10; font-weight:600; white-space:nowrap;">500–600 mL/hari</strong> (ESPGHAN &lt; 500 mL). Kelebihan susu menekan rasa lapar terhadap makanan padat.`,
      calmAlt:
        "Utamakan makanan padat dulu, lalu atur jadwal susu terpisah di luar jam makan.",
      source: "IDAI (2015); ESPGHAN (2014) · Khusus batita ≥ 12 bulan",
    }),
  },
  {
    filename: "slide-05-cta.png",
    html: renderCtaSlide(),
  },
];

fs.mkdirSync(TMP_DIR, { recursive: true });

for (const slide of SLIDES) {
  const htmlPath = path.join(TMP_DIR, slide.filename.replace(".png", ".html"));
  const pngPath = path.join(OUT_DIR, slide.filename);
  fs.writeFileSync(htmlPath, slide.html, "utf8");

  execFileSync(
    CHROME_BIN,
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${WIDTH},${HEIGHT}`,
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" }
  );
  console.log(`Rendered: ${slide.filename}`);
}

fs.rmSync(TMP_DIR, { recursive: true, force: true });
console.log("Done rendering 5 slides at 1080x1350.");
