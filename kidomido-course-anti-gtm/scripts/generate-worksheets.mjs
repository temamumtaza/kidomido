import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const CHROME_BIN =
  process.env.CHROME_HEADLESS_BIN ||
  "/Users/temamumtaza/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.88/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const LOGO_URL = `file://${path.join(ROOT, "public", "brand", "logo-mark.svg")}`;
const FREDOKA_URL = `file://${path.join(ROOT, "public", "fonts", "Fredoka.woff2")}`;
const OUT_DIR = path.join(ROOT, "private-downloads");

/**
 * Optionally extract locally cached Poppins @font-face declarations from .next
 * so headless PDF rendering uses real Poppins offline when Next build exists.
 */
function buildPoppinsFontFaces() {
  const cssDir = path.join(ROOT, ".next", "static", "css");
  const mediaDir = path.join(ROOT, ".next", "static", "media");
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

/* Crisp Lucide-style inline SVG icons (stroke 2, zero emoji) */
const ICONS = {
  notebook: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/></svg>`,
  shieldAlert: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
  stethoscope: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  utensils: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
  clipboard: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`,
  trendingDown: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>`,
  info: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
};

const BASE_CSS = `
@font-face {
  font-family: "Fredoka";
  src: url("${FREDOKA_URL}") format("woff2");
  font-weight: 300 700;
  font-style: normal;
  font-display: block;
}
${POPPINS_CSS}

:root {
  --navy: #1A2744;
  --navy-900: #0F1A30;
  --fg2: #4A546B;
  --fg3: #7A849A;
  --teal: #12977A;
  --teal-700: #0E7C64;
  --teal-100: #D5F1E8;
  --coral: #FF5757;
  --coral-700: #E5483F;
  --coral-100: #FFE4E0;
  --yellow: #FCBF10;
  --yellow-700: #8A5F00;
  --yellow-100: #FFF2C7;
  --slate: #5B6B8F;
  --slate-700: #45557A;
  --slate-100: #E8EBF2;
  --danger: #D93B3B;
  --danger-700: #B82B2B;
  --danger-100: #FDECEC;
  --bg: #F6F7F4;
  --surface-alt: #F1F0EA;
  --border: #E2DFD5;
  --border-soft: #EFEEE8;
}

@page {
  size: A4 portrait;
  margin: 0;
}

* {
  box-sizing: border-box;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}

html, body {
  margin: 0;
  padding: 0;
  background: #FFFFFF;
  color: var(--navy);
  font-family: "Poppins", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 9.2px;
  line-height: 1.42;
}

.font-display {
  font-family: "Fredoka", ui-rounded, system-ui, sans-serif;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

.sheet {
  width: 210mm;
  height: 296.6mm;
  padding: 9.5mm 11.5mm 8.5mm 11.5mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #FFFFFF;
  overflow: hidden;
  page-break-after: always;
  break-after: page;
}

.sheet:last-child {
  page-break-after: auto;
  break-after: auto;
}

.sheet-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

/* Header Lockup */
.doc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 8px 12px;
}

.doc-header-compact {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1.5px solid var(--border);
  padding-bottom: 6px;
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.brand-logo {
  width: 28px;
  height: 28px;
  display: block;
}

.brand-wordmark {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.brand-name {
  font-family: "Fredoka", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: var(--navy);
  letter-spacing: -0.01em;
}

.brand-sub {
  font-family: "Fredoka", sans-serif;
  font-size: 6.8px;
  font-weight: 600;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: var(--slate);
  margin-top: 2px;
}

.header-title-wrap {
  flex: 1;
  text-align: right;
}

.eyebrow-pill {
  display: inline-block;
  font-family: "Fredoka", sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 2.5px 9px;
  border-radius: 999px;
  margin-bottom: 3px;
}

.pill-teal { background: var(--teal-100); color: var(--teal-700); }
.pill-slate { background: var(--slate-100); color: var(--slate-700); }
.pill-yellow { background: var(--yellow-100); color: var(--yellow-700); }
.pill-coral { background: var(--coral-100); color: var(--coral-700); }
.pill-danger { background: var(--danger-100); color: var(--danger-700); }
.pill-navy { background: var(--navy); color: var(--yellow); }

.doc-title {
  font-family: "Fredoka", sans-serif;
  font-size: 16.5px;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.15;
  margin: 0;
}

.doc-subtitle {
  font-size: 8.4px;
  color: var(--fg2);
  margin: 2px 0 0 0;
}

/* Meta / Fill-in strip */
.meta-strip {
  display: grid;
  gap: 8px;
  background: #FFFFFF;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 6px 10px;
}

.meta-field {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-size: 8.5px;
  color: var(--fg2);
}

.meta-field strong {
  color: var(--navy);
  font-weight: 600;
  white-space: nowrap;
}

.fill-line {
  flex: 1;
  border-bottom: 1px dashed #B9C0D1;
  min-width: 30px;
  height: 11px;
}

/* Cards without left-border stripe */
.card {
  background: #FFFFFF;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 8px 10px;
}

.card-tinted-bg {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 8px 10px;
}

.card-crimson {
  background: var(--danger-100);
  border: 1.4px solid rgba(217, 59, 59, 0.45);
  border-radius: 13px;
  padding: 9px 11px;
}

.card-teal {
  background: #F4FBF8;
  border: 1.3px solid rgba(18, 151, 122, 0.45);
  border-radius: 12px;
  padding: 8px 10px;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 5px;
}

.icon-chip {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.chip-teal { background: var(--teal-100); color: var(--teal-700); }
.chip-slate { background: var(--slate-100); color: var(--slate-700); }
.chip-yellow { background: var(--yellow-100); color: var(--yellow-700); }
.chip-coral { background: var(--coral-100); color: var(--coral-700); }
.chip-danger { background: var(--danger-100); color: var(--danger-700); }
.chip-danger-solid { background: var(--danger); color: #FFFFFF; }
.chip-teal-solid { background: var(--teal); color: #FFFFFF; }

.card-title {
  font-family: "Fredoka", sans-serif;
  font-size: 11.2px;
  font-weight: 700;
  color: var(--navy);
  margin: 0;
  line-height: 1.2;
}

.card-kicker {
  font-family: "Fredoka", sans-serif;
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  display: block;
}

/* Checkboxes & Writing Lines */
.chk {
  display: inline-block;
  width: 10.5px;
  height: 10.5px;
  border: 1.3px solid var(--slate);
  border-radius: 2.5px;
  background: #FFFFFF;
  flex-shrink: 0;
  margin-top: 1.5px;
}

.chk-danger {
  border-color: var(--danger);
}

.chk-teal {
  border-color: var(--teal-700);
}

.check-list {
  display: flex;
  flex-direction: column;
  gap: 4.5px;
}

.check-item {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 8.5px;
  color: var(--navy);
  line-height: 1.35;
}

.write-row {
  border-bottom: 1px dashed #C2C8D6;
  height: 15px;
  width: 100%;
}

/* Tables */
table.km-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  font-size: 8px;
}

table.km-table th {
  background: var(--navy);
  color: #FFFFFF;
  font-family: "Fredoka", sans-serif;
  font-weight: 600;
  text-align: left;
  padding: 4.5px 6px;
  font-size: 8px;
  line-height: 1.2;
}

table.km-table td {
  padding: 4px 6px;
  border-top: 1px solid var(--border-soft);
  border-right: 1px solid var(--border-soft);
  vertical-align: middle;
  color: var(--navy);
}

table.km-table td:last-child {
  border-right: none;
}

table.km-table tbody tr:nth-child(even) {
  background: #FAFBF9;
}

/* Footer */
.doc-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-top: 1px solid var(--border);
  padding-top: 5px;
  font-size: 7.4px;
  color: var(--fg3);
  margin-top: 4px;
}

.doc-footer strong {
  color: var(--slate-700);
  font-weight: 600;
}
`;

function wrapDocument(title, extraCss, sheetsHtml) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
${BASE_CSS}
${extraCss}
  </style>
</head>
<body>
${sheetsHtml}
</body>
</html>`;
}

function renderHeader({ pillText, pillClass = "pill-teal", title, subtitle }) {
  return `
  <header class="doc-header">
    <div class="brand-lockup">
      <img src="${LOGO_URL}" alt="Logo Kidomido" class="brand-logo" />
      <div class="brand-wordmark">
        <span class="brand-name">Kidomido</span>
        <span class="brand-sub">TEMAN PARENTING</span>
      </div>
    </div>
    <div class="header-title-wrap">
      <span class="eyebrow-pill ${pillClass}">${pillText}</span>
      <h1 class="doc-title">${title}</h1>
      <p class="doc-subtitle">${subtitle}</p>
    </div>
  </header>`;
}

function renderCompactHeader(badge, title, pageInfo) {
  return `
  <header class="doc-header-compact">
    <div class="brand-lockup">
      <img src="${LOGO_URL}" alt="Logo Kidomido" class="brand-logo" style="width:22px;height:22px;" />
      <div class="brand-wordmark">
        <span class="brand-name" style="font-size:13px;">Kidomido</span>
        <span class="brand-sub" style="font-size:6px;">ANTI-GTM COURSE</span>
      </div>
    </div>
    <div style="text-align:right;">
      <span class="eyebrow-pill pill-slate" style="margin-bottom:1px;">${badge}</span>
      <div class="font-display" style="font-size:12px;font-weight:700;color:var(--navy);">${title} · <span style="color:var(--teal-700);">${pageInfo}</span></div>
    </div>
  </header>`;
}

function renderFooter(leftNote, pageNum, totalPages) {
  return `
  <footer class="doc-footer">
    <span><strong>Kidomido Anti-GTM Course</strong> · ${leftNote}</span>
    <span class="tabular">Halaman ${pageNum} dari ${totalPages}</span>
  </footer>`;
}

/* ============================================================================
 * 1. FOOD JOURNAL 7 HARI (food-journal-7-hari.pdf)
 * ============================================================================ */
function buildFoodJournalHtml() {
  const extraCss = `
  .mbsfs-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 5px;
  }
  .mbsfs-card {
    border: 1px solid var(--border);
    border-radius: 9px;
    padding: 4.5px 5px;
    background: #FFFFFF;
    text-align: center;
  }
  .mbsfs-card svg {
    width: 68px;
    height: 36px;
    display: block;
    margin: 0 auto 2px auto;
  }
  .mbsfs-num {
    font-family: "Fredoka", sans-serif;
    font-size: 9px;
    font-weight: 700;
    color: var(--navy);
  }
  .mbsfs-tag {
    display: inline-block;
    font-family: "Fredoka", sans-serif;
    font-size: 7px;
    font-weight: 600;
    padding: 1px 5px;
    border-radius: 999px;
    margin: 1px 0;
  }
  .mbsfs-desc {
    font-size: 7px;
    color: var(--fg2);
    line-height: 1.25;
  }
  .day-box {
    border: 1px solid var(--border);
    border-radius: 10px;
    overflow: hidden;
    background: #FFFFFF;
  }
  .day-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--slate-100);
    padding: 3.5px 8px;
    border-bottom: 1px solid var(--border);
    font-size: 8px;
  }
  .day-head-title {
    font-family: "Fredoka", sans-serif;
    font-weight: 700;
    font-size: 9.5px;
    color: var(--navy);
  }
  .day-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.6px;
  }
  .day-table th {
    background: var(--navy);
    color: #FFFFFF;
    font-family: "Fredoka", sans-serif;
    font-weight: 600;
    padding: 3px 4px;
    text-align: left;
    font-size: 7.4px;
  }
  .day-table td {
    border-top: 1px solid var(--border-soft);
    border-right: 1px solid var(--border-soft);
    padding: 2.5px 4px;
    height: 19px;
    vertical-align: middle;
    color: var(--fg2);
  }
  .day-table td:last-child {
    border-right: none;
  }
  .mini-choice {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-size: 7px;
    color: var(--fg3);
    margin-right: 3px;
  }
  .mini-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    border: 1px solid #9AA3B5;
    border-radius: 1.5px;
  }
  `;

  const stoolTiers = [
    {
      type: 1,
      title: "Tipe 1 · Butiran Keras",
      tag: "Konstipasi",
      tagStyle: "background:#FDECEC;color:#B82B2B;",
      desc: "Kerikil/kacang terpisah, keras & sulit keluar.",
      svg: `<svg viewBox="0 0 120 66" role="img" aria-label="mBSFS-C Tipe 1">
        <rect x="2" y="2" width="116" height="62" rx="12" fill="#F6F7F4"/>
        <g fill="#5B6B8F">
          <circle cx="30" cy="26" r="8.5"/><circle cx="54" cy="21" r="7.5"/>
          <circle cx="80" cy="26" r="8.5"/><circle cx="42" cy="44" r="7.5"/>
          <circle cx="70" cy="46" r="8.5"/><circle cx="94" cy="40" r="6.5"/>
        </g>
      </svg>`,
    },
    {
      type: 2,
      title: "Tipe 2 · Lonjong Padat",
      tag: "Agak Keras",
      tagStyle: "background:#FFF2C7;color:#8A5F00;",
      desc: "Bentuk sosis berbenjol menggumpal keras.",
      svg: `<svg viewBox="0 0 120 66" role="img" aria-label="mBSFS-C Tipe 2">
        <rect x="2" y="2" width="116" height="62" rx="12" fill="#F6F7F4"/>
        <g fill="#5B6B8F">
          <circle cx="28" cy="34" r="11"/><circle cx="46" cy="31" r="12"/>
          <circle cx="64" cy="35" r="11"/><circle cx="82" cy="32" r="12"/>
          <circle cx="96" cy="35" r="9.5"/>
        </g>
      </svg>`,
    },
    {
      type: 3,
      title: "Tipe 3 · Halus Lembut",
      tag: "Ideal",
      tagStyle: "background:#D5F1E8;color:#0E7C64;",
      desc: "Seperti sosis halus, keluar nyaman tanpa mengejan.",
      svg: `<svg viewBox="0 0 120 66" role="img" aria-label="mBSFS-C Tipe 3">
        <rect x="2" y="2" width="116" height="62" rx="12" fill="#F6F7F4"/>
        <path d="M22 38 C 38 20, 78 48, 98 30" fill="none" stroke="#12977A" stroke-width="16" stroke-linecap="round"/>
      </svg>`,
    },
    {
      type: 4,
      title: "Tipe 4 · Sangat Lembek",
      tag: "Lembek",
      tagStyle: "background:#E8EBF2;color:#45557A;",
      desc: "Potongan lunak tepi tak tegas, pantau frekuensi.",
      svg: `<svg viewBox="0 0 120 66" role="img" aria-label="mBSFS-C Tipe 4">
        <rect x="2" y="2" width="116" height="62" rx="12" fill="#F6F7F4"/>
        <g fill="#5B6B8F" opacity="0.85">
          <ellipse cx="36" cy="34" rx="16" ry="10"/><ellipse cx="66" cy="30" rx="14" ry="9.5"/>
          <ellipse cx="86" cy="40" rx="13" ry="8.5"/>
        </g>
      </svg>`,
    },
    {
      type: 5,
      title: "Tipe 5 · Cair / Berair",
      tag: "Cenderung Diare",
      tagStyle: "background:#FDECEC;color:#B82B2B;",
      desc: "Sepenuhnya cair tanpa ampas padat. Pantau hidrasi.",
      svg: `<svg viewBox="0 0 120 66" role="img" aria-label="mBSFS-C Tipe 5">
        <rect x="2" y="2" width="116" height="62" rx="12" fill="#F6F7F4"/>
        <path d="M18 40 Q 40 26 62 38 T 104 36 Q 92 52 60 50 T 18 40 Z" fill="#D93B3B" opacity="0.78"/>
      </svg>`,
    },
  ];

  function renderDayBlock(dayNum, rowHeightPx = 19) {
    const sessions = ["Pagi", "Selingan 1 / Susu", "Siang", "Selingan 2 / Sore", "Malam / Susu"];
    const rowsHtml = sessions
      .map(
        (sesi) => `
      <tr>
        <td style="width:11%;height:${rowHeightPx}px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp;&nbsp;&nbsp;&nbsp;</td>
        <td style="width:12%;color:var(--navy);font-weight:500;">${sesi}</td>
        <td style="width:8.5%;text-align:center;">___ mnt</td>
        <td style="width:24%;"></td>
        <td style="width:9.5%;white-space:nowrap;">
          <span class="mini-choice"><span class="mini-dot"></span>¼</span>
          <span class="mini-choice"><span class="mini-dot"></span>½</span>
          <span class="mini-choice"><span class="mini-dot"></span>1</span>
        </td>
        <td style="width:7.5%;text-align:right;color:var(--fg3);">____ mL</td>
        <td style="width:8%;text-align:center;color:var(--fg3);">1 2 3 4 5</td>
        <td style="width:19.5%;"></td>
      </tr>`
      )
      .join("");

    return `
    <div class="day-box">
      <div class="day-head">
        <span class="day-head-title">Hari ke-${dayNum} · Tanggal: ____ / ____ / 202__</span>
        <span style="color:var(--fg2);">Total Susu Hari Ini: ______ mL &nbsp;|&nbsp; Frekuensi BAB: ___× (Skor mBSFS-C: ___ ) &nbsp;|&nbsp; Sesi &gt;30 mnt? [ ] Ya [ ] Tidak</span>
      </div>
      <table class="day-table">
        <thead>
          <tr>
            <th>Jam</th>
            <th>Sesi</th>
            <th style="text-align:center;">Durasi ≤30'</th>
            <th>Menu &amp; Tekstur</th>
            <th>Perkiraan Habis</th>
            <th style="text-align:right;">Susu mL</th>
            <th style="text-align:center;">mBSFS-C</th>
            <th>Respons Anak &amp; Reaksi 48–72 Jam</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>`;
  }

  const page1 = `
  <section class="sheet">
    <div class="sheet-body">
      ${renderHeader({
        pillText: "BEKAL KONSULTASI DOKTER ANAK",
        pillClass: "pill-teal",
        title: "Food Journal 7 Hari & Skala BAB Anak (mBSFS-C)",
        subtitle: "Catatan objektif 3 lapis (asupan, reaksi fisik/BAB, dan respons makan) untuk membantu evaluasi bersama Sp.A.",
      })}

      <div class="meta-strip" style="grid-template-columns: 1.4fr 0.7fr 0.7fr 1.2fr;">
        <div class="meta-field"><strong>Nama Anak:</strong><span class="fill-line"></span></div>
        <div class="meta-field"><strong>Usia:</strong><span class="fill-line"></span><span>bln</span></div>
        <div class="meta-field"><strong>BB Awal:</strong><span class="fill-line"></span><span>kg</span></div>
        <div class="meta-field"><strong>Periode:</strong><span class="fill-line"></span></div>
      </div>

      <div class="card-tinted-bg" style="padding:6px 10px;">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:7.6px;color:var(--fg2);">
          <div><strong style="color:var(--teal-700);">1. Asupan &amp; Durasi (≤ 30 mnt):</strong> Durasi rutin &gt; 30 menit menandakan makan tidak efisien (Goday et al., 2019). Catat semua susu/camilan sela agar pola <em>grazing</em> terlihat.</div>
          <div><strong style="color:var(--slate-700);">2. Reaksi 48–72 Jam &amp; BAB:</strong> Gejala saluran cerna APSS dapat muncul lambat 48–72 jam (Hegar/IDAI, 2013). Data ini menjadi bekal ke dokter, jadi <strong>jangan pantang ketat sendiri tanpa Sp.A</strong> (ESPGHAN, 2024).</div>
          <div><strong style="color:var(--yellow-700);">3. Respons Anak &amp; Pengasuh:</strong> Catat mood (tenang, emut, tolak, distraksi layar) serta respons meja makan untuk memetakan pola (Kerzner et al., 2015).</div>
        </div>
      </div>

      <div class="card" style="padding:6px 8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="icon-chip chip-slate" style="width:20px;height:20px;">${ICONS.info}</span>
            <span class="font-display" style="font-size:10px;font-weight:700;color:var(--navy);">Skala Konsistensi BAB Anak: mBSFS-C (5 Tipe)</span>
          </div>
          <span style="font-size:7px;color:var(--fg3);">Untuk anak &lt; 6 thn, <strong>orang tua mengamati langsung</strong> &amp; mencatat skor (Chumpitazi 2010: ICC 0,85–0,87; Lane 2011: anak 3–5 thn belum reliabel).</span>
        </div>
        <div class="mbsfs-grid">
          ${stoolTiers
            .map(
              (t) => `
            <div class="mbsfs-card">
              ${t.svg}
              <div class="mbsfs-num">${t.title}</div>
              <span class="mbsfs-tag" style="${t.tagStyle}">${t.tag}</span>
              <div class="mbsfs-desc">${t.desc}</div>
            </div>`
            )
            .join("")}
        </div>
        <div style="font-size:6.8px;color:var(--fg3);margin-top:3px;">
          Atribusi: Ilustrasi ulang SVG orisinal mengacu pada <em>Modified Bristol Stool Form Scale for Children</em> (Lane et al., <em>J Pediatr</em> 2011;159:437–441; validasi <em>n</em> = 310, ICC 0,62–0,79).
        </div>
      </div>

      ${renderDayBlock(1, 20)}
      ${renderDayBlock(2, 20)}
      ${renderDayBlock(3, 20)}
    </div>
    ${renderFooter("Bekal Konsultasi Dokter Anak · Simpan bersama Buku KIA", 1, 2)}
  </section>`;

  const page2 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:6.5px;">
      ${renderCompactHeader("BEKAL KONSULTASI DOKTER ANAK", "Food Journal 7 Hari (Hari 4–7 & Ringkasan Sp.A)", "Halaman 2")}

      ${renderDayBlock(4, 21)}
      ${renderDayBlock(5, 21)}
      ${renderDayBlock(6, 21)}
      ${renderDayBlock(7, 21)}

      <div class="card-teal" style="padding:7px 10px;">
        <div class="card-head" style="margin-bottom:4px;">
          <span class="icon-chip chip-teal" style="width:22px;height:22px;">${ICONS.stethoscope}</span>
          <div>
            <span class="card-kicker" style="color:var(--teal-700);">REKAPITULASI HARI KE-7</span>
            <h2 class="card-title" style="font-size:10.5px;">Ringkasan cepat untuk dibaca Dokter Spesialis Anak (Sp.A)</h2>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:8px;">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div class="meta-field"><strong>Rata-rata total susu/hari:</strong><span class="fill-line"></span><span>mL (Target ≥12 bln: 500–600 mL IDAI / &lt;500 mL ESPGHAN)</span></div>
            <div class="meta-field"><strong>Berapa sesi makan &gt; 30 menit:</strong><span class="fill-line"></span><span>sesi/minggu</span></div>
            <div class="meta-field"><strong>Skor BAB mBSFS-C paling sering:</strong><span class="fill-line"></span><span>(Tipe 1–2 = sembelit; Tipe 5 = cair)</span></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div class="meta-field"><strong>Menu/tekstur yang paling diterima:</strong><span class="fill-line"></span></div>
            <div class="meta-field"><strong>Menu yang ditolak / dicurigai reaksi 48–72 jam:</strong><span class="fill-line"></span></div>
            <div class="meta-field"><strong>Pertanyaan utama untuk Sp.A:</strong><span class="fill-line"></span></div>
          </div>
        </div>
      </div>
    </div>
    ${renderFooter("Catatan reaksi fisik membantu dokter menilai dugaan ADB, konstipasi, atau uji eliminasi–provokasi APSS", 2, 2)}
  </section>`;

  return wrapDocument("Food Journal 7 Hari | Kidomido Anti-GTM", extraCss, page1 + page2);
}

/* ============================================================================
 * 2. CHECKLIST RED FLAGS (checklist-red-flags.pdf)
 * ============================================================================ */
function buildRedFlagsHtml() {
  const extraCss = `
  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .p5-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 4px;
    margin-top: 4px;
  }
  .p5-cell {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 3.5px 5px;
    text-align: center;
    font-size: 7.4px;
  }
  .p5-cell strong {
    display: block;
    font-family: "Fredoka", sans-serif;
    color: var(--navy);
    font-size: 8px;
  }
  .rf-item {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    border: 1px solid var(--border-soft);
    background: #FFFFFF;
    border-radius: 8px;
    padding: 4.5px 6px;
    font-size: 8px;
    line-height: 1.32;
  }
  .rf-item-highlight {
    background: #FFF9F9;
    border-color: rgba(217, 59, 59, 0.25);
  }
  .bekal-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
  }
  .bekal-box {
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 6.5px 8px;
    background: #FFFFFF;
    display: flex;
    align-items: flex-start;
    gap: 7px;
  }
  .num-badge {
    width: 20px;
    height: 20px;
    border-radius: 999px;
    font-family: "Fredoka", sans-serif;
    font-weight: 700;
    font-size: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  `;

  const organicFlags = [
    {
      n: 1,
      title: "Disfagia (kesulitan menelan)",
      desc: "Sulit mengoordinasikan kunyah–telan, makanan sering tersangkut, atau tampak bersusah payah menelan.",
    },
    {
      n: 2,
      title: "Tanda aspirasi saluran napas",
      desc: "Batuk atau tersedak berulang saat/sesudah makan, suara terdengar 'basah', atau riwayat infeksi paru berulang.",
    },
    {
      n: 3,
      title: "Nyeri jelas saat makan",
      desc: "Menangis kesakitan saat menelan (odinofagia), meringis, atau berulang melengkungkan punggung saat makan.",
    },
    {
      n: 4,
      title: "Muntah berulang &/atau diare *",
      desc: "Muntah sering atau menyemprot (proyektil) maupun diare berkepanjangan/kronis.",
      star: true,
    },
    {
      n: 5,
      title: "Keterlambatan perkembangan",
      desc: "Keterlambatan tonus otot, motorik kasar/halus, bicara, atau perkembangan global.",
    },
    {
      n: 6,
      title: "Gejala kardiorespirasi kronis *",
      desc: "Bunyi napas stridor menetap, mengi kronis, napas cepat/sesak, atau kelelahan bernapas saat makan.",
      star: true,
    },
    {
      n: 7,
      title: "Gagal tumbuh (growth failure / FTT)",
      desc: "Melambatnya kecepatan tumbuh (weight faltering) hingga turun memotong garis kurva pertumbuhan.",
    },
  ];

  const behavioralFlags = [
    {
      n: 1,
      title: "Fiksasi makanan ekstrem (food fixation)",
      desc: "Sangat kaku hanya mau segelintir jenis, merek, warna, atau tekstur hingga menyingkirkan kelompok gizi utama.",
    },
    {
      n: 2,
      title: "Praktik makan memaksa / berbahaya",
      desc: "Sesi makan disertai suap paksa (forceful/noxious feeding), menahan kepala/tangan, ancaman, atau konflik berat.",
    },
    {
      n: 3,
      title: "Berhenti makan mendadak pasca-kejadian pemicu *",
      desc: "Abrupt cessation after a triggering event: tiba-tiba menolak hampir semua makanan usai trauma tersedak berat, muntah hebat, atau prosedur medis.",
      star: true,
    },
    {
      n: 4,
      title: "Refleks muntah antisipatif (anticipatory gagging)",
      desc: "Sudah merasa mual atau langsung muntah bahkan sebelum makanan menyentuh mulut (melihat sendok/kursi makan).",
    },
    {
      n: 5,
      title: "Gagal tumbuh (failure to thrive / FTT)",
      desc: "Hambatan perilaku berat dapat menurunkan pertumbuhan. Poin ini menjadi titik temu Kelompok Organik dan Perilaku.",
    },
  ];

  const page1 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:7px;">
      ${renderHeader({
        pillText: "SKRINING TANDA BAHAYA & TRIASE RUMAH",
        pillClass: "pill-danger",
        title: "Checklist Red Flags Pertumbuhan & Klinis Anak",
        subtitle: "Panduan Bunda dan Ayah untuk mengenali tanda bahaya pertumbuhan (PMK No. 2/2020 dan NICE NG75) serta 2 kelompok klinis Kerzner (2015).",
      })}

      <div class="card-tinted-bg" style="padding:5.5px 10px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <span style="font-size:8px;color:var(--fg2);"><strong>Catatan Medis Penting:</strong> Ceklis ini bersifat skrining edukatif bagi orang tua dan <strong>bukan pengganti pemeriksaan langsung Dokter Spesialis Anak (Sp.A)</strong>.</span>
        <span style="font-size:8px;color:var(--navy);white-space:nowrap;"><strong>Tgl Cek:</strong> ____/____/202__</span>
      </div>

      <!-- SECTION 1: PERTUMBUHAN -->
      <div class="card" style="padding:8px 10px;">
        <div class="card-head" style="margin-bottom:5px;">
          <span class="icon-chip chip-yellow">${ICONS.trendingDown}</span>
          <div style="flex:1;">
            <span class="card-kicker" style="color:var(--yellow-700);">BAGIAN 1 · RED FLAGS PERTUMBUHAN (WEIGHT FALTERING)</span>
            <h2 class="card-title">Kurva Buku KIA / Permenkes No. 2/2020 (= P5 WHO 2009) &amp; NICE NG75 (2017)</h2>
          </div>
          <span class="eyebrow-pill pill-yellow" style="margin:0;">Jangan Tunggu Garis Merah</span>
        </div>

        <div style="display:grid;grid-template-columns:1.18fr 1fr;gap:8px;align-items:stretch;">
          <div class="check-list" style="justify-content:space-between;">
            <div class="check-item"><span class="chk chk-danger"></span><span><strong>Arah Garis KMS/Buku KIA Mendatar atau Turun (PMK No. 2/2020 hal. 66):</strong> Garis BB/U terus mendatar (status "T" berulang), menurun tajam, atau <strong>memotong ke bawah garis Z-score</strong>.</span></div>
            <div class="check-item"><span class="chk chk-danger"></span><span><strong>Weight Increment &lt; P5 WHO 2009 (Usia 0–24 bln):</strong> Kenaikan berat badan kurang dari ambang minimum Tabel 17–19 PMK No. 2/2020 (identik gram-per-gram dengan P5 WHO <em>Growth Velocity</em> 2009).</span></div>
            <div class="check-item"><span class="chk chk-danger"></span><span><strong>Kurva Persentil (NICE NG75, 2017):</strong> Turun <strong>≥ 1 ruang persentil</strong> (berat lahir &lt; P9), turun <strong>≥ 2 ruang</strong> (lahir P9–P91), turun <strong>≥ 3 ruang</strong> (lahir &gt; P91), atau <strong>BB saat ini &lt; P2</strong>.</span></div>
          </div>

          <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:4px 6px;">
            <svg viewBox="0 0 360 124" style="width:100%;height:auto;display:block;" role="img" aria-label="Tiga pola arah kurva pertumbuhan BB/U">
              <rect x="2" y="2" width="112" height="120" rx="10" fill="#FFFFFF" stroke="#12977A" stroke-width="1.2"/>
              <rect x="10" y="9" width="78" height="15" rx="7.5" fill="#D5F1E8"/>
              <text x="49" y="19.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="7.5" font-weight="700" fill="#0E7C64">POLA 1 · BAIK</text>
              <path d="M14 78 Q 58 60 102 44" fill="none" stroke="#12977A" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="22" cy="74" r="2.6" fill="#FFFFFF" stroke="#12977A" stroke-width="1.8"/>
              <circle cx="58" cy="60" r="2.6" fill="#FFFFFF" stroke="#12977A" stroke-width="1.8"/>
              <circle cx="96" cy="46" r="2.6" fill="#FFFFFF" stroke="#12977A" stroke-width="1.8"/>
              <text x="12" y="97" font-family="Poppins, sans-serif" font-size="7.5" font-weight="700" fill="#1A2744">Ikuti Jalur Pita</text>
              <text x="12" y="110" font-family="Poppins, sans-serif" font-size="6.8" fill="#0E7C64">Kenaikan ≥ P5 WHO</text>

              <rect x="124" y="2" width="112" height="120" rx="10" fill="#FFFFFF" stroke="#FCBF10" stroke-width="1.2"/>
              <rect x="132" y="9" width="88" height="15" rx="7.5" fill="#FFF2C7"/>
              <text x="176" y="19.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="7.5" font-weight="700" fill="#8A5F00">POLA 2 · ALARM</text>
              <path d="M134 78 Q 178 60 222 44" fill="none" stroke="#D5D8E0" stroke-width="1.2" stroke-dasharray="3 3"/>
              <polyline points="140,74 166,65 192,65 218,65" fill="none" stroke="#C99300" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="140" cy="74" r="2.6" fill="#FFFFFF" stroke="#C99300" stroke-width="1.8"/>
              <circle cx="166" cy="65" r="2.6" fill="#FFFFFF" stroke="#C99300" stroke-width="1.8"/>
              <circle cx="218" cy="65" r="2.6" fill="#FFFFFF" stroke="#C99300" stroke-width="1.8"/>
              <text x="134" y="97" font-family="Poppins, sans-serif" font-size="7.5" font-weight="700" fill="#1A2744">Garis Mendatar</text>
              <text x="134" y="110" font-family="Poppins, sans-serif" font-size="6.8" fill="#8A5F00">Evaluasi &amp; ke Sp.A</text>

              <rect x="246" y="2" width="112" height="120" rx="10" fill="#FFFFFF" stroke="#D93B3B" stroke-width="1.2"/>
              <rect x="254" y="9" width="94" height="15" rx="7.5" fill="#FDECEC"/>
              <text x="301" y="19.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="7.5" font-weight="700" fill="#B82B2B">POLA 3 · RED FLAG</text>
              <path d="M256 64 Q 300 50 344 38" fill="none" stroke="#D5D8E0" stroke-width="1.2" stroke-dasharray="3 3"/>
              <polyline points="262,56 286,58 312,72 340,84" fill="none" stroke="#D93B3B" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="262" cy="56" r="2.6" fill="#FFFFFF" stroke="#D93B3B" stroke-width="1.8"/>
              <circle cx="312" cy="72" r="2.6" fill="#FFFFFF" stroke="#D93B3B" stroke-width="1.8"/>
              <circle cx="340" cy="84" r="2.6" fill="#FFFFFF" stroke="#D93B3B" stroke-width="1.8"/>
              <text x="256" y="97" font-family="Poppins, sans-serif" font-size="7.5" font-weight="700" fill="#1A2744">Potong Garis</text>
              <text x="256" y="110" font-family="Poppins, sans-serif" font-size="6.8" fill="#B82B2B">Segera Rujuk Sp.A</text>
            </svg>
          </div>
        </div>

        <div class="p5-grid tabular">
          <div class="p5-cell"><strong>0–3 bln (3-bln P5)</strong>Lk 2.083 g · Pr 1.784 g</div>
          <div class="p5-cell"><strong>3–6 bln (3-bln P5)</strong>Lk 940 g · Pr 913 g</div>
          <div class="p5-cell"><strong>6–9 bln (3-bln P5)</strong>Lk 436 g · Pr 400 g</div>
          <div class="p5-cell"><strong>12–15 bln (3-bln P5)</strong>Lk 88 g · Pr 102 g</div>
          <div class="p5-cell"><strong>21–24 bln (3-bln P5)</strong>Lk 10 g · Pr 8 g</div>
        </div>
      </div>

      <!-- SECTION 2: KLINIS 2 KELOMPOK -->
      <div class="card" style="padding:8px 10px;flex:1;display:flex;flex-direction:column;">
        <div class="card-head" style="margin-bottom:5px;">
          <span class="icon-chip chip-danger">${ICONS.shieldAlert}</span>
          <div style="flex:1;">
            <span class="card-kicker" style="color:var(--danger-700);">BAGIAN 2 · RED FLAGS KLINIS 2 KELOMPOK (KERZNER ET AL., 2015)</span>
            <h2 class="card-title">Kelompok Organik / Medis (7) vs Kelompok Perilaku &amp; Interaksi (5)</h2>
          </div>
          <span class="eyebrow-pill pill-slate" style="margin:0;">Lengkap 12 Butir</span>
        </div>

        <div class="two-col" style="flex:1;">
          <!-- Organik (7) -->
          <div style="background:#FAFBF9;border:1px solid var(--border);border-radius:10px;padding:7px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1px;">
              <span class="eyebrow-pill pill-danger" style="margin:0;">KELOMPOK A · 7 ORGANIK / MEDIS</span>
              <span style="font-size:7px;color:var(--fg3);">Singkirkan kelainan fisik</span>
            </div>
            ${organicFlags
              .map(
                (it) => `
              <div class="rf-item ${it.star ? "rf-item-highlight" : ""}">
                <span class="chk chk-danger"></span>
                <div>
                  <strong style="color:${it.star ? "var(--danger-700)" : "var(--navy)"};">${it.n}. ${it.title}:</strong>
                  <span style="color:var(--fg2);"> ${it.desc}</span>
                </div>
              </div>`
              )
              .join("")}
            <div style="font-size:7.1px;color:var(--slate-700);background:var(--slate-100);border-radius:7px;padding:4px 6px;margin-top:auto;">
              <strong>+ Skrining sistemik tambahan (Lee 2024; Yang 2017):</strong> Riwayat atopi/eksim berat, BAB berdarah, demam berulang tanpa sebab jelas, atau tampak lemas/pucat.
            </div>
          </div>

          <!-- Perilaku (5) -->
          <div style="background:#FAFBF9;border:1px solid var(--border);border-radius:10px;padding:7px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1px;">
              <span class="eyebrow-pill pill-coral" style="margin:0;">KELOMPOK B · 5 PERILAKU &amp; INTERAKSI</span>
              <span style="font-size:7px;color:var(--fg3);">Jung 2016: 65,5% kasus tumpang-tindih</span>
            </div>
            ${behavioralFlags
              .map(
                (it) => `
              <div class="rf-item ${it.star ? "rf-item-highlight" : ""}">
                <span class="chk chk-danger"></span>
                <div>
                  <strong style="color:${it.star ? "var(--danger-700)" : "var(--navy)"};">${it.n}. ${it.title}:</strong>
                  <span style="color:var(--fg2);"> ${it.desc}</span>
                </div>
              </div>`
              )
              .join("")}
            <div style="font-size:7.2px;color:var(--fg2);background:#FFFFFF;border:1px solid var(--border);border-radius:7px;padding:5px 7px;margin-top:auto;">
              <strong style="color:var(--navy);">Catatan untuk 3 poin bertanda (*)</strong><br/>
              Daftar 12 butir ini merujuk pada <strong>Kerzner et al. (2015)</strong>. Tiga tanda bertanda (<strong>*</strong>), yaitu <em>muntah &amp; diare</em>, <em>gejala kardiorespirasi kronis</em>, dan <em>berhenti makan mendadak pasca-kejadian pemicu</em>, tetap kami sertakan di samping ringkasan <strong>Pergeline et al. (2025)</strong> agar tidak luput dipantau sejak awal.
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderFooter("Sumber: Permenkes RI No. 2/2020, WHO (2009), NICE NG75 (2017), Kerzner et al. (2015), Pergeline et al. (2025)", 1, 2)}
  </section>`;

  const page2 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:8px;">
      ${renderCompactHeader("TRIASE DARURAT & PERSIAPAN KONSULTASI", "Tindakan Mendesak & Paket Bekal Konsultasi 15 Menit ke Sp.A", "Halaman 2")}

      <!-- ALERT CRIMSON URGENT ACTION CARD -->
      <div class="card-crimson">
        <div class="card-head" style="margin-bottom:6px;">
          <span class="icon-chip chip-danger-solid" style="width:26px;height:26px;">${ICONS.shieldAlert}</span>
          <div>
            <span class="card-kicker" style="color:var(--danger-700);">TINDAKAN MENDESAK · KAPAN HARUS SEGERA KE DOKTER?</span>
            <h2 class="card-title" style="font-size:12px;color:var(--danger-700);">Pembagian 2 tingkat urgensi agar tidak terlambat bertindak</h2>
          </div>
        </div>
        <div class="two-col" style="gap:8px;">
          <div style="background:#FFFFFF;border:1px solid rgba(217,59,59,0.4);border-radius:10px;padding:7px 9px;">
            <span class="eyebrow-pill pill-danger" style="background:var(--danger);color:#FFFFFF;">TINGKAT 1 · SEGERA KE IGD / DARURAT</span>
            <p style="margin:3px 0 0 0;font-size:8.2px;color:var(--navy);line-height:1.42;">
              Jangan menunggu jadwal poli jika si kecil mengalami: <strong>sesak napas</strong>, <strong>tersedak akut atau tampak membiru</strong>, <strong>muntah menyemprot berulang disertai tanda dehidrasi</strong> (lemas, jarang pipis, menangis tanpa air mata), <strong>BAB berdarah banyak</strong>, atau <strong>demam tinggi disertai anak sangat lemas/tidak responsif</strong>.
            </p>
          </div>
          <div style="background:#FFFFFF;border:1px solid rgba(217,59,59,0.4);border-radius:10px;padding:7px 9px;">
            <span class="eyebrow-pill pill-danger">TINGKAT 2 · JADWALKAN SEGERA KE Sp.A</span>
            <p style="margin:3px 0 0 0;font-size:8.2px;color:var(--navy);line-height:1.42;">
              Jadwalkan evaluasi ke Dokter Spesialis Anak bila: ditemukan <strong>≥ 1 Red Flag Pertumbuhan</strong>, ditemukan <strong>≥ 1 Red Flag Organik atau Perilaku</strong> di Halaman 1, atau penolakan makan berlangsung setiap hari <strong>≥ 2 minggu</strong> (batas pengamatan PFD Goday et al., 2019) tanpa perbaikan meski <em>feeding rules</em> konsisten.
            </p>
          </div>
        </div>
      </div>

      <!-- PAKET BEKAL KONSULTASI 15 MENIT KE Sp.A -->
      <div class="card" style="padding:9px 11px;">
        <div class="card-head" style="margin-bottom:6px;">
          <span class="icon-chip chip-teal">${ICONS.clipboard}</span>
          <div style="flex:1;">
            <span class="card-kicker" style="color:var(--teal-700);">CEKLIS MALAM SEBELUM KE POLI</span>
            <h2 class="card-title" style="font-size:11.8px;">Paket Bekal Konsultasi 15 Menit ke Sp.A</h2>
          </div>
          <span class="eyebrow-pill pill-teal" style="margin:0;">4 Bekal Data Objektif</span>
        </div>

        <div class="bekal-grid" style="margin-bottom:8px;">
          <div class="bekal-box">
            <span class="chk chk-teal" style="margin-top:3px;"></span>
            <span class="num-badge" style="background:var(--teal-100);color:var(--teal-700);">1</span>
            <div>
              <div class="font-display" style="font-size:9.5px;font-weight:700;color:var(--navy);">Buku KIA / Kurva Pertumbuhan</div>
              <div style="font-size:7.8px;color:var(--fg2);">Riwayat timbangan BB, PB/TB, dan lingkar kepala sejak lahir (termasuk foto catatan Posyandu/klinik lain).</div>
            </div>
          </div>

          <div class="bekal-box">
            <span class="chk chk-teal" style="margin-top:3px;"></span>
            <span class="num-badge" style="background:var(--slate-100);color:var(--slate-700);">2</span>
            <div>
              <div class="font-display" style="font-size:9.5px;font-weight:700;color:var(--navy);">Food Journal 3–7 Hari Terakhir</div>
              <div style="font-size:7.8px;color:var(--fg2);">Menu, tekstur, durasi sesi (cek &gt;30 mnt), total susu harian (mL), skor BAB mBSFS-C, dan reaksi fisik 48–72 jam.</div>
            </div>
          </div>

          <div class="bekal-box">
            <span class="chk chk-teal" style="margin-top:3px;"></span>
            <span class="num-badge" style="background:var(--yellow-100);color:var(--yellow-700);">3</span>
            <div>
              <div class="font-display" style="font-size:9.5px;font-weight:700;color:var(--navy);">Rekaman Video Sesi Makan (2–3 Menit)</div>
              <div style="font-size:7.8px;color:var(--fg2);">Rekam alami di rumah dari depan/samping: postur duduk, gerak mengunyah–menelan, reaksi batuk, atau momen menolak.</div>
            </div>
          </div>

          <div class="bekal-box">
            <span class="chk chk-teal" style="margin-top:3px;"></span>
            <span class="num-badge" style="background:var(--coral-100);color:var(--coral-700);">4</span>
            <div>
              <div class="font-display" style="font-size:9.5px;font-weight:700;color:var(--navy);">Riwayat Obat, Suplemen &amp; Alergi</div>
              <div style="font-size:7.8px;color:var(--fg2);">Foto kemasan vitamin, zat besi, susu yang dikonsumsi, serta catatan riwayat alergi/atopi keluarga.</div>
            </div>
          </div>
        </div>

        <div class="check-item" style="background:var(--bg);border-radius:8px;padding:5px 8px;margin-bottom:8px;">
          <span class="chk chk-teal"></span>
          <span style="font-size:8px;"><strong>Tips Praktis:</strong> Bila memungkinkan, hadir berdua (Bunda dan Ayah atau pendamping) agar satu orang menenangkan si kecil sementara satu orang menyimak dan mencatat arahan dokter.</span>
        </div>

        <!-- Ruang Tulis 4 Pertanyaan Prioritas -->
        <div style="border:1px solid var(--border);border-radius:10px;padding:7px 9px;background:#FAFBF9;">
          <div class="font-display" style="font-size:9.5px;font-weight:700;color:var(--navy);margin-bottom:3px;">
            Daftar Pertanyaan Prioritas untuk Dokter (Contoh: "Apakah tren weight increment aman?", "Perlu cek lab ADB/ISK?", "Perlu kolaborasi Dietisien/Sp.KFR/Sp.KGA?")
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;">
            <div style="display:flex;align-items:baseline;gap:6px;font-size:8.2px;"><strong class="tabular">1.</strong><div class="write-row"></div></div>
            <div style="display:flex;align-items:baseline;gap:6px;font-size:8.2px;"><strong class="tabular">2.</strong><div class="write-row"></div></div>
            <div style="display:flex;align-items:baseline;gap:6px;font-size:8.2px;"><strong class="tabular">3.</strong><div class="write-row"></div></div>
            <div style="display:flex;align-items:baseline;gap:6px;font-size:8.2px;"><strong class="tabular">4.</strong><div class="write-row"></div></div>
          </div>
        </div>
      </div>

      <!-- PETA 4 DOMAIN PFD + CATATAN KONSULTASI -->
      <div class="card" style="padding:8px 10px;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="card-head" style="margin-bottom:5px;">
            <span class="icon-chip chip-slate">${ICONS.stethoscope}</span>
            <div>
              <span class="card-kicker" style="color:var(--slate-700);">ADAPTASI LOKAL 4 DOMAIN PFD (GODAY 2019) + DENTAL HOME (AAPD 2026)</span>
              <h2 class="card-title" style="font-size:10.8px;">Peta Kolaborasi Multidisiplin (Sp.A sebagai Koordinator Utama)</h2>
            </div>
          </div>
          <table class="km-table">
            <thead>
              <tr>
                <th style="width:18%;">Domain</th>
                <th style="width:26%;">Profesi di Indonesia</th>
                <th style="width:56%;">Kapan Dilibatkan oleh Sp.A?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Medis</strong></td><td><strong>Sp.A</strong> / Subspesialis NPM, Gastro, Respiro</td><td>Pintu masuk utama bila ada Red Flags, kurva mendatar, alergi, ADB, ISK, atau aspirasi.</td></tr>
              <tr><td><strong>Nutrisi</strong></td><td><strong>Dietisien / Ahli Gizi</strong></td><td>Audit kalori, fortifikasi menu padat energi, kejar tumbuh, atau diet eliminasi terarah.</td></tr>
              <tr><td><strong>Keterampilan</strong></td><td><strong>Sp.KFR + Terapis Wicara / Okupasi</strong></td><td>Terlambat naik tekstur, mengemut kronis, makan &gt; 30 menit, sensori oral, atau disfagia.</td></tr>
              <tr><td><strong>Psikososial</strong></td><td><strong>Psikolog Anak / Sp.KJ Anak</strong></td><td>Trauma makan pasca-tersedak, <em>anticipatory gagging</em>, atau distres emosional meja makan.</td></tr>
              <tr><td><strong>Medis–Dental</strong></td><td><strong>Dokter Gigi Anak (Sp.KGA)</strong></td><td><em>Dental Home</em> ≤ 12 bln (AAPD), nyeri gigi/karies dini (ECC), sariawan, atau cek struktur oral.</td></tr>
            </tbody>
          </table>
        </div>

        <div style="border-top:1px dashed var(--border);padding-top:6px;margin-top:6px;">
          <div style="display:flex;justify-content:space-between;font-size:8.2px;color:var(--navy);margin-bottom:3px;">
            <strong>Catatan Rencana Tindak Lanjut dari Dokter:</strong>
            <span style="color:var(--fg2);">Nama Sp.A: ________________________ &nbsp;|&nbsp; Jadwal Kontrol Ulang: ____/____/202__</span>
          </div>
          <div class="write-row"></div>
          <div class="write-row"></div>
        </div>
      </div>
    </div>
    ${renderFooter("Sumber: Kerzner (2015), Goday et al. PFD Consensus (2019), Pergeline et al. (2025), AAPD (2026)", 2, 2)}
  </section>`;

  return wrapDocument("Checklist Red Flags | Kidomido Anti-GTM", extraCss, page1 + page2);
}

/* ============================================================================
 * 3. JADWAL MAKAN PER USIA (jadwal-makan-per-usia.pdf)
 * ============================================================================ */
function buildJadwalMakanHtml() {
  const extraCss = `
  .age-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .age-card {
    border: 1.3px solid var(--border);
    border-radius: 12px;
    padding: 8px 9px;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .age-metric {
    background: var(--bg);
    border-radius: 8px;
    padding: 4.5px 7px;
    font-size: 7.9px;
    line-height: 1.32;
  }
  .ratio-bar {
    height: 14px;
    border-radius: 999px;
    overflow: hidden;
    display: flex;
    font-family: "Fredoka", sans-serif;
    font-size: 7.5px;
    font-weight: 700;
    color: #FFFFFF;
  }
  .pilar-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .pilar-card {
    border: 1px solid var(--border);
    border-radius: 11px;
    padding: 7px 8px;
    background: #FFFFFF;
  }
  .pilar-list {
    margin: 4px 0 0 0;
    padding-left: 13px;
    font-size: 7.8px;
    color: var(--fg2);
    line-height: 1.35;
  }
  .pilar-list li {
    margin-bottom: 2.5px;
  }
  .routine-table td {
    height: 29px;
    font-size: 8px;
  }
  `;

  const ageStages = [
    {
      age: "6–8 Bulan",
      badge: "TAHAP 1 · LUMAT",
      badgeClass: "pill-yellow",
      borderColor: "rgba(252,191,16,0.65)",
      kcal: "200 kkal/hari",
      portion: "2–3 sdm bertahap → 125 mL (½ mangkuk 250 mL)",
      freq: "2–3× makan utama + 1–2× selingan",
      texture: "Bubur kental (puree / mashed), tidak encer menetes dari sendok.",
      ratioMilk: 70,
      ratioMpasi: 30,
      ratioLabel: "70% ASI : 30% MPASI",
      milkNote: "ASI/formula sesuai sinyal lapar; belum boleh susu sapi murni sebagai minuman utama.",
    },
    {
      age: "9–11 Bulan",
      badge: "TAHAP 2 · CINCANG & FINGER FOOD",
      badgeClass: "pill-slate",
      borderColor: "rgba(91,107,143,0.5)",
      kcal: "300 kkal/hari",
      portion: "~125 mL (½ mangkuk 250 mL) per sesi (IDAI 2018 & 2020)",
      freq: "3–4× makan utama + 1–2× selingan",
      texture: "Cincang halus, cincang kasar & finger food lunak (batas naik tekstur ≤ 9 bln).",
      ratioMilk: 50,
      ratioMpasi: 50,
      ratioLabel: "50% ASI : 50% MPASI",
      milkNote: "Belum boleh susu sapi murni sebagai minuman utama (RWJF-HER/AAP; ESPGHAN).",
    },
    {
      age: "12–23 Bulan",
      badge: "TAHAP 3 · MENU KELUARGA",
      badgeClass: "pill-teal",
      borderColor: "rgba(18,151,122,0.55)",
      kcal: "550 kkal/hari",
      portion: "150–250 mL (¾–1 mangkuk 250 mL)",
      freq: "3–4× makan utama + 1–2× selingan",
      texture: "Makanan keluarga yang dicincang atau dipotong seperlunya.",
      ratioMilk: 30,
      ratioMpasi: 70,
      ratioLabel: "70% MPASI : 30% ASI/Susu",
      milkNote: "Batas susu: IDAI 500–600 mL/hari · ESPGHAN < 500 mL/hari (bukan pengganti padat).",
    },
  ];

  const page1 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:7px;">
      ${renderHeader({
        pillText: "PANDUAN DAPUR & MEJA MAKAN KELUARGA",
        pillClass: "pill-teal",
        title: "Jadwal Makan, Porsi & Tekstur per Usia (6–23 Bulan)",
        subtitle: "Acuan terverifikasi WHO, IDAI (2015, 2016, 2018, 2020), dan ESPGHAN, dilengkapi 3 Pilar Feeding Rules.",
      })}

      <!-- 3 STAGE CARDS -->
      <div class="age-grid">
        ${ageStages
          .map(
            (st) => `
          <div class="age-card" style="border-color:${st.borderColor};">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
              <span class="font-display" style="font-size:13px;font-weight:700;color:var(--navy);">${st.age}</span>
              <span class="eyebrow-pill ${st.badgeClass}" style="margin:0;font-size:6.8px;">${st.badge}</span>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:7.3px;font-weight:600;color:var(--fg2);margin-bottom:2px;">
                <span>Rasio Energi Harian (IDAI 2020)</span>
                <span class="tabular" style="color:var(--navy);">${st.ratioLabel}</span>
              </div>
              <div class="ratio-bar">
                <div style="width:${st.ratioMilk}%;background:var(--slate);display:flex;align-items:center;justify-content:center;">${st.ratioMilk}% Susu</div>
                <div style="width:${st.ratioMpasi}%;background:var(--teal);display:flex;align-items:center;justify-content:center;">${st.ratioMpasi}% MPASI</div>
              </div>
            </div>

            <div class="age-metric tabular">
              <strong style="color:var(--teal-700);">Target Energi MPASI:</strong> ${st.kcal}<br/>
              <strong style="color:var(--navy);">Volume / Porsi:</strong> ${st.portion}
            </div>

            <div style="font-size:7.8px;color:var(--navy);line-height:1.34;">
              <div><strong>Frekuensi:</strong> ${st.freq}</div>
              <div style="margin-top:2px;"><strong>Tekstur:</strong> ${st.texture}</div>
            </div>

            <div style="margin-top:auto;background:var(--slate-100);border-radius:7px;padding:4.5px 6px;font-size:7.3px;color:var(--slate-700);line-height:1.3;">
              <strong>Aturan Susu:</strong> ${st.milkNote}
            </div>
          </div>`
          )
          .join("")}
      </div>

      <!-- MACRO & MILK CLARIFICATION STRIP -->
      <div class="card-tinted-bg" style="padding:6px 10px;display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:center;">
        <div style="font-size:7.8px;color:var(--navy);line-height:1.36;">
          <strong style="color:var(--teal-700);">Proporsi Makronutrien MPASI (Tabel 2 IDAI, 2020):</strong><br/>
          Karbohidrat <strong>35–60%</strong> (4 kkal/g) · Protein hewani <strong>10–15%</strong> (<em>ESPGHAN ≤ 15%</em>) · Lemak sehat <strong>30–45%</strong> (9 kkal/g: minyak, santan, mentega). Sayur &amp; buah cukup untuk pengenalan vitamin dan rasa, tidak perlu memenuhi mangkuk.
        </div>
        <div style="font-size:7.5px;color:var(--fg2);border-left:1px solid var(--border);padding-left:10px;line-height:1.32;">
          <strong style="color:var(--navy);">Catatan Akurasi Susu &amp; Porsi:</strong> WHO (2023) tidak menetapkan batas mL susu baku (angka 200–500 mL berasal dari WHO 2005 khusus anak non-ASI). Untuk batita ≥ 12 bln, jaga batas <strong>IDAI 500–600 mL/hari</strong> atau <strong>ESPGHAN &lt; 500 mL/hari</strong>.
        </div>
      </div>

      <!-- 3 PILAR FEEDING RULES IDAI -->
      <div class="card" style="padding:8px 10px;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="card-head" style="margin-bottom:5px;">
            <span class="icon-chip chip-teal">${ICONS.utensils}</span>
            <div style="flex:1;">
              <span class="card-kicker" style="color:var(--teal-700);">FONDASI MEJA MAKAN · IDAI (2015 &amp; 2016)</span>
              <h2 class="card-title">3 Pilar Feeding Rules IDAI, Ergonomi Duduk &amp; Garis Waktu 30 Menit</h2>
            </div>
            <span class="eyebrow-pill pill-navy" style="margin:0;">Jadwal · Lingkungan · Prosedur</span>
          </div>

          <div class="pilar-grid">
            <div class="pilar-card">
              <span class="eyebrow-pill pill-teal">1. JADWAL</span>
              <ul class="pilar-list">
                <li><strong>3× makan utama + 2× selingan</strong> teratur sesuai usia (jeda lapar alami <strong>2–3 jam</strong>).</li>
                <li>Susu 2–3×/hari di luar jam makan utama (≥ 12 bln: 500–600 mL/hari).</li>
                <li>Di sela jam makan &amp; selingan <strong>hanya air putih</strong> (cegah <em>grazing</em> / kenyang semu).</li>
                <li>Durasi satu sesi <strong>maksimal 30 menit</strong> (Goday 2019: &gt;30 mnt = makan tidak efisien).</li>
              </ul>
            </div>

            <div class="pilar-card">
              <span class="eyebrow-pill pill-slate">2. LINGKUNGAN + FOOTREST</span>
              <ul class="pilar-list">
                <li>Suasana netral &amp; santai; makan bersama keluarga di meja makan.</li>
                <li><strong>Bebas layar &amp; distraksi:</strong> matikan TV, jauhkan HP/tablet/mainan, tidak keliling rumah.</li>
                <li><strong>Ergonomi kursi makan:</strong> punggung tegak 90°, meja setinggi siku, dan pasang <strong>penopang kaki (<em>footrest</em>)</strong> agar kaki menapak stabil (Redstone &amp; West 2004; Wilson 2021).</li>
                <li>Siapkan serbet/alas makan; makanan bukan hadiah atau hukuman.</li>
              </ul>
            </div>

            <div class="pilar-card">
              <span class="eyebrow-pill pill-yellow">3. PROSEDUR</span>
              <ul class="pilar-list">
                <li>Sajikan <strong>porsi kecil dulu</strong> (tambah bila anak masih meminta).</li>
                <li><strong>Padat dulu, minum di akhir</strong> (<em>solid first, fluid last</em>) agar lambung tidak penuh air.</li>
                <li>Dorong makan mandiri (sendok/<em>finger food</em>) walau berantakan.</li>
                <li>Bila mengatupkan mulut/menolak, tawarkan netral tanpa memaksa; <strong>akhiri sesi jika setelah 10–15 menit tetap menolak</strong>.</li>
                <li>Lap mulut setelah sesi makan selesai (bukan tiap suapan).</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Timeline 30 menit bar -->
        <div style="background:var(--navy);border-radius:10px;padding:6px 10px;margin-top:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span class="font-display" style="font-size:8.8px;font-weight:700;color:var(--yellow);">GARIS WAKTU SATU SESI MAKAN (IDAI 2015/2016 &amp; GODAY 2019)</span>
            <span style="font-size:7.3px;color:var(--teal-100);">Tanpa suap paksa · Akhiri netral · Kembali tunggu jadwal berikutnya</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 0.7fr;gap:4px;">
            <div>
              <div style="height:8px;border-radius:999px;background:var(--teal);"></div>
              <div style="font-size:7.3px;color:var(--teal-100);margin-top:2px;"><strong>0–10 mnt:</strong> Mulai santai &amp; makan mandiri</div>
            </div>
            <div>
              <div style="height:8px;border-radius:999px;background:var(--yellow);"></div>
              <div style="font-size:7.3px;color:var(--yellow-100);margin-top:2px;"><strong>10–15 mnt:</strong> Stop netral bila tetap menolak</div>
            </div>
            <div>
              <div style="height:8px;border-radius:999px;background:var(--danger);"></div>
              <div style="font-size:7.3px;color:var(--coral-100);margin-top:2px;"><strong>Maks 30 mnt:</strong> Tutup sesi</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderFooter("Sumber: IDAI (2015, 2016, 2018, 2020), WHO (2023), ESPGHAN (2014/2017), Goday et al. (2019)", 1, 2)}
  </section>`;

  const routineSlots = [
    { no: 1, act: "Bangun Pagi &amp; Hidrasi / ASI", hint: "6–11 bln: ASI/susu · ≥12 bln: air putih dulu agar lapar sarapan" },
    { no: 2, act: "Makan Pagi (maks 30 mnt)", hint: "Karbo + prohe + lemak sehat · bebas layar · footrest" },
    { no: 3, act: "Selingan Pagi (+ Susu bila ≥12 bln)", hint: "Buah / kudapan padat gizi · jaga jeda 2–3 jam" },
    { no: 4, act: "Makan Siang (maks 30 mnt)", hint: "Solid first, fluid last · porsi sesuai tangga usia" },
    { no: 5, act: "Tidur Siang &amp; ASI/Susu", hint: "Istirahat cukup menjaga mood meja makan sore" },
    { no: 6, act: "Selingan Sore (+ Susu bila ≥12 bln)", hint: "Total susu harian tetap terpantau (≥12 bln: 500–600 mL)" },
    { no: 7, act: "Makan Sore / Malam Keluarga (maks 30 mnt)", hint: "Makan bersama di meja · stop netral di 10–15 mnt jika tolak" },
    { no: 8, act: "Susu Malam (opsional) &amp; Sikat Gigi", hint: "Pasta 1.000 ppm fluoride (sebutir beras &lt;3 thn · AAPD 2025)" },
    { no: 9, act: "Tidur Malam (bebas botol semalaman)", hint: "Menjaga kesehatan gigi &amp; ritme lapar esok pagi" },
  ];

  const page2 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:7px;">
      ${renderCompactHeader("TEMPLATE TEMPEL KULKAS", "Jadwal rutinitas harian keluarga (dapat disesuaikan jam bangun)", "Halaman 2")}

      <div class="meta-strip" style="grid-template-columns:1.3fr 0.7fr 0.8fr 1.2fr;">
        <div class="meta-field"><strong>Nama Anak:</strong><span class="fill-line"></span></div>
        <div class="meta-field"><strong>Usia:</strong><span class="fill-line"></span><span>bln</span></div>
        <div class="meta-field"><strong>Jam Bangun:</strong><span class="fill-line"></span></div>
        <div class="meta-field"><strong>Batas Susu Harian:</strong><span class="fill-line"></span><span>mL</span></div>
      </div>

      <!-- Sample reference strip -->
      <div class="card-tinted-bg" style="padding:6px 9px;">
        <div class="font-display" style="font-size:9px;font-weight:700;color:var(--navy);margin-bottom:3px;">
          Contoh acuan cepat (jika bangun 06:00, geser menyesuaikan jam bangun si kecil):
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;font-size:7.3px;color:var(--fg2);line-height:1.32;">
          <div><strong style="color:var(--yellow-700);">6–8 bln:</strong> 06:00 ASI → 07:30 MPASI Pagi → 10:30 Selingan/ASI → 12:30 MPASI Siang → 16:30 Selingan → 18:30 MPASI Sore (bertahap).</div>
          <div><strong style="color:var(--slate-700);">9–11 bln:</strong> 06:00 ASI → 07:45 Makan Pagi → 09:30 Selingan → 12:00 Makan Siang → 15:45 Selingan → 17:45 Makan Malam.</div>
          <div><strong style="color:var(--teal-700);">12–23 bln:</strong> 06:00 Air Putih → 07:00 Sarapan → 09:00 Selingan+Susu #1 → 11:30 Makan Siang → 15:30 Selingan+Susu #2 → 18:00 Makan Malam.</div>
        </div>
      </div>

      <!-- Customizable Blank Daily Routine Grid -->
      <div class="card" style="padding:8px 9px;flex:1;display:flex;flex-direction:column;">
        <div class="card-head" style="margin-bottom:5px;">
          <span class="icon-chip chip-teal" style="width:22px;height:22px;">${ICONS.calendar}</span>
          <div style="flex:1;">
            <span class="card-kicker" style="color:var(--teal-700);">GRID RUTINITAS HARIAN KELUARGA</span>
            <h2 class="card-title" style="font-size:10.8px;">Isi jam, menu tekstur, dan pembagian pengasuh di rumah</h2>
          </div>
          <span class="eyebrow-pill pill-yellow" style="margin:0;">Di sela jam = hanya air putih</span>
        </div>

        <table class="km-table routine-table" style="flex:1;">
          <thead>
            <tr>
              <th style="width:14%;">Jam Mulai–Selesai</th>
              <th style="width:28%;">Sesi &amp; Prinsip Utama</th>
              <th style="width:26%;">Rencana Menu / Tekstur / Porsi</th>
              <th style="width:14%;">Susu / Air (mL)</th>
              <th style="width:18%;">Pengasuh &amp; Cek</th>
            </tr>
          </thead>
          <tbody>
            ${routineSlots
              .map(
                (s) => `
              <tr>
                <td style="text-align:center;color:var(--fg3);">____:____ – ____:____</td>
                <td>
                  <strong style="color:var(--navy);">${s.no}. ${s.act}</strong><br/>
                  <span style="font-size:7px;color:var(--fg2);">${s.hint}</span>
                </td>
                <td></td>
                <td style="text-align:right;color:var(--fg3);">________ mL</td>
                <td>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                    <span class="fill-line" style="height:12px;"></span>
                    <span class="chk chk-teal"></span>
                  </div>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;">
          <div style="background:var(--teal-100);border-radius:8px;padding:5.5px 8px;font-size:7.6px;color:var(--teal-700);">
            <strong>Kesepakatan Pengasuh Serumah (Ibu, Ayah, Nenek, Pengasuh):</strong><br/>
            1. Tidak menyuap paksa &amp; tidak menyalakan gawai/TV saat jam makan.<br/>
            2. Tidak memberi biskuit/susu/jus 1,5–2 jam sebelum makan utama.
          </div>
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:5.5px 8px;font-size:7.6px;color:var(--navy);">
            <strong>Catatan Khusus Minggu Ini (Menu Favorit / Progres Tekstur):</strong>
            <div class="write-row" style="height:13px;"></div>
            <div class="write-row" style="height:13px;"></div>
          </div>
        </div>
      </div>
    </div>
    ${renderFooter("Tempel di kulkas atau area dapur agar seluruh pengasuh menjaga ritme yang sama", 2, 2)}
  </section>`;

  return wrapDocument("Panduan Jadwal Makan per Usia | Kidomido Anti-GTM", extraCss, page1 + page2);
}

/* ============================================================================
 * 4. RENCANA AKSI 14 HARI (rencana-aksi-14-hari.pdf)
 * ============================================================================ */
function buildRencanaAksiHtml() {
  const extraCss = `
  .phase-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .phase-card {
    border: 1.2px solid var(--border);
    border-radius: 12px;
    padding: 8px 9px;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .macro-bar {
    height: 14px;
    border-radius: 999px;
    overflow: hidden;
    display: flex;
    font-family: "Fredoka", sans-serif;
    font-size: 7.3px;
    font-weight: 700;
    color: #FFFFFF;
  }
  .tracker-table th {
    padding: 3.5px 5px;
    font-size: 7.5px;
  }
  .tracker-table td {
    padding: 2.8px 5px;
    height: 18px;
    font-size: 7.6px;
  }
  .chain-grid {
    display: grid;
    grid-template-columns: 1fr auto 1fr auto 1fr;
    gap: 5px;
    align-items: center;
  }
  .chain-step {
    border: 1px solid var(--border);
    border-radius: 9px;
    padding: 5px 7px;
    background: var(--bg);
    font-size: 7.7px;
  }
  `;

  const phases = [
    {
      num: "FASE 1 · HARI 1–3",
      title: "Jadwal Teratur & Meja Makan Bebas Layar",
      pillClass: "pill-slate",
      chipClass: "chip-slate",
      icon: ICONS.calendar,
      items: [
        "Kunci <strong>3× makan utama + 2× selingan</strong> terjadwal dengan jeda lapar 2–3 jam; di sela waktu <strong>hanya air putih</strong> (stop <em>grazing</em>).",
        "<strong>Bebas layar total:</strong> matikan TV dan jauhkan ponsel/tablet dari meja makan seluruh anggota keluarga (WHO 2019; AAP; Avery et al. 2017).",
        "Kalibrasi asupan susu sesuai usia: &lt;12 bln tanpa susu sapi murni; ≥12 bln jaga dalam batas <strong>IDAI 500–600 mL/hari</strong> (ESPGHAN &lt;500 mL/hari) di luar jam makan.",
      ],
      noteLabel: "Jam makan yang paling menantang di Hari 1–3:",
    },
    {
      num: "FASE 2 · HARI 4–7",
      title: "Ergonomi Duduk, Batas 30 Menit &amp; sDOR",
      pillClass: "pill-teal",
      chipClass: "chip-teal",
      icon: ICONS.utensils,
      items: [
        "Atur kursi makan: punggung &amp; panggul tegak stabil, meja sejajar siku, dan pasang <strong>penopang kaki (<em>footrest</em>)</strong> (Redstone &amp; West 2004; Wilson 2021).",
        "Terapkan penuh <strong>sDOR</strong> (Ellyn Satter Institute): orang tua menentukan <em>apa, kapan, di mana</em>; anak menentukan <em>mau makan/tidak &amp; seberapa banyak</em>.",
        "Hentikan suap paksa/rayuan; <strong>akhiri sesi secara netral pada 10–15 menit</strong> bila tetap menolak, batas maksimal <strong>30 menit</strong> (IDAI 2015/2016; Goday 2019).",
      ],
      noteLabel: "Perubahan suasana meja makan setelah berhenti memaksa:",
    },
    {
      num: "FASE 3 · HARI 8–11",
      title: "Food Journal &amp; Kepadatan Energi IDAI",
      pillClass: "pill-yellow",
      chipClass: "chip-yellow",
      icon: ICONS.notebook,
      items: [
        "Mulai <strong>Hari 8–14</strong>, isi <strong>Food Journal</strong> minimal 4–7 hari berturut-turut (menu, tekstur, durasi, susu mL, skor BAB mBSFS-C 1–5, dan pantau reaksi lambat 48–72 jam).",
        "Audit komposisi menu harian sesuai <strong>Tabel 2 IDAI (2020)</strong>: <strong>Karbohidrat 35–60%</strong> · <strong>Protein Hewani (Prohe) 10–15%</strong> (ESPGHAN ≤15%) · <strong>Lemak Sehat 30–45%</strong> (9 kkal/g).",
        "Pastikan sikat gigi <strong>2×/hari</strong> pasta berfluoride <strong>1.000 ppm</strong> (sebutir beras &lt;3 thn; AAPD 2025) &amp; cek kenyamanan rongga mulut.",
      ],
      noteLabel: "Tambahan lemak sehat / perbaikan kepadatan kalori:",
      hasMacroBar: true,
    },
    {
      num: "FASE 4 · HARI 12–14",
      title: "Food Chaining &amp; Evaluasi Keputusan Hari ke-14",
      pillClass: "pill-coral",
      chipClass: "chip-coral",
      icon: ICONS.sparkles,
      items: [
        "Susun <strong>1 jembatan Food Chaining</strong> kecil dari makanan yang sudah diterima ke 1 target baru (ubah 1 atribut saja: bentuk/tekstur/rasa/suhu).",
        "Lakukan paparan berulang tenang tanpa paksaan (bukti USDA NESR / Spill et al. 2019: 21 studi, 14 RCT, <em>Grade: Moderate</em>, butuh <strong>8–10 hari</strong> paparan).",
        "<strong>Hari ke-14:</strong> Timbang &amp; plot BB di Buku KIA, review Food Journal, lalu tentukan jalur pada <strong>Matriks Evaluasi Hari ke-14</strong> (Halaman 2).",
      ],
      noteLabel: "Target 1 makanan jembatan yang dicoba di Hari 12–14:",
    },
  ];

  const page1 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:7px;">
      ${renderHeader({
        pillText: "PELACAK AKSI BERTAHAP 2 MINGGU",
        pillClass: "pill-teal",
        title: "Rencana Aksi 14 Hari Anti-GTM Kidomido",
        subtitle: "Batas pengamatan gangguan makan harian minimal dalam konsensus PFD (Goday et al., 2019) adalah 2 minggu, cukup untuk menata kebiasaan secara bertahap.",
      })}

      <div class="meta-strip" style="grid-template-columns:1.2fr 0.9fr 0.9fr 0.8fr;">
        <div class="meta-field"><strong>Nama Anak:</strong><span class="fill-line"></span></div>
        <div class="meta-field"><strong>Mulai (H1):</strong><span class="fill-line"></span></div>
        <div class="meta-field"><strong>Evaluasi (H14):</strong><span class="fill-line"></span></div>
        <div class="meta-field"><strong>BB Awal:</strong><span class="fill-line"></span><span>kg</span></div>
      </div>

      <div class="card-crimson" style="padding:6px 10px;display:flex;align-items:center;gap:8px;">
        <span class="icon-chip chip-danger-solid" style="width:22px;height:22px;">${ICONS.shieldAlert}</span>
        <div style="font-size:7.9px;color:var(--navy);line-height:1.35;">
          <strong style="color:var(--danger-700);">Syarat Aman Sebelum Memulai (Cek Red Flag):</strong> Rencana ini untuk anak tanpa tanda bahaya. Jika kapan pun muncul Red Flag (kurva BB turun/datar, sulit menelan/tersedak, nyeri makan, muntah berulang, lemas/pucat, atau berhenti makan pasca-trauma), <strong>jangan tunggu Hari ke-14</strong>, segera ke Sp.A.
        </div>
      </div>

      <!-- 4 FASE CARDS -->
      <div class="phase-grid" style="flex:1;">
        ${phases
          .map(
            (p) => `
          <div class="phase-card">
            <div style="display:flex;align-items:center;gap:7px;">
              <span class="icon-chip ${p.chipClass}">${p.icon}</span>
              <div>
                <span class="eyebrow-pill ${p.pillClass}" style="margin:0 0 2px 0;font-size:7px;">${p.num}</span>
                <h2 class="card-title" style="font-size:10.5px;">${p.title}</h2>
              </div>
            </div>

            <div class="check-list" style="margin-top:2px;">
              ${p.items
                .map(
                  (txt) => `
                <div class="check-item" style="font-size:7.9px;">
                  <span class="chk chk-teal"></span>
                  <span>${txt}</span>
                </div>`
                )
                .join("")}
            </div>

            ${
              p.hasMacroBar
                ? `
            <div style="margin-top:2px;">
              <div style="font-size:7px;font-weight:600;color:var(--fg2);margin-bottom:2px;">Komposisi kalori IDAI (2020), contoh tengah rentang:</div>
              <div class="macro-bar" style="white-space:nowrap;">
                <div style="width:50%;background:var(--navy);display:flex;align-items:center;justify-content:center;">Karbo 35–60%</div>
                <div style="width:37%;background:var(--yellow);color:var(--navy);display:flex;align-items:center;justify-content:center;">Lemak 30–45%</div>
                <div style="width:13%;background:var(--teal);display:flex;align-items:center;justify-content:center;font-size:6.3px;">10–15%</div>
              </div>
              <div style="font-size:6.6px;color:var(--fg2);margin-top:2px;">Protein Hewani (Teal): <strong>10–15%</strong> total kalori harian</div>
            </div>`
                : ""
            }

            <div style="margin-top:auto;background:var(--bg);border-radius:8px;padding:5px 7px;">
              <div style="font-size:7.3px;font-weight:600;color:var(--slate-700);">${p.noteLabel}</div>
              <div class="write-row" style="height:13px;"></div>
              <div class="write-row" style="height:13px;"></div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
    ${renderFooter("Jalankan bertahap per fase. Kebiasaan yang konsisten jauh lebih membantu daripada hasil cepat.", 1, 2)}
  </section>`;

  const trackerRows = Array.from({ length: 14 }, (_, idx) => {
    const d = idx + 1;
    const phaseTag =
      d <= 3 ? "F1 · Jadwal" : d <= 7 ? "F2 · sDOR" : d <= 11 ? "F3 · Kalori" : "F4 · Chain";
    return `
      <tr>
        <td class="tabular" style="font-weight:700;color:var(--navy);width:11%;">H${d} <span style="font-weight:400;color:var(--fg3);">(__/__)</span></td>
        <td style="width:10%;font-size:7px;color:var(--slate-700);font-weight:600;">${phaseTag}</td>
        <td style="width:10%;text-align:center;"><span class="chk chk-teal"></span></td>
        <td style="width:10%;text-align:center;"><span class="chk chk-teal"></span></td>
        <td style="width:11%;text-align:center;"><span class="chk chk-teal"></span></td>
        <td style="width:11%;text-align:center;"><span class="chk chk-teal"></span></td>
        <td style="width:9%;text-align:center;color:var(--fg3);">1 2 3 4 5</td>
        <td style="width:28%;"></td>
      </tr>`;
  }).join("");

  const page2 = `
  <section class="sheet">
    <div class="sheet-body" style="gap:6.5px;">
      ${renderCompactHeader("PELACAK HARIAN & KEPUTUSAN HARI KE-14", "Log Harian H1–H14, Jembatan Food Chaining & Evaluasi Akhir", "Halaman 2")}

      <!-- DAILY 14-DAY CHECKBOX TRACKER -->
      <div class="card" style="padding:7px 9px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
          <span class="font-display" style="font-size:10.5px;font-weight:700;color:var(--navy);">Pelacak Konsistensi Harian (Hari 1 s.d. Hari 14)</span>
          <span style="font-size:7.3px;color:var(--fg2);">Centang kebiasaan yang berhasil dijalankan hari ini tanpa tekanan</span>
        </div>
        <table class="km-table tracker-table">
          <thead>
            <tr>
              <th>Hari &amp; Tgl</th>
              <th>Fokus Fase</th>
              <th style="text-align:center;">Jadwal &amp; Air</th>
              <th style="text-align:center;">Bebas Layar</th>
              <th style="text-align:center;">≤30' &amp; sDOR</th>
              <th style="text-align:center;">Padat Energi</th>
              <th style="text-align:center;">BAB 1–5</th>
              <th>Catatan Singkat / Reaksi / Momen Tenang</th>
            </tr>
          </thead>
          <tbody>
            ${trackerRows}
          </tbody>
        </table>
      </div>

      <!-- FOOD CHAINING PLANNER -->
      <div class="card" style="padding:7px 9px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
          <span class="font-display" style="font-size:10px;font-weight:700;color:var(--navy);">Perencana 1 jembatan Food Chaining (Fase 4 · ubah 1 atribut kecil dulu)</span>
          <span style="font-size:7px;color:var(--fg3);">USDA NESR (Spill et al., 2019): butuh 8–10 kali paparan tenang tanpa paksaan</span>
        </div>
        <div class="chain-grid">
          <div class="chain-step">
            <strong style="color:var(--teal-700);">1. Makanan Diterima Saat Ini:</strong>
            <div class="write-row" style="height:14px;"></div>
          </div>
          <span class="font-display" style="font-size:14px;font-weight:700;color:var(--teal);">→</span>
          <div class="chain-step" style="background:var(--yellow-100);border-color:rgba(252,191,16,0.5);">
            <strong style="color:var(--yellow-700);">2. Jembatan Antara (ubah 1 hal):</strong>
            <div class="write-row" style="height:14px;"></div>
          </div>
          <span class="font-display" style="font-size:14px;font-weight:700;color:var(--teal);">→</span>
          <div class="chain-step" style="background:var(--teal-100);border-color:rgba(18,151,122,0.45);">
            <strong style="color:var(--teal-700);">3. Makanan Target Baru:</strong>
            <div class="write-row" style="height:14px;"></div>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:7.6px;color:var(--fg2);margin-top:5px;">
          <span>Jejak Paparan Tenang (centang tiap kali ditawarkan tanpa paksaan):</span>
          <span>
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P1 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P2 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P3 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P4 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P5 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P6 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P7 &nbsp;
            <span class="chk chk-teal" style="vertical-align:middle;"></span> P8+
          </span>
        </div>
      </div>

      <!-- MATRIKS KEPUTUSAN HARI KE-14 + REFLEKSI -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="card-teal" style="padding:7px 9px;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
            <span class="chk chk-teal"></span>
            <span class="font-display" style="font-size:10px;font-weight:700;color:var(--teal-700);">KEPUTUSAN A · LANJUT PRAKTIK DI RUMAH</span>
          </div>
          <div style="font-size:7.8px;color:var(--navy);line-height:1.38;">
            • Kurva BB di Buku KIA naik mengikuti jalurnya<br/>
            • Suasana meja makan makin tenang, tanpa suap paksa<br/>
            • Tidak ada Red Flag organik maupun perilaku<br/>
            • Variasi/tekstur mulai membaik bertahap<br/>
            <strong style="color:var(--teal-700);">Langkah:</strong> Pertahankan 3 Pilar, sDOR &amp; paparan berulang.
          </div>
        </div>

        <div class="card-crimson" style="padding:7px 9px;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
            <span class="chk chk-danger"></span>
            <span class="font-display" style="font-size:10px;font-weight:700;color:var(--danger-700);">KEPUTUSAN B · JADWALKAN KONSULTASI KE Sp.A</span>
          </div>
          <div style="font-size:7.8px;color:var(--navy);line-height:1.38;">
            • Kurva BB datar/turun atau <em>weight increment</em> &lt; P5 WHO<br/>
            • Penolakan tetap berat ≥ 2 minggu (batas PFD Goday 2019)<br/>
            • Ada gejala fisik (pucat, sembelit, batuk/tersedak, nyeri)<br/>
            • Distres emosional tinggi pada anak &amp; pengasuh<br/>
            <strong style="color:var(--danger-700);">Langkah:</strong> Bawa Buku KIA + Food Journal + video makan 2–3 mnt.
          </div>
        </div>
      </div>

      <div class="card-tinted-bg" style="padding:6.5px 9px;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
        <div class="font-display" style="font-size:9.5px;font-weight:700;color:var(--navy);">Catatan refleksi Bunda dan Ayah (Hari ke-14)</div>
        <div style="display:flex;align-items:baseline;gap:6px;font-size:8px;"><strong>BB Hari ke-14 (kg) &amp; Perubahan Positif:</strong><div class="write-row" style="height:13px;"></div></div>
        <div style="display:flex;align-items:baseline;gap:6px;font-size:8px;"><strong>Hal yang masih perlu bantuan/dukungan:</strong><div class="write-row" style="height:13px;"></div></div>
        <div style="display:flex;align-items:baseline;gap:6px;font-size:8px;"><strong>Komitmen keluarga 2 minggu ke depan:</strong><div class="write-row" style="height:13px;"></div></div>
      </div>
    </div>
    ${renderFooter("Sumber: Goday et al. (2019), Ellyn Satter Institute (sDOR), IDAI (2015–2020), Spill et al. / USDA NESR (2019)", 2, 2)}
  </section>`;

  return wrapDocument("Rencana Aksi 14 Hari | Kidomido Anti-GTM", extraCss, page1 + page2);
}

/* ============================================================================
 * RUNNER: WRITE TEMP HTML, RENDER VIA CHROME HEADLESS SHELL, CLEAN UP
 * ============================================================================ */
function main() {
  if (!fs.existsSync(CHROME_BIN)) {
    throw new Error(`Chrome headless shell tidak ditemukan di: ${CHROME_BIN}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "kidomido-worksheets-"));

  const jobs = [
    {
      filename: "food-journal-7-hari.pdf",
      html: buildFoodJournalHtml(),
    },
    {
      filename: "checklist-red-flags.pdf",
      html: buildRedFlagsHtml(),
    },
    {
      filename: "jadwal-makan-per-usia.pdf",
      html: buildJadwalMakanHtml(),
    },
    {
      filename: "rencana-aksi-14-hari.pdf",
      html: buildRencanaAksiHtml(),
    },
  ];

  try {
    for (const job of jobs) {
      const htmlPath = path.join(tmpDir, job.filename.replace(/\.pdf$/, ".html"));
      const pdfPath = path.join(OUT_DIR, job.filename);
      fs.writeFileSync(htmlPath, job.html, "utf8");

      execFileSync(
        CHROME_BIN,
        [
          "--headless",
          "--disable-gpu",
          "--no-pdf-header-footer",
          `--print-to-pdf=${pdfPath}`,
          `file://${htmlPath}`,
        ],
        { stdio: "pipe" }
      );

      const stat = fs.statSync(pdfPath);
      const header = fs.readFileSync(pdfPath, { encoding: "utf8", flag: "r" }).slice(0, 5);
      if (!header.startsWith("%PDF-")) {
        throw new Error(`File PDF tidak valid: ${pdfPath}`);
      }
      console.log(`Generated ${pdfPath} (${stat.size} bytes)`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
