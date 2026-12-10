/* @ds-bundle: {"format":3,"namespace":"KidomidoDesignSystem_8d9924","components":[],"sourceHashes":{"ui_kits/etsy/etsy-lib.jsx":"5c2c25e146f2","ui_kits/etsy/lib.jsx":"1b99216bb1f0","ui_kits/etsy/listing.jsx":"3a8ba105640c","ui_kits/etsy/shop.jsx":"7d41d81311b8","ui_kits/mobile/data.jsx":"b080beab0013","ui_kits/mobile/lib.jsx":"1b99216bb1f0","ui_kits/mobile/parts.jsx":"07134c58f31c","ui_kits/mobile/screens.jsx":"3db57f5e341c","ui_kits/planner/DailyPlanner.jsx":"abc9e6a46cec","ui_kits/planner/Dashboard.jsx":"a32dcbff14d8","ui_kits/planner/Sidebar.jsx":"88e374edef2a","ui_kits/planner/Topbar.jsx":"1f084c81dc09","ui_kits/planner/lib.jsx":"1b99216bb1f0","ui_kits/social/carousel-mistakes.jsx":"1bec63f08bc5","ui_kits/social/carousel-tour.jsx":"5a7ed784943e","ui_kits/social/carousel-wins.jsx":"b38f81910def","ui_kits/social/carousel.jsx":"235a957b3f3f","ui_kits/social/lib.jsx":"1b99216bb1f0","ui_kits/social/posts-extra.jsx":"17bba5576ee4","ui_kits/social/posts.jsx":"e92598e82442","ui_kits/website/Features.jsx":"8d37544e5ba6","ui_kits/website/Footer.jsx":"a72c38dfb5f5","ui_kits/website/Header.jsx":"b6c2e0ba5640","ui_kits/website/Hero.jsx":"237ce262de1a","ui_kits/website/Promo.jsx":"8cc5e2fe68c8","ui_kits/website/Showcase.jsx":"1401806e9837","ui_kits/website/lib.jsx":"1b99216bb1f0"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KidomidoDesignSystem_8d9924 = window.KidomidoDesignSystem_8d9924 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/etsy/etsy-lib.jsx
try { (() => {
/* global React, K, Icon */
// Shared Etsy-kit primitives: brand lockup, instant-download badge, stars,
// compatibility chips, and a reusable Kidomido learning-dashboard mock.

const ASSET = '../../assets/';
function ELockup({
  dark,
  scale = 1
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16 * scale
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'logo-mark.svg',
    alt: "",
    style: {
      height: 72 * scale,
      width: 72 * scale
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 36 * scale,
      color: dark ? '#fff' : K.navy
    }
  }, "Kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12.5 * scale,
      letterSpacing: '.22em',
      color: K.teal,
      marginTop: 5 * scale
    }
  }, "KELAS PARENTING")));
}

// The single most important Etsy signal for a digital product.
function InstantBadge({
  scale = 1,
  light
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12 * scale,
      background: light ? '#fff' : K.teal100,
      color: light ? K.teal700 : K.teal700,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26 * scale,
      letterSpacing: '.04em',
      padding: `${13 * scale}px ${26 * scale}px`,
      borderRadius: 999,
      boxShadow: light ? '0 8px 22px rgba(0,0,0,.22)' : 'none',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play-circle",
    size: 28 * scale,
    color: K.teal700
  }), " AKSES INSTAN");
}
function Stars({
  n = 5,
  size = 30,
  color = K.yellow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      gap: size * 0.18
    }
  }, Array.from({
    length: n
  }).map((_, i) => /*#__PURE__*/React.createElement(Icon, {
    key: i,
    name: "star",
    size: size,
    color: color,
    style: {
      fill: color
    }
  })));
}
function CompatChip({
  label,
  tint,
  strong,
  icon
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      background: tint,
      color: strong,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '20px 32px',
      borderRadius: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 34,
    color: strong
  }), " ", label);
}

// Reusable learning-dashboard mock inside a browser window frame.
function MockDash({
  width = 1180,
  compact = false
}) {
  const scale = width / 1180;
  const donut = `conic-gradient(${K.teal} 0 38%, ${K.coral} 38% 60%, ${K.yellow} 60% 78%, ${K.blue} 78% 90%, ${K.navy300} 90% 100%)`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      borderRadius: 24 * scale,
      overflow: 'hidden',
      background: '#fff',
      boxShadow: '0 40px 80px rgba(26,39,68,.22)',
      border: `1px solid ${K.border}`,
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56 * scale,
      background: '#EDECE6',
      display: 'flex',
      alignItems: 'center',
      gap: 12 * scale,
      padding: `0 ${24 * scale}px`
    }
  }, [K.coral, K.yellow, K.teal].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      width: 16 * scale,
      height: 16 * scale,
      borderRadius: 999,
      background: c
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 18 * scale,
      flex: 1,
      maxWidth: 520 * scale,
      height: 30 * scale,
      background: '#fff',
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      padding: `0 ${18 * scale}px`,
      fontFamily: K.body,
      fontSize: 16 * scale,
      color: K.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 15 * scale,
    color: K.teal,
    style: {
      marginRight: 8 * scale
    }
  }), " kidomido.id/kelas \u2014 Dashboard Belajar")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 36 * scale,
      background: K.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 26 * scale
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 40 * scale,
      color: K.navy
    }
  }, "Dashboard Belajar"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 24 * scale,
      color: K.fg3
    }
  }, "Desember 2026")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 22 * scale,
      marginBottom: 26 * scale
    }
  }, [['Modul', '4/5', K.teal700, '+1'], ['Porsi habis', '68%', K.coral700, '+9%'], ['Streak', '12 hari', K.navy, '+5']].map(([l, v, c, d]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: '#fff',
      borderRadius: 20 * scale,
      padding: `${24 * scale}px ${26 * scale}px`,
      boxShadow: '0 2px 10px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 20 * scale,
      color: K.fg3,
      textTransform: 'uppercase',
      letterSpacing: '.05em'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 52 * scale,
      color: c,
      marginTop: 8 * scale
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontWeight: 600,
      fontSize: 19 * scale,
      color: K.teal700,
      marginTop: 4 * scale
    }
  }, d, " vs bulan lalu")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 22 * scale
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20 * scale,
      padding: 28 * scale,
      boxShadow: '0 2px 10px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 24 * scale,
      color: K.navy,
      marginBottom: 14 * scale
    }
  }, "Pola makan mingguan"), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 130",
    style: {
      width: '100%',
      height: 150 * scale
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.teal,
    strokeWidth: "5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "8,104 56,74 104,86 152,46 200,58 256,24 312,36"
  }), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.coral,
    strokeWidth: "5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "8,118 56,110 104,98 152,104 200,86 256,92 312,76"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20 * scale,
      padding: 28 * scale,
      boxShadow: '0 2px 10px rgba(26,39,68,.06)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 24 * scale,
      color: K.navy,
      marginBottom: 14 * scale,
      alignSelf: 'flex-start'
    }
  }, "Progres kelas"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 150 * scale,
      height: 150 * scale,
      borderRadius: '50%',
      background: donut,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 38 * scale,
      background: '#fff',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 30 * scale,
      color: K.navy
    }
  }, "80%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 14 * scale,
      color: K.fg3
    }
  }, "selesai")))))));
}
Object.assign(window, {
  ASSET,
  ELockup,
  InstantBadge,
  Stars,
  CompatChip,
  MockDash
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/etsy/etsy-lib.jsx", error: String((e && e.message) || e) }); }

// ui_kits/etsy/lib.jsx
try { (() => {
/* global React */
// Shared primitives for the Kidomido UI kits.

const K = {
  navy: '#1A2744',
  navy500: '#2E3E60',
  navy300: '#6B7894',
  blue: '#5B6B8F',
  blue700: '#45557A',
  blue100: '#E8EBF2',
  teal: '#12977A',
  teal700: '#0E7C64',
  teal100: '#D5F1E8',
  coral: '#FF5757',
  coral700: '#E5483F',
  coral100: '#FFE4E0',
  yellow: '#FCBF10',
  yellow700: '#C99300',
  yellow100: '#FFF2C7',
  bg: '#F6F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F0EA',
  border: '#E7E5DD',
  fg1: '#1A2744',
  fg2: '#4A546B',
  fg3: '#8A91A3',
  display: "'Fredoka', system-ui, sans-serif",
  body: "'Poppins', system-ui, sans-serif"
};

// Lucide-backed icon. Re-renders SVG on each paint so it survives React updates.
function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      if (color) svg.style.color = color;
    }
  });
  return React.createElement('span', {
    ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  });
}

// Decorative confetti scatter — sparse, brand-colored, edge-placed.
function Confetti({
  items
}) {
  const palette = [K.blue, K.teal, K.coral, K.yellow];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, items.map((it, idx) => {
    const c = it.color || palette[idx % palette.length];
    const base = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      width: it.s || 16,
      height: it.s || 16,
      background: c,
      borderRadius: it.round ? '50%' : 5,
      transform: `rotate(${it.r || 0}deg)`,
      opacity: it.o ?? 1
    };
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: base
    });
  }));
}

// Primary / secondary / promo / navy / ghost button.
function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const variants = {
    primary: {
      bg: K.teal,
      color: '#fff',
      shadow: '0 8px 20px rgba(18,151,122,.32)',
      hoverBg: K.teal700
    },
    promo: {
      bg: K.coral,
      color: '#fff',
      shadow: '0 8px 20px rgba(255,87,87,.32)',
      hoverBg: K.coral700
    },
    navy: {
      bg: K.navy,
      color: '#fff',
      shadow: '0 6px 16px rgba(26,39,68,.2)',
      hoverBg: K.navy500
    },
    secondary: {
      bg: '#fff',
      color: K.blue700,
      border: `1.5px solid ${K.blue}`,
      hoverBg: K.blue100
    },
    ghost: {
      bg: 'transparent',
      color: K.navy,
      hoverBg: 'rgba(26,39,68,.06)'
    }
  };
  const v = variants[variant];
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 16px' : '11px 22px';
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 14.5;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: fs,
      border: v.border || 'none',
      background: hover && v.hoverBg ? v.hoverBg : v.bg,
      color: v.color,
      cursor: 'pointer',
      borderRadius: 12,
      padding: pad,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: down ? '0 2px 8px rgba(18,151,122,.25)' : hover ? v.shadow ? v.shadow.replace('20px', '26px') : 'none' : v.shadow || 'none',
      transform: down ? 'scale(.97)' : hover ? 'translateY(-2px)' : 'none',
      transition: 'all .18s cubic-bezier(.2,.8,.2,1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: fs + 3
  }), children);
}
Object.assign(window, {
  K,
  Icon,
  Confetti,
  Button
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/etsy/lib.jsx", error: String((e && e.message) || e) }); }

// ui_kits/etsy/listing.jsx
try { (() => {
/* global React, K, Icon, Confetti, ELockup, InstantBadge, Stars, CompatChip, MockDash, ASSET */
// Etsy listing gallery — the 9 images a buyer swipes through on the listing page.
// Native size 2000×1500 (4:3, Etsy's recommended ratio). Product: the Anti-GTM
// course + printable Food Journal & MPASI planner bundle.

const W = 2000,
  H = 1500;
function SlideCanvas({
  bg,
  children,
  pad = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: W,
      height: H,
      background: bg || K.navy,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body,
      padding: pad ? 130 : 0,
      boxSizing: 'border-box'
    }
  }, children);
}
function VerbHead({
  children,
  size = 118,
  dark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.02,
      color: dark ? '#fff' : K.navy,
      letterSpacing: '-0.01em'
    }
  }, children);
}

// ── 0 · Main thumbnail ────────────────────────────────────────────────────
function SlideHero() {
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.navy,
    pad: false
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 150,
      y: 150,
      s: 40,
      r: 14,
      color: K.blue
    }, {
      x: 1780,
      y: 120,
      s: 30,
      r: -10,
      color: K.coral
    }, {
      x: 110,
      y: 1150,
      s: 26,
      r: 20,
      color: K.yellow,
      round: true
    }, {
      x: 1840,
      y: 1180,
      s: 34,
      r: 12,
      color: K.teal
    }, {
      x: 960,
      y: 90,
      s: 20,
      r: 0,
      color: K.coral,
      round: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 110,
      left: 130
    }
  }, /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 340,
      left: 130,
      width: 880
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 32,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase',
      marginBottom: 22
    }
  }, "Kelas Anti-GTM + Food Journal"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 122
  }, "Jam makan", /*#__PURE__*/React.createElement("br", null), "jadi lebih", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "tenang")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 35,
      color: 'rgba(255,255,255,.96)',
      marginTop: 30,
      lineHeight: 1.4,
      maxWidth: 720
    }
  }, "Kelas video 5 modul, food journal harian & MPASI planner \u2014 untuk Bunda dengan si kecil 6 bln\u20137 thn."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 38
    }
  }, /*#__PURE__*/React.createElement(InstantBadge, {
    scale: 1.05,
    light: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 80,
      top: 420,
      width: 880,
      transform: 'rotate(3deg)'
    }
  }, /*#__PURE__*/React.createElement(MockDash, {
    width: 880
  })), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-heart.svg',
    alt: "",
    style: {
      position: 'absolute',
      right: 80,
      bottom: 70,
      width: 280
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 130,
      bottom: 96,
      display: 'flex',
      alignItems: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 74,
      color: K.teal
    }
  }, "Rp149rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: 'rgba(255,255,255,.4)',
      textDecoration: 'line-through'
    }
  }, "Rp298rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '12px 24px',
      borderRadius: 999,
      marginLeft: 8
    }
  }, "HEMAT 50%")));
}

// ── 1 · What's included ───────────────────────────────────────────────────
function SlideIncluded() {
  const items = [['play-circle', '5 Modul Video', '40+ video singkat 5–10 menit'], ['notebook-pen', 'Food Journal', 'Catatan makan harian, siap cetak'], ['calendar-days', 'MPASI Planner', 'Menu mingguan sesuai tahapan usia'], ['utensils', 'Feeding Rules', 'Aturan makan yang bikin suasana netral'], ['alert-triangle', 'Cek Red Flags', 'Kapan perlu ke dokter anak'], ['messages-square', 'Live Q&amp;A', 'Sesi tanya jawab bulanan']];
  const tints = [K.teal100, K.blue100, K.coral100, K.yellow100, K.teal100, K.blue100];
  const strong = [K.teal700, K.blue700, K.coral700, K.yellow700, K.teal700, K.blue700];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.teal700,
      textTransform: 'uppercase'
    }
  }, "Yang Bunda dapat"), /*#__PURE__*/React.createElement(VerbHead, {
    size: 108
  }, "6 materi,", /*#__PURE__*/React.createElement("br", null), "satu paket rapi")), /*#__PURE__*/React.createElement(ELockup, {
    scale: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 34,
      marginTop: 70
    }
  }, items.map(([ic, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      borderRadius: 26,
      padding: 42,
      boxShadow: '0 8px 26px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96,
      height: 96,
      borderRadius: 999,
      background: tints[i],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 48,
    color: strong[i]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 40,
      color: K.navy
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 27,
      color: K.fg2,
      marginTop: 12,
      lineHeight: 1.4
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  })))));
}

// ── 2 · Big product showcase ──────────────────────────────────────────────
function SlideShowcase() {
  const callouts = [['Progres tercatat otomatis', K.teal700, K.teal100], ['Grafik pola makan', K.coral700, K.coral100], ['Bekal konsultasi dokter', K.blue700, K.blue100]];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: '#fff'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 520,
      background: K.navy
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Intip isinya"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 104
  }, "Rapi, hangat &", /*#__PURE__*/React.createElement("br", null), "gampang diikuti")), /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 80,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(MockDash, {
    width: 1320
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 130,
      right: 130,
      bottom: 90,
      display: 'flex',
      gap: 26,
      justifyContent: 'center'
    }
  }, callouts.map(([t, c, bgc]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      background: bgc,
      color: c,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '18px 30px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 28,
    color: c
  }), " ", t))));
}

// ── 3 · How instant download works ────────────────────────────────────────
function SlideHowItWorks() {
  const steps = [['shopping-bag', 'Beli &amp; bayar', 'Checkout aman — tanpa perlu install aplikasi.'], ['mail', 'Terima akses', 'Link kelas &amp; file printable langsung dikirim.'], ['play-circle', 'Mulai belajar', 'Buka link, login, dan tonton Modul 1 hari ini juga.']];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.teal
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: 'rgba(255,255,255,.8)',
      textTransform: 'uppercase'
    }
  }, "Cara aksesnya"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 108
  }, "Siap dalam", /*#__PURE__*/React.createElement("br", null), "3 langkah")), /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 34,
      marginTop: 80
    }
  }, steps.map(([ic, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      borderRadius: 28,
      padding: 46,
      position: 'relative',
      boxShadow: '0 16px 40px rgba(26,39,68,.16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -34,
      left: 46,
      width: 80,
      height: 80,
      borderRadius: 999,
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 110,
      height: 110,
      borderRadius: 26,
      background: K.teal100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '36px 0 28px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 56,
    color: K.teal700
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 42,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 28,
      color: K.fg2,
      marginTop: 14,
      lineHeight: 1.45
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  })))), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-journal.svg',
    alt: "",
    style: {
      position: 'absolute',
      right: 110,
      bottom: 20,
      width: 230
    }
  }));
}

// ── 4 · Why you'll love it (benefits) ─────────────────────────────────────
function SlideBenefits() {
  const rows = [['stethoscope', 'Berbasis panduan WHO &amp; IDAI', 'Sains dijelaskan dengan bahasa sehari-hari, tanpa istilah ribet.'], ['clock', 'Video 5–10 menit', 'Bisa ditonton sambil si kecil tidur siang.'], ['smartphone', 'Belajar dari HP', 'Akses dari HP, tablet atau laptop — kapan saja.'], ['infinity', 'Sekali bayar, akses selamanya', 'Termasuk update materi gratis — tanpa langganan.']];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.coral700,
      textTransform: 'uppercase'
    }
  }, "Kenapa Bunda suka"), /*#__PURE__*/React.createElement(VerbHead, {
    size: 108
  }, "Lebih tenang,", /*#__PURE__*/React.createElement("br", null), "tanpa drama")), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-sprout.svg',
    alt: "",
    style: {
      width: 230
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 32,
      marginTop: 64
    }
  }, rows.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 30,
      background: '#fff',
      borderRadius: 26,
      padding: 40,
      boxShadow: '0 8px 26px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 92,
      height: 92,
      borderRadius: 22,
      background: K.teal100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 46,
    color: K.teal700
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 26,
      color: K.fg2,
      marginTop: 10,
      lineHeight: 1.45
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  }))))));
}

// ── 5 · Reviews / social proof ────────────────────────────────────────────
function SlideReviews() {
  const reviews = [['Akhirnya jam makan nggak drama lagi. Materinya jelas banget!', 'Maya R.', K.teal100], ['Food journal-nya bikin aku paham pola makan si kecil. Dokter juga terbantu.', 'Dewi K.', K.coral100], ['Videonya singkat, pas buat ibu bekerja. Si kecil mulai mau coba sayur.', 'Putri S.', K.blue100]];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 700,
      height: 700,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)',
      right: -180,
      top: -180
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Stars, {
    size: 56
  }), /*#__PURE__*/React.createElement(VerbHead, {
    size: 104
  }, "Dipercaya ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "1.200+"), /*#__PURE__*/React.createElement("br", null), "Bunda"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 32,
      color: K.fg2,
      marginTop: 18
    }
  }, "\u2605 4,9 rata-rata rating kelas")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 30,
      marginTop: 70
    }
  }, reviews.map(([q, who, tint]) => /*#__PURE__*/React.createElement("div", {
    key: who,
    style: {
      background: '#fff',
      borderRadius: 26,
      padding: 40,
      boxShadow: '0 8px 26px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement(Stars, {
    size: 32
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 33,
      color: K.navy,
      marginTop: 20,
      lineHeight: 1.3
    }
  }, "\u201C", q, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 999,
      background: tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 26,
      color: K.navy
    }
  }, who[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontWeight: 600,
      fontSize: 26,
      color: K.fg2
    }
  }, who))))));
}

// ── 6 · Compatibility ─────────────────────────────────────────────────────
function SlideCompat() {
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.navy
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 160,
      y: 200,
      s: 30,
      r: 14,
      color: K.blue
    }, {
      x: 1780,
      y: 240,
      s: 24,
      r: -10,
      color: K.coral
    }, {
      x: 1820,
      y: 1180,
      s: 30,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Belajar di mana saja"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 112
  }, "HP, tablet", /*#__PURE__*/React.createElement("br", null), "& laptop siap")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      justifyContent: 'center',
      flexWrap: 'wrap',
      marginTop: 80
    }
  }, /*#__PURE__*/React.createElement(CompatChip, {
    label: "Aplikasi web",
    tint: "#fff",
    strong: K.teal700,
    icon: "globe"
  }), /*#__PURE__*/React.createElement(CompatChip, {
    label: "PDF siap cetak",
    tint: "#fff",
    strong: K.blue700,
    icon: "printer"
  }), /*#__PURE__*/React.createElement(CompatChip, {
    label: "HP & tablet",
    tint: "#fff",
    strong: K.coral700,
    icon: "smartphone"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: 30,
      marginTop: 70,
      maxWidth: 1280,
      margin: '70px auto 0'
    }
  }, [['Tanpa install aplikasi', 'Langsung dari browser.'], ['Tanpa biaya bulanan', 'Sekali bayar, akses selamanya.'], ['Bisa dicetak', 'Food journal &amp; planner format A4.'], ['Update gratis', 'Materi baru masuk otomatis.']].map(([t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      background: 'rgba(255,255,255,.07)',
      border: '1px solid rgba(255,255,255,.12)',
      borderRadius: 22,
      padding: '28px 34px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 60,
      height: 60,
      borderRadius: 999,
      background: K.teal,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 34,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      color: '#fff'
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 25,
      color: 'rgba(255,255,255,.7)',
      marginTop: 4
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  }))))));
}

// ── 7 · Bundle value / pricing ────────────────────────────────────────────
function SlideBundle() {
  const incl = ['5 modul video', 'Food journal harian', 'MPASI planner', 'Feeding rules', 'Checklist Red Flags', 'Live Q&amp;A bulanan', 'Sertifikat kelas', 'Update materi gratis'];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 60,
      height: '100%',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.coral700,
      textTransform: 'uppercase'
    }
  }, "Paket lengkap"), /*#__PURE__*/React.createElement(VerbHead, {
    size: 100
  }, "Semuanya,", /*#__PURE__*/React.createElement("br", null), "satu harga"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 18
    }
  }, incl.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 999,
      background: K.teal100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 26,
    color: K.teal700
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 28,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      borderRadius: 36,
      padding: 64,
      textAlign: 'center',
      boxShadow: '0 30px 70px rgba(26,39,68,.25)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 40,
      right: 40,
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      padding: '12px 22px',
      borderRadius: 999
    }
  }, "HEMAT 50%"), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-star.svg',
    alt: "",
    style: {
      width: 260,
      margin: '0 auto'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'center',
      gap: 20,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 130,
      color: K.teal
    }
  }, "Rp149rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 48,
      color: 'rgba(255,255,255,.4)',
      textDecoration: 'line-through'
    }
  }, "Rp298rb")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 28,
      color: 'rgba(255,255,255,.75)',
      marginTop: 8
    }
  }, "8 materi \xB7 akses instan"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(InstantBadge, {
    scale: 1.05,
    light: true
  })))));
}

// ── 8 · Final CTA / thank you ─────────────────────────────────────────────
function SlideCTA() {
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.navy,
    pad: false
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 200,
      y: 200,
      s: 40,
      r: 14,
      color: K.blue
    }, {
      x: 1740,
      y: 160,
      s: 30,
      r: -10,
      color: K.coral
    }, {
      x: 150,
      y: 1180,
      s: 28,
      r: 20,
      color: K.yellow,
      round: true
    }, {
      x: 1800,
      y: 1200,
      s: 34,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: 120
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-heart.svg',
    alt: "",
    style: {
      width: 340
    }
  }), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 128
  }, "Siap mulai", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "belajar?")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 38,
      color: 'rgba(255,255,255,.96)',
      marginTop: 26,
      maxWidth: 1100
    }
  }, "Tekan \u201CTambah ke keranjang\u201D, akses langsung aktif, dan mulai Modul 1 hari ini."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44,
      background: K.teal,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 46,
      padding: '30px 64px',
      borderRadius: 22,
      boxShadow: '0 16px 40px rgba(18,151,122,.4)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-cart",
    size: 46,
    color: "#fff"
  }), " Tambah ke keranjang \u2014 Rp149rb"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30,
      fontFamily: K.body,
      fontSize: 26,
      color: 'rgba(255,255,255,.6)'
    }
  }, "Akses instan \xB7 Seumur hidup \xB7 Update gratis")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 70,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 0.85
  })));
}
const LISTING = [SlideHero, SlideIncluded, SlideShowcase, SlideHowItWorks, SlideBenefits, SlideReviews, SlideCompat, SlideBundle, SlideCTA];
const LISTING_LABELS = ['Main thumbnail', "What's included", 'Product showcase', 'How it works', "Why you'll love it", 'Reviews', 'Compatibility', 'Bundle & price', 'Add to cart'];
const LISTING_COUNT = LISTING.length;
function ListingSlide({
  index
}) {
  const C = LISTING[index] || LISTING[0];
  return /*#__PURE__*/React.createElement(C, null);
}
Object.assign(window, {
  ListingSlide,
  LISTING_COUNT,
  LISTING_LABELS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/etsy/listing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/etsy/shop.jsx
try { (() => {
/* global React, K, Icon, Confetti, ELockup, InstantBadge, Stars, MockDash, ASSET */
// Etsy shop branding + extras: cover banner, shop icon, sale-badge stickers,
// the thank-you / review-request insert delivered inside the download, and a
// "you may also like" cross-sell image.

// ── Shop cover banner · 1600×400 (Etsy 4:1) ───────────────────────────────
function ShopBanner() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1600,
      height: 400,
      background: K.navy,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 120,
      y: 70,
      s: 26,
      r: 14,
      color: K.blue
    }, {
      x: 760,
      y: 40,
      s: 18,
      r: -10,
      color: K.coral,
      round: true
    }, {
      x: 1180,
      y: 300,
      s: 22,
      r: 12,
      color: K.yellow
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 80,
      top: '50%',
      transform: 'translateY(-50%)'
    }
  }, /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 1.25
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 27,
      color: 'rgba(255,255,255,.78)',
      marginTop: 26,
      maxWidth: 640,
      lineHeight: 1.4
    }
  }, "Kelas parenting untuk Bunda ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.blue,
      fontWeight: 600
    }
  }, "belajar"), ", ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal,
      fontWeight: 600
    }
  }, "praktik"), " & ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.coral,
      fontWeight: 600
    }
  }, "tumbuh bareng"), " si kecil."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(InstantBadge, {
    scale: 0.9,
    light: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 70,
      top: 40,
      transform: 'rotate(5deg)'
    }
  }, /*#__PURE__*/React.createElement(MockDash, {
    width: 560
  })), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-heart.svg',
    alt: "",
    style: {
      position: 'absolute',
      right: 30,
      bottom: 10,
      width: 200
    }
  }));
}

// ── Shop icon · 500×500 ───────────────────────────────────────────────────
function ShopIcon() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 500,
      height: 500,
      background: K.navy,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 420,
      height: 420,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#FFFFFF,#F6F7F4 60%,rgba(246,247,244,0) 72%)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'logo-mark.svg',
    alt: "",
    style: {
      position: 'relative',
      width: 300,
      height: 300
    }
  }));
}

// ── Sale-badge stickers · shown on a board ────────────────────────────────
function Scallop({
  size,
  color
}) {
  const teeth = 24,
    r = size / 2;
  const dots = Array.from({
    length: teeth
  }).map((_, i) => {
    const a = i / teeth * Math.PI * 2;
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: r + Math.cos(a) * r,
      cy: r + Math.sin(a) * r,
      r: size * 0.055,
      fill: color
    });
  });
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      position: 'absolute',
      inset: 0
    }
  }, dots);
}
function BadgeRosette({
  big,
  small,
  color = K.coral
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 300,
      height: 300,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Scallop, {
    size: 300,
    color: color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 256,
      height: 256,
      borderRadius: '50%',
      background: color,
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 16px 36px rgba(26,39,68,.18)',
      border: '4px dashed rgba(255,255,255,.55)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 96,
      lineHeight: .9
    }
  }, big), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.08em',
      marginTop: 4
    }
  }, small)));
}
function BadgeRibbon({
  text,
  sub,
  color = K.yellow700
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "award",
    size: 66,
    color: color,
    style: {
      fill: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: color,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 46,
      letterSpacing: '.04em',
      padding: '20px 44px',
      borderRadius: 14,
      boxShadow: '0 12px 28px rgba(26,39,68,.16)'
    }
  }, text), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 24,
      color: K.fg2
    }
  }, sub));
}
function BadgeStarburst({
  text,
  color = K.teal
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 280,
      height: 280,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: color,
      clipPath: 'polygon(50% 0%, 61% 16%, 79% 9%, 79% 28%, 98% 27%, 87% 43%, 100% 57%, 82% 62%, 88% 81%, 69% 77%, 64% 96%, 50% 84%, 36% 96%, 31% 77%, 12% 81%, 18% 62%, 0% 57%, 13% 43%, 2% 27%, 21% 28%, 21% 9%, 39% 16%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center',
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 42,
      lineHeight: 1,
      padding: 20
    },
    dangerouslySetInnerHTML: {
      __html: text
    }
  }));
}
function SaleBadges() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1600,
      height: 540,
      background: K.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      gap: 40,
      fontFamily: K.body,
      padding: 60,
      boxSizing: 'border-box',
      backgroundImage: 'radial-gradient(rgba(26,39,68,.06) 2px, transparent 2px)',
      backgroundSize: '28px 28px'
    }
  }, /*#__PURE__*/React.createElement(BadgeRosette, {
    big: "50%",
    small: "HEMAT",
    color: K.coral
  }), /*#__PURE__*/React.createElement(BadgeStarburst, {
    text: "KELAS<br/>BARU",
    color: K.teal
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 40,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(BadgeRibbon, {
    text: "TERLARIS",
    sub: "Favorit para Bunda",
    color: K.yellow700
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '18px 34px',
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play-circle",
    size: 32,
    color: "#fff"
  }), " AKSES INSTAN")));
}

// ── Thank-you / review insert · 1240×1754 (A4 portrait, delivered in download)
function ThankYouCard() {
  const steps = [['Buka riwayat pembelian', 'Masuk ke Akun → Pembelian &amp; ulasan.'], ['Cari pesanan ini', 'Cari nama Kidomido.'], ['Beri ulasan ★★★★★', 'Satu-dua kalimat sangat membantu Bunda lain.']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1240,
      height: 1754,
      background: '#fff',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body,
      padding: 96,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 560,
      background: K.teal100
    }
  }), /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 120,
      y: 110,
      s: 24,
      r: 14,
      color: K.blue
    }, {
      x: 1060,
      y: 90,
      s: 20,
      r: -10,
      color: K.coral,
      round: true
    }, {
      x: 1080,
      y: 430,
      s: 22,
      r: 12,
      color: K.yellow
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(ELockup, {
    scale: 1.1
  })), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-star.svg',
    alt: "",
    style: {
      position: 'relative',
      display: 'block',
      width: 320,
      margin: '30px auto 10px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center',
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 96,
      color: K.navy
    }
  }, "Terima kasih, ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.coral
    }
  }, "Bun!")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 34,
      color: K.fg2,
      marginTop: 14,
      maxWidth: 880,
      marginLeft: 'auto',
      marginRight: 'auto',
      lineHeight: 1.45
    }
  }, "Akses kelas Bunda sudah aktif. Semoga jam makan si kecil jadi lebih tenang mulai minggu ini.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: K.bg,
      borderRadius: 28,
      padding: '44px 56px',
      marginTop: 50
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 30
    }
  }, /*#__PURE__*/React.createElement(Stars, {
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 52,
      color: K.navy,
      marginTop: 14
    }
  }, "Suka kelasnya? Beri ulasan")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 26
    }
  }, steps.map(([t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 26
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 72,
      height: 72,
      borderRadius: 999,
      background: K.teal,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 38,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 27,
      color: K.fg2,
      marginTop: 2
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      right: 96,
      bottom: 80,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 32,
      color: K.navy
    }
  }, "Butuh bantuan? Kirim pesan kapan saja \u2014 kami siap membantu."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 26,
      color: K.fg3,
      marginTop: 10
    }
  }, "@kidomido \xB7 kidomido.id")));
}

// ── Cross-sell · "You may also like" · 2000×1500 ──────────────────────────
function CrossSell() {
  const items = [['soup', 'MPASI Pertama', K.coral100, K.coral700, 'Rp129rb'], ['moon', 'Tidur Nyenyak', K.blue100, K.blue700, 'Rp99rb'], ['sprout', 'Tumbuh Kembang', K.teal100, K.teal700, 'Rp149rb'], ['puzzle', 'Main & Stimulasi', K.yellow100, K.yellow700, 'Rp99rb']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 2000,
      height: 1500,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body,
      padding: 130,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.teal700,
      textTransform: 'uppercase'
    }
  }, "Kelas lainnya"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 108,
      color: K.navy,
      lineHeight: 1.02,
      marginTop: 8
    }
  }, "Bunda mungkin ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "suka"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 34,
      marginTop: 80
    }
  }, items.map(([ic, t, tint, strong, price]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      borderRadius: 28,
      padding: 44,
      textAlign: 'center',
      boxShadow: '0 10px 30px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 150,
      height: 150,
      borderRadius: 30,
      background: tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 30px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 76,
    color: strong
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      color: K.navy
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 24,
      color: K.fg3,
      marginTop: 8
    }
  }, "Video + printable"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 46,
      color: strong,
      marginTop: 18
    }
  }, price)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 70,
      textAlign: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      color: K.navy
    }
  }, "Ambil paket hemat \u2014 kunjungi kidomido.id"));
}
Object.assign(window, {
  ShopBanner,
  ShopIcon,
  SaleBadges,
  ThankYouCard,
  CrossSell
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/etsy/shop.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/data.jsx
try { (() => {
/* global React */
// Course catalog for the Kidomido mobile PWA kit. Every class is sold on its own;
// new classes ship in stages, so some carry status 'soon'.
const IL = '../../assets/illustrations/';
const COURSES = [{
  id: 'gtm',
  title: 'Anti-GTM',
  sub: 'Si kecil lahap tanpa drama',
  age: '6–24 bln',
  mod: 5,
  vid: 42,
  price: 149,
  was: 298,
  illo: 'bowl',
  tint: '#FFF2C7',
  c: '#FF5757',
  status: 'live',
  rating: 4.9,
  buyers: '2,1rb'
}, {
  id: 'sleep',
  title: 'Sleep Training',
  sub: 'Tidur nyenyak, Bunda ikut istirahat',
  age: '0–3 thn',
  mod: 6,
  vid: 38,
  price: 149,
  was: 298,
  illo: 'moon',
  tint: '#E8EBF2',
  c: '#5B6B8F',
  status: 'live',
  rating: 4.8,
  buyers: '1,4rb'
}, {
  id: 'monte',
  title: 'Montessori di Rumah',
  sub: 'Main yang bikin mandiri',
  age: '1–6 thn',
  mod: 7,
  vid: 51,
  price: 179,
  was: 349,
  illo: 'blocks',
  tint: '#FFE4E0',
  c: '#C99300',
  status: 'live',
  rating: 4.9,
  buyers: '980'
}, {
  id: 'fonik',
  title: 'Fonik & Speak Training',
  sub: 'Bantu si kecil lancar bicara',
  age: '2–7 thn',
  mod: 6,
  vid: 44,
  price: 179,
  was: 349,
  illo: 'speech',
  tint: '#D5F1E8',
  c: '#12977A',
  status: 'live',
  rating: 4.8,
  buyers: '760'
}, {
  id: 'emosi',
  title: 'Mengatasi Tantrum & Emosi',
  sub: 'Tenang dulu, baru bicara',
  age: '1–7 thn',
  mod: 5,
  vid: 36,
  price: 149,
  was: 298,
  illo: 'cloud',
  tint: '#FDE8E7',
  c: '#D93B3B',
  status: 'live',
  rating: 4.9,
  buyers: '1,1rb'
}, {
  id: 'stim',
  title: 'Stimulasi & Pengganti Screen Time',
  sub: 'Ide main 15 menit tiap hari',
  age: '0–7 thn',
  mod: 6,
  vid: 40,
  price: 149,
  was: 298,
  illo: 'puzzle',
  tint: '#FFF2C7',
  c: '#5B6B8F',
  status: 'live',
  rating: 4.7,
  buyers: '640'
}, {
  id: 'potty',
  title: 'Toilet Training',
  sub: 'Lepas popok tanpa drama',
  age: '18 bln–4 thn',
  mod: 4,
  vid: 28,
  price: 129,
  was: 258,
  illo: 'potty',
  tint: '#D5F1E8',
  c: '#12977A',
  status: 'soon'
}, {
  id: 'calis',
  title: 'Calistung & Persiapan Sekolah',
  sub: 'Siap masuk SD dengan percaya diri',
  age: '4–7 thn',
  mod: 8,
  vid: 60,
  price: 199,
  was: 398,
  illo: 'backpack',
  tint: '#FFE4E0',
  c: '#FF5757',
  status: 'soon'
}];
const AGES = ['Semua usia', '0–1 thn', '1–3 thn', '3–5 thn', '5–7 thn'];
const rp = n => 'Rp' + n + 'rb';
Object.assign(window, {
  IL,
  COURSES,
  AGES,
  rp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/lib.jsx
try { (() => {
/* global React */
// Shared primitives for the Kidomido UI kits.

const K = {
  navy: '#1A2744',
  navy500: '#2E3E60',
  navy300: '#6B7894',
  blue: '#5B6B8F',
  blue700: '#45557A',
  blue100: '#E8EBF2',
  teal: '#12977A',
  teal700: '#0E7C64',
  teal100: '#D5F1E8',
  coral: '#FF5757',
  coral700: '#E5483F',
  coral100: '#FFE4E0',
  yellow: '#FCBF10',
  yellow700: '#C99300',
  yellow100: '#FFF2C7',
  bg: '#F6F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F0EA',
  border: '#E7E5DD',
  fg1: '#1A2744',
  fg2: '#4A546B',
  fg3: '#8A91A3',
  display: "'Fredoka', system-ui, sans-serif",
  body: "'Poppins', system-ui, sans-serif"
};

// Lucide-backed icon. Re-renders SVG on each paint so it survives React updates.
function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      if (color) svg.style.color = color;
    }
  });
  return React.createElement('span', {
    ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  });
}

// Decorative confetti scatter — sparse, brand-colored, edge-placed.
function Confetti({
  items
}) {
  const palette = [K.blue, K.teal, K.coral, K.yellow];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, items.map((it, idx) => {
    const c = it.color || palette[idx % palette.length];
    const base = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      width: it.s || 16,
      height: it.s || 16,
      background: c,
      borderRadius: it.round ? '50%' : 5,
      transform: `rotate(${it.r || 0}deg)`,
      opacity: it.o ?? 1
    };
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: base
    });
  }));
}

// Primary / secondary / promo / navy / ghost button.
function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const variants = {
    primary: {
      bg: K.teal,
      color: '#fff',
      shadow: '0 8px 20px rgba(18,151,122,.32)',
      hoverBg: K.teal700
    },
    promo: {
      bg: K.coral,
      color: '#fff',
      shadow: '0 8px 20px rgba(255,87,87,.32)',
      hoverBg: K.coral700
    },
    navy: {
      bg: K.navy,
      color: '#fff',
      shadow: '0 6px 16px rgba(26,39,68,.2)',
      hoverBg: K.navy500
    },
    secondary: {
      bg: '#fff',
      color: K.blue700,
      border: `1.5px solid ${K.blue}`,
      hoverBg: K.blue100
    },
    ghost: {
      bg: 'transparent',
      color: K.navy,
      hoverBg: 'rgba(26,39,68,.06)'
    }
  };
  const v = variants[variant];
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 16px' : '11px 22px';
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 14.5;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: fs,
      border: v.border || 'none',
      background: hover && v.hoverBg ? v.hoverBg : v.bg,
      color: v.color,
      cursor: 'pointer',
      borderRadius: 12,
      padding: pad,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: down ? '0 2px 8px rgba(18,151,122,.25)' : hover ? v.shadow ? v.shadow.replace('20px', '26px') : 'none' : v.shadow || 'none',
      transform: down ? 'scale(.97)' : hover ? 'translateY(-2px)' : 'none',
      transition: 'all .18s cubic-bezier(.2,.8,.2,1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: fs + 3
  }), children);
}
Object.assign(window, {
  K,
  Icon,
  Confetti,
  Button
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/lib.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/parts.jsx
try { (() => {
/* global React, K, Icon, IL, rp */
// Mobile PWA primitives. Built for a 360–430px viewport; every tap target is ≥ 44px.
const T = {
  tap: 44,
  tapLg: 48,
  gutter: 16,
  appbar: 56,
  nav: 64,
  r: 16
};

// ---------- Device frame (presentation only — not part of the product) ----------
function Phone({
  children,
  label,
  dark,
  statusDark,
  w = 390,
  h = 844
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w + 20,
      height: h + 20,
      borderRadius: 54,
      background: '#0F1A30',
      padding: 10,
      boxShadow: '0 30px 60px rgba(26,39,68,.22)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      borderRadius: 44,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? K.navy : K.bg,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(StatusBar, {
    dark: dark || statusDark
  }), children, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      left: '50%',
      marginLeft: -67,
      width: 134,
      height: 5,
      borderRadius: 3,
      background: dark ? 'rgba(255,255,255,.7)' : 'rgba(26,39,68,.85)',
      zIndex: 50
    }
  }))), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, label));
}
function StatusBar({
  dark
}) {
  const c = dark ? '#fff' : K.navy;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 47,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 30px 0 34px',
      fontFamily: K.body,
      fontWeight: 600,
      fontSize: 15,
      color: c,
      position: 'relative',
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      marginLeft: -60,
      top: 11,
      width: 120,
      height: 34,
      borderRadius: 20,
      background: '#000'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal",
    size: 16,
    color: c
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 16,
    color: c
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery-full",
    size: 20,
    color: c
  })));
}

// ---------- Navigation ----------
function AppBar({
  title,
  back,
  actions = [],
  large,
  transparent,
  onDark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      minHeight: T.appbar,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 8px',
      background: transparent ? 'transparent' : K.bg,
      position: 'relative',
      zIndex: 5
    }
  }, back ? /*#__PURE__*/React.createElement(IconBtn, {
    name: "chevron-left",
    label: "Kembali",
    onDark: onDark
  }) : /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "Kidomido",
    style: {
      width: 34,
      height: 34,
      margin: '0 6px 0 8px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: large ? 22 : 18,
      color: onDark ? '#fff' : K.navy,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), actions.map(a => /*#__PURE__*/React.createElement(IconBtn, {
    key: a.name,
    onDark: onDark,
    ...a
  })));
}
function IconBtn({
  name,
  label,
  badge,
  onDark,
  bg
}) {
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    style: {
      width: T.tap,
      height: T.tap,
      borderRadius: 14,
      border: 'none',
      background: bg || 'transparent',
      color: onDark ? '#fff' : K.navy,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      cursor: 'pointer',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: name,
    size: 22
  }), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 9,
      right: 9,
      width: 9,
      height: 9,
      borderRadius: 5,
      background: K.coral,
      border: '2px solid ' + K.bg
    }
  }));
}
const NAV = [['home', 'Beranda'], ['compass', 'Jelajah'], ['play-circle', 'Kelasku'], ['notebook-pen', 'Jurnal'], ['user-round', 'Profil']];
function BottomNav({
  active = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      height: T.nav + 26,
      paddingBottom: 26,
      background: '#fff',
      borderTop: '1px solid ' + K.border,
      display: 'flex',
      position: 'relative',
      zIndex: 20
    }
  }, NAV.map(([ic, lb], i) => {
    const on = i === active;
    return /*#__PURE__*/React.createElement("button", {
      key: lb,
      style: {
        flex: 1,
        border: 'none',
        background: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        cursor: 'pointer',
        color: on ? K.teal700 : K.fg3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 56,
        height: 30,
        borderRadius: 999,
        background: on ? K.teal100 : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 21,
      strokeWidth: on ? 2.4 : 2
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: K.display,
        fontWeight: on ? 600 : 500,
        fontSize: 11.5
      }
    }, lb));
  }));
}
function Tabs({
  items,
  active = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: K.surfaceAlt,
      borderRadius: 14,
      padding: 4,
      gap: 4
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      flex: 1,
      height: 40,
      borderRadius: 11,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      background: i === active ? '#fff' : 'transparent',
      color: i === active ? K.navy : K.fg3,
      boxShadow: i === active ? '0 1px 4px rgba(26,39,68,.1)' : 'none'
    }
  }, t)));
}

// ---------- Actions ----------
function MButton({
  children,
  variant = 'primary',
  icon,
  size = 'lg',
  block,
  style
}) {
  const v = {
    primary: [K.teal, '#fff', '0 8px 20px rgba(18,151,122,.32)'],
    promo: [K.coral, '#fff', '0 8px 20px rgba(255,87,87,.3)'],
    navy: [K.navy, '#fff', 'none'],
    secondary: ['#fff', K.blue700, 'none', '1.5px solid ' + K.blue],
    ghost: ['transparent', K.navy, 'none'],
    disabled: [K.surfaceAlt, K.fg3, 'none']
  }[variant];
  const h = size === 'lg' ? 52 : size === 'md' ? 44 : 36;
  return /*#__PURE__*/React.createElement("button", {
    style: {
      height: h,
      padding: '0 20px',
      width: block ? '100%' : 'auto',
      borderRadius: 14,
      border: v[3] || 'none',
      background: v[0],
      color: v[1],
      boxShadow: v[2],
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: size === 'lg' ? 16 : 14.5,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19
  }), children);
}
function StickyCTA({
  price,
  was,
  label = 'Beli kelas',
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      background: '#fff',
      borderTop: '1px solid ' + K.border,
      padding: '12px 16px 34px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      boxShadow: '0 -8px 24px rgba(26,39,68,.06)',
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none'
    }
  }, was && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3,
      textDecoration: 'line-through'
    }
  }, rp(was)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 22,
      color: K.navy,
      lineHeight: 1.1
    }
  }, rp(price)), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 11,
      color: K.teal700,
      fontWeight: 500
    }
  }, note)), /*#__PURE__*/React.createElement(MButton, {
    block: true
  }, label));
}

// ---------- Inputs ----------
function SearchBar({
  placeholder = 'Cari kelas, misal "tidur"'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 48,
      flex: 'none',
      borderRadius: 14,
      background: '#fff',
      border: '1.5px solid ' + K.border,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px',
      color: K.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 15
    }
  }, placeholder));
}
function Chip({
  children,
  on,
  icon
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      height: 36,
      padding: '0 14px',
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      flex: 'none',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13.5,
      background: on ? K.navy : '#fff',
      color: on ? '#fff' : K.fg2,
      border: on ? 'none' : '1.5px solid ' + K.border
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 15
  }), children);
}
function Field({
  label,
  value,
  placeholder,
  state,
  help,
  icon,
  prefix
}) {
  const bc = state === 'error' ? '#D93B3B' : state === 'focus' ? K.teal : K.border;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      color: K.navy,
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      height: 52,
      borderRadius: 14,
      background: '#fff',
      border: '1.5px solid ' + bc,
      boxShadow: state === 'focus' ? '0 0 0 4px rgba(18,151,122,.18)' : 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px'
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19,
    color: K.fg3
  }), prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 16,
      color: K.fg2,
      paddingRight: 10,
      borderRight: '1px solid ' + K.border
    }
  }, prefix), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 16,
      color: value ? K.navy : K.fg3
    }
  }, value || placeholder), state === 'focus' && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1.5,
      height: 20,
      background: K.teal,
      marginLeft: -8
    }
  })), help && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      marginTop: 6,
      fontFamily: K.body,
      fontSize: 12.5,
      color: state === 'error' ? '#B82C24' : K.fg3
    }
  }, state === 'error' && /*#__PURE__*/React.createElement(Icon, {
    name: "alert-circle",
    size: 14
  }), help));
}
function OTP({
  digits = '4 8 2 _ _ _'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, digits.split(' ').map((d, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      flex: 1,
      height: 56,
      borderRadius: 14,
      background: '#fff',
      border: '1.5px solid ' + (i === 3 ? K.teal : K.border),
      boxShadow: i === 3 ? '0 0 0 4px rgba(18,151,122,.18)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 24,
      color: K.navy
    }
  }, d === '_' ? '' : d)));
}
function Toggle({
  on
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 52,
      height: 32,
      borderRadius: 999,
      background: on ? K.teal : '#D5D8E0',
      position: 'relative',
      display: 'inline-block',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 23 : 3,
      width: 26,
      height: 26,
      borderRadius: 13,
      background: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,.15)'
    }
  }));
}
function Check({
  on
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 8,
      flex: 'none',
      background: on ? K.teal : '#fff',
      border: on ? 'none' : '2px solid #C9CDD6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff'
    }
  }, on && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    strokeWidth: 3
  }));
}

// ---------- Content ----------
function Badge({
  children,
  tone = 'teal'
}) {
  const t = {
    teal: [K.teal100, K.teal700],
    blue: [K.blue100, K.blue700],
    coral: [K.coral100, K.coral700],
    yellow: [K.yellow100, '#9A7406'],
    navy: [K.navy, '#fff'],
    red: ['#FDE8E7', '#B82C24']
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 24,
      padding: '0 9px',
      borderRadius: 999,
      background: t[0],
      color: t[1],
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: 'nowrap'
    }
  }, children);
}
function Progress({
  pct,
  c = K.teal,
  h = 8
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: h,
      borderRadius: 999,
      background: K.surfaceAlt,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      borderRadius: 999,
      background: c
    }
  }));
}
function Ring({
  pct,
  size = 56,
  c = K.teal,
  label
}) {
  const r = (size - 8) / 2,
    L = 2 * Math.PI * r;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flex: 'none',
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: K.surfaceAlt,
    strokeWidth: "7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: c,
    strokeWidth: "7",
    strokeLinecap: "round",
    strokeDasharray: L,
    strokeDashoffset: L * (1 - pct / 100),
    transform: `rotate(-90 ${size / 2} ${size / 2})`
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: size * .26,
      color: K.navy
    }
  }, label || pct + '%'));
}
function CourseCard({
  c,
  layout = 'row',
  owned
}) {
  const soon = c.status === 'soon';
  if (layout === 'tile') return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 168,
      flex: 'none',
      background: '#fff',
      borderRadius: 18,
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(26,39,68,.07)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 108,
      background: c.tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-' + c.illo + '.svg',
    alt: "",
    style: {
      width: 104,
      height: 104
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, c.age))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy,
      lineHeight: 1.2,
      height: 36
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 16,
      color: K.navy
    }
  }, rp(c.price)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3,
      textDecoration: 'line-through'
    }
  }, rp(c.was)))));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: 12,
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      boxShadow: '0 2px 8px rgba(26,39,68,.07)',
      opacity: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 84,
      height: 84,
      borderRadius: 14,
      background: c.tint,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-' + c.illo + '.svg',
    alt: "",
    style: {
      width: 80,
      height: 80,
      filter: soon ? 'saturate(.55)' : 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 4
    }
  }, soon ? /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Segera hadir") : /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, c.age), owned && /*#__PURE__*/React.createElement(Badge, null, "Dimiliki")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15.5,
      color: K.navy,
      lineHeight: 1.2
    }
  }, c.title), soon ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3,
      marginTop: 4
    }
  }, c.mod, " modul \xB7 Usia ", c.age) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 4,
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star",
    size: 13,
    color: K.yellow700
  }), " ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy,
      fontWeight: 600
    }
  }, c.rating), " \xB7 ", c.mod, " modul \xB7 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy,
      fontWeight: 600
    }
  }, rp(c.price)))), soon ? /*#__PURE__*/React.createElement(IconBtn, {
    name: "bell-plus",
    label: "Ingatkan saya",
    bg: K.surfaceAlt
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 20,
    color: K.fg3
  }));
}
function LessonRow({
  n,
  title,
  dur,
  state
}) {
  const s = {
    done: [K.teal, '#fff', 'check'],
    play: [K.yellow, K.navy, 'play'],
    open: [K.surfaceAlt, K.navy, null],
    lock: [K.surfaceAlt, K.fg3, 'lock']
  }[state];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 60,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '8px 4px',
      borderRadius: 14,
      background: state === 'play' ? K.yellow100 : 'transparent'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 12,
      background: s[0],
      color: s[1],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 14,
      flex: 'none'
    }
  }, s[2] ? /*#__PURE__*/React.createElement(Icon, {
    name: s[2],
    size: 16,
    strokeWidth: 2.6
  }) : n), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14.5,
      color: state === 'lock' ? K.fg3 : K.navy,
      lineHeight: 1.25
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3,
      marginTop: 2
    }
  }, state === 'play' ? 'Sedang ditonton · ' : '', dur)), state === 'open' && /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 18,
    color: K.fg3
  }));
}

// ---------- Feedback & system ----------
function Toast({
  text = 'Modul ditandai selesai',
  icon = 'check-circle-2',
  tone = 'navy',
  action
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: tone === 'navy' ? K.navy : '#B82C24',
      color: '#fff',
      borderRadius: 14,
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      boxShadow: '0 10px 24px rgba(26,39,68,.22)',
      fontFamily: K.body,
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20,
    color: tone === 'navy' ? K.teal : '#fff'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, text), action && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      color: K.yellow
    }
  }, action));
}
function OfflineBanner() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.yellow100,
      color: '#7A5C05',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 16px',
      fontFamily: K.body,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wifi-off",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, "Bunda sedang offline."), " Video yang sudah diunduh tetap bisa ditonton."));
}
function InstallCard({
  compact
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      borderRadius: 20,
      padding: compact ? 14 : 16,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: '#fff',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-icon.png",
    alt: "",
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      background: '#fff',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15.5
    }
  }, "Pasang Kidomido di HP"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: 'rgba(255,255,255,.75)',
      marginTop: 2
    }
  }, "Buka kelas 1 ketuk, tanpa download app store.")), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    style: {
      padding: '0 16px',
      boxShadow: 'none'
    }
  }, "Pasang"));
}
function Skeleton() {
  const b = (w, h, r = 8) => /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      borderRadius: r,
      background: 'linear-gradient(90deg,#EFEEE8,#F7F6F1,#EFEEE8)'
    }
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: 12,
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, b(84, 84, 14), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'grid',
      gap: 8
    }
  }, b(70, 18, 9), b('90%', 14), b('60%', 12)));
}
function EmptyState({
  illo = 'sprout',
  title,
  text,
  cta
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '8px 12px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-' + illo + '.svg',
    alt: "",
    style: {
      width: 128,
      height: 128
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 18,
      color: K.navy,
      marginTop: 6
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13.5,
      color: K.fg2,
      margin: '6px auto 14px',
      maxWidth: 260,
      lineHeight: 1.5
    }
  }, text), cta && /*#__PURE__*/React.createElement(MButton, {
    size: "md"
  }, cta));
}
function Sheet({
  title,
  children,
  handle = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: '24px 24px 0 0',
      padding: '10px 16px 34px',
      boxShadow: '0 -12px 40px rgba(26,39,68,.18)'
    }
  }, handle && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 5,
      borderRadius: 3,
      background: '#D5D8E0',
      margin: '0 auto 12px'
    }
  }), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 18,
      color: K.navy
    }
  }, title), /*#__PURE__*/React.createElement(IconBtn, {
    name: "x",
    label: "Tutup",
    bg: K.surfaceAlt
  })), children);
}
function ListItem({
  icon,
  title,
  sub,
  right,
  tint = K.surfaceAlt,
  c = K.navy
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 56,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '6px 0'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: tint,
      color: c,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, title), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, sub)), right || /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 19,
    color: K.fg3
  }));
}
Object.assign(window, {
  T,
  Phone,
  StatusBar,
  AppBar,
  IconBtn,
  BottomNav,
  Tabs,
  MButton,
  StickyCTA,
  SearchBar,
  Chip,
  Field,
  OTP,
  Toggle,
  Check,
  Badge,
  Progress,
  Ring,
  CourseCard,
  LessonRow,
  Toast,
  OfflineBanner,
  InstallCard,
  Skeleton,
  EmptyState,
  Sheet,
  ListItem
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/parts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/screens.jsx
try { (() => {
/* global React, K, Icon, COURSES, AGES, IL, rp, T, AppBar, IconBtn, BottomNav, Tabs, MButton, StickyCTA, SearchBar, Chip, Field, OTP, Toggle, Check, Badge, Progress, Ring, CourseCard, LessonRow, Toast, OfflineBanner, InstallCard, Skeleton, EmptyState, Sheet, ListItem */
// Eight reference screens for the Kidomido mobile PWA (390×844, iPhone 15 class).
const Scroll = ({
  children,
  pad = 16,
  gap = 16,
  bg
}) => /*#__PURE__*/React.createElement("div", {
  className: "m-scroll",
  style: {
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
    padding: `4px ${pad}px 16px`,
    display: 'flex',
    flexDirection: 'column',
    gap,
    background: bg
  }
}, children);
const H = ({
  children,
  more
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: K.display,
    fontWeight: 600,
    fontSize: 18,
    color: K.navy
  }
}, children), more && /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: K.display,
    fontWeight: 600,
    fontSize: 14,
    color: K.blue700
  }
}, more));
const C = id => COURSES.find(c => c.id === id);
function ScreenLogin() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: ""
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 18,
    pad: 20
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-heart.svg',
    alt: "",
    style: {
      width: 132,
      height: 132,
      alignSelf: 'center',
      marginTop: 8
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 28,
      color: K.navy,
      lineHeight: 1.15
    }
  }, "Masuk ke ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "Kidomido")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 15,
      color: K.fg2,
      marginTop: 8,
      lineHeight: 1.5
    }
  }, "Kami kirim kode 6 digit ke WhatsApp Bunda. Tanpa password.")), /*#__PURE__*/React.createElement(Field, {
    label: "Nomor WhatsApp",
    prefix: "+62",
    value: "812 3456 7890"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      color: K.navy,
      marginBottom: 6
    }
  }, "Kode verifikasi"), /*#__PURE__*/React.createElement(OTP, null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3,
      marginTop: 10
    }
  }, "Kirim ulang dalam ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy
    }
  }, "0:42"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(MButton, {
    block: true
  }, "Masuk"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3,
      lineHeight: 1.5
    }
  }, "Dengan masuk, Bunda setuju dengan Syarat & Kebijakan Privasi.")));
}
function ScreenHome() {
  const g = C('gtm');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    title: "",
    actions: [{
      name: 'search',
      label: 'Cari'
    }, {
      name: 'bell',
      label: 'Notifikasi',
      badge: true
    }]
  }), /*#__PURE__*/React.createElement(Scroll, null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      color: K.fg2
    }
  }, "Selamat pagi,"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 26,
      color: K.navy,
      lineHeight: 1.15
    }
  }, "Bunda Rina")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: 14,
      boxShadow: '0 2px 8px rgba(26,39,68,.07)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 14,
      background: g.tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-bowl.svg',
    alt: "",
    style: {
      width: 62
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: '.1em',
      color: K.teal700
    }
  }, "LANJUTKAN BELAJAR"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy,
      lineHeight: 1.2,
      marginTop: 2
    }
  }, "Modul 4 \xB7 Feeding Rules"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, "Kelas Anti-GTM \xB7 sisa 8 menit")), /*#__PURE__*/React.createElement(Ring, {
    pct: 72,
    size: 52,
    c: K.teal
  })), /*#__PURE__*/React.createElement(MButton, {
    block: true,
    size: "md",
    icon: "play",
    style: {
      marginTop: 12
    }
  }, "Lanjut tonton")), /*#__PURE__*/React.createElement(InstallCard, null), /*#__PURE__*/React.createElement(H, {
    more: "Lihat semua"
  }, "Kelas sesuai usia si kecil"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '-6px -16px 0',
      padding: '0 16px',
      overflow: 'hidden'
    }
  }, AGES.map((a, i) => /*#__PURE__*/React.createElement(Chip, {
    key: a,
    on: i === 2
  }, a))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      margin: '0 -16px',
      padding: '0 16px 4px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(CourseCard, {
    c: C('sleep'),
    layout: "tile"
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: C('emosi'),
    layout: "tile"
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: C('fonik'),
    layout: "tile"
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: 0
  }));
}
function ScreenExplore() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    title: "Jelajah kelas",
    large: true,
    actions: [{
      name: 'sliders-horizontal',
      label: 'Filter'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 12
  }, /*#__PURE__*/React.createElement(SearchBar, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '0 -16px',
      padding: '0 16px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Chip, {
    on: true
  }, "Semua"), /*#__PURE__*/React.createElement(Chip, {
    icon: "utensils"
  }, "Makan"), /*#__PURE__*/React.createElement(Chip, {
    icon: "moon"
  }, "Tidur"), /*#__PURE__*/React.createElement(Chip, {
    icon: "message-circle"
  }, "Bicara"), /*#__PURE__*/React.createElement(Chip, {
    icon: "heart"
  }, "Emosi")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3
    }
  }, "8 kelas \xB7 6 tersedia, 2 segera hadir"), ['gtm', 'sleep', 'monte', 'stim', 'potty', 'calis'].map(id => /*#__PURE__*/React.createElement(CourseCard, {
    key: id,
    c: C(id),
    owned: id === 'gtm'
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: 1
  }));
}
function ScreenDetail({
  dim
}) {
  const c = C('sleep');
  const mods = [['Kenali pola tidur 0–3 tahun', '6 video'], ['Rutinitas sebelum tidur', '7 video'], ['Bangun malam & menyusui', '8 video']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 330,
      background: c.tint
    }
  }), /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: "",
    transparent: true,
    actions: [{
      name: 'share-2',
      label: 'Bagikan'
    }, {
      name: 'heart',
      label: 'Simpan'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 14
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-moon.svg',
    alt: "",
    style: {
      width: 190,
      height: 190,
      alignSelf: 'center',
      position: 'relative',
      marginTop: -6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 24,
      padding: 18,
      margin: '0 -16px',
      position: 'relative',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, "Usia ", c.age), /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Hemat 50%")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 26,
      color: K.navy,
      lineHeight: 1.12
    }
  }, "Kelas ", c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 14.5,
      color: K.fg2,
      lineHeight: 1.5
    }
  }, "Bantu si kecil ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.blue700
    }
  }, "tidur nyenyak"), " dan bunda ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.teal700
    }
  }, "ikut istirahat"), " \u2014 metode lembut, tanpa membiarkan menangis lama."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, [['star', c.rating, 'rating'], ['play-circle', c.vid, 'video'], ['users', c.buyers, 'bunda']].map(([ic, v, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1,
      background: K.surfaceAlt,
      borderRadius: 14,
      padding: '10px 8px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 17,
      color: K.navy,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 15,
    color: K.blue
  }), v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3
    }
  }, l)))), /*#__PURE__*/React.createElement(H, null, "Isi kelas \xB7 ", c.mod, " modul"), mods.map(([t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      minHeight: 48,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      borderBottom: '1px solid ' + K.border
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      color: K.blue,
      width: 20
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14.5,
      color: K.navy
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3
    }
  }, d), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 18,
    color: K.fg3
  }))))), /*#__PURE__*/React.createElement(StickyCTA, {
    price: c.price,
    was: c.was,
    note: "Akses seumur hidup"
  }), dim && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(15,26,48,.5)',
      zIndex: 30
    }
  }));
}
function ScreenCheckout() {
  const pays = [['qr-code', 'QRIS', 'Semua e-wallet & m-banking', true], ['wallet', 'GoPay / OVO / DANA', null], ['landmark', 'Transfer Virtual Account', 'BCA, Mandiri, BRI, BNI']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ScreenDetail, {
    dim: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 35
    }
  }, /*#__PURE__*/React.createElement(Sheet, {
    title: "Pembayaran"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      background: K.blue100,
      borderRadius: 16,
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-moon.svg',
    alt: "",
    style: {
      width: 52
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, "Kelas Sleep Training"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg2
    }
  }, "6 modul \xB7 akses seumur hidup"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      margin: '14px 0'
    }
  }, pays.map(([ic, t, s, on]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      minHeight: 56,
      borderRadius: 14,
      border: '1.5px solid ' + (on ? K.teal : K.border),
      background: on ? '#F3FCF8' : '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 20,
    color: K.navy
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14.5,
      color: K.navy
    }
  }, t), s && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3
    }
  }, s)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 11,
      border: on ? '7px solid ' + K.teal : '2px solid #C9CDD6',
      boxSizing: 'border-box'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: K.body,
      fontSize: 14,
      color: K.fg2,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", null, "Harga kelas"), /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'line-through'
    }
  }, rp(298))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: K.body,
      fontSize: 14,
      color: K.teal700,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", null, "Diskon peluncuran"), /*#__PURE__*/React.createElement("span", null, "\u2212", rp(149))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      color: K.navy
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 24,
      color: K.navy
    }
  }, "Rp149.000")), /*#__PURE__*/React.createElement(MButton, {
    block: true,
    icon: "lock"
  }, "Bayar Rp149.000"))));
}
function ScreenLesson() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      margin: '-47px 0 0',
      paddingTop: 47
    }
  }, /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: "Kelas Anti-GTM",
    transparent: true,
    onDark: true,
    actions: [{
      name: 'more-vertical',
      label: 'Lainnya'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 212,
      background: '#0F1A30',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-bowl.svg',
    alt: "",
    style: {
      width: 150,
      opacity: .9
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      width: 64,
      height: 64,
      borderRadius: 32,
      background: 'rgba(255,255,255,.95)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: K.teal
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pause",
    size: 28
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 14,
      right: 14,
      bottom: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: K.body,
      fontSize: 12,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("span", null, "04:12"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Progress, {
    pct: 46,
    c: K.yellow,
    h: 5
  })), /*#__PURE__*/React.createElement("span", null, "09:05"), /*#__PURE__*/React.createElement(Icon, {
    name: "maximize",
    size: 16
  })))), /*#__PURE__*/React.createElement(Scroll, {
    gap: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: '.1em',
      color: K.teal700
    }
  }, "MODUL 4 \xB7 VIDEO 3 DARI 9"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 21,
      color: K.navy,
      lineHeight: 1.2,
      marginTop: 2
    }
  }, "Aturan makan 30 menit")), /*#__PURE__*/React.createElement(Tabs, {
    items: ['Materi', 'Catatan', 'Unduhan']
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 1,
    title: "Kenapa si kecil menolak makan",
    dur: "6 mnt",
    state: "done"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 2,
    title: "Jadwal makan & camilan",
    dur: "8 mnt",
    state: "done"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 3,
    title: "Aturan makan 30 menit",
    dur: "9 mnt",
    state: "play"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 4,
    title: "Porsi kecil, boleh tambah",
    dur: "7 mnt",
    state: "open"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 5,
    title: "Kuis: cek pemahaman Bunda",
    dur: "5 soal",
    state: "lock"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      padding: '10px 16px 34px',
      background: '#fff',
      borderTop: '1px solid ' + K.border,
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    variant: "secondary",
    size: "lg",
    icon: "notebook-pen",
    style: {
      padding: '0 16px'
    }
  }, "Catat"), /*#__PURE__*/React.createElement(MButton, {
    block: true,
    icon: "check"
  }, "Tandai selesai")));
}
function ScreenMine() {
  const mine = [['gtm', 72], ['sleep', 18]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(OfflineBanner, null), /*#__PURE__*/React.createElement(AppBar, {
    title: "Kelasku",
    large: true,
    actions: [{
      name: 'download',
      label: 'Unduhan'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 12
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: ['Sedang belajar', 'Selesai']
  }), mine.map(([id, p]) => {
    const c = C(id);
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      style: {
        background: '#fff',
        borderRadius: 18,
        padding: 14,
        boxShadow: '0 2px 8px rgba(26,39,68,.07)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 60,
        height: 60,
        borderRadius: 14,
        background: c.tint,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: IL + 'illo-' + c.illo + '.svg',
      alt: "",
      style: {
        width: 58
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 15.5,
        color: K.navy
      }
    }, "Kelas ", c.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 12.5,
        color: K.fg3,
        display: 'flex',
        alignItems: 'center',
        gap: 5
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check-circle-2",
      size: 13,
      color: K.teal
    }), " ", id === 'gtm' ? '3 video tersimpan offline' : 'Perlu internet'))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement(Progress, {
      pct: p,
      c: c.c
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 13,
        color: K.navy
      }
    }, p, "%")));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.teal100,
      borderRadius: 18,
      padding: 14,
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-star.svg',
    alt: "",
    style: {
      width: 58
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, "Streak 12 hari!"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg2
    }
  }, "Sedikit tiap hari, lama-lama jadi bukit."))), /*#__PURE__*/React.createElement(H, {
    more: "Jelajah"
  }, "Mungkin Bunda suka"), /*#__PURE__*/React.createElement(CourseCard, {
    c: C('emosi')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 104,
      zIndex: 25
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    text: "Modul 3 tersimpan untuk ditonton offline",
    action: "Lihat"
  })), /*#__PURE__*/React.createElement(BottomNav, {
    active: 2
  }));
}
function ScreenJournal() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    title: "Jurnal makan",
    large: true,
    actions: [{
      name: 'calendar-days',
      label: 'Kalender'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      flex: 1,
      height: 64,
      borderRadius: 14,
      background: i === 3 ? K.navy : '#fff',
      color: i === 3 ? '#fff' : K.navy,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      boxShadow: '0 1px 4px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 11,
      opacity: .7
    }
  }, d), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 17
    }
  }, 8 + i), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 3,
      background: i < 3 ? K.teal : i === 3 ? K.yellow : 'transparent'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: '20px 12px'
    }
  }, /*#__PURE__*/React.createElement(EmptyState, {
    illo: "journal",
    title: "Belum ada catatan hari ini",
    text: "Catat menu, porsi, dan suasana makan \u2014 1 menit saja, Bun.",
    cta: "Catat makan siang"
  })), /*#__PURE__*/React.createElement(H, null, "Pengingat"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: '4px 14px'
    }
  }, /*#__PURE__*/React.createElement(ListItem, {
    icon: "sunrise",
    tint: K.yellow100,
    c: "#9A7406",
    title: "Sarapan",
    sub: "07.00",
    right: /*#__PURE__*/React.createElement(Toggle, {
      on: true
    })
  }), /*#__PURE__*/React.createElement(ListItem, {
    icon: "sun",
    tint: K.teal100,
    c: K.teal700,
    title: "Makan siang",
    sub: "12.00",
    right: /*#__PURE__*/React.createElement(Toggle, {
      on: true
    })
  }), /*#__PURE__*/React.createElement(ListItem, {
    icon: "moon",
    tint: K.blue100,
    c: K.blue700,
    title: "Makan malam",
    sub: "18.00",
    right: /*#__PURE__*/React.createElement(Toggle, null)
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: 3
  }));
}
Object.assign(window, {
  ScreenLogin,
  ScreenHome,
  ScreenExplore,
  ScreenDetail,
  ScreenCheckout,
  ScreenLesson,
  ScreenMine,
  ScreenJournal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/planner/DailyPlanner.jsx
try { (() => {
/* global React, K, Icon */
// Daily routine view: child-day timeline, Bunda's priorities, notes.

function DailyPlanner({
  priorities,
  togglePriority
}) {
  const schedule = [['07:00', 'Sarapan + catat journal', K.teal], ['09:00', 'Main sensorik', K.blue], ['12:00', 'Makan siang', K.yellow], ['13:00', 'Tidur siang — tonton modul', K.coral], ['16:00', 'Camilan & main di luar', K.blue], ['19:30', 'Rutinitas tidur', K.navy300]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 28px',
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 16,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 20,
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy,
      margin: '0 0 16px'
    }
  }, "Jadwal Hari Ini"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, schedule.map(([time, label, c], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12.5,
      color: K.fg3,
      width: 44,
      flex: 'none',
      paddingTop: 13
    }
  }, time), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: 999,
      background: c,
      marginTop: 14,
      border: '2.5px solid #fff',
      boxShadow: `0 0 0 2px ${c}`
    }
  }), i < schedule.length - 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 2,
      flex: 1,
      background: K.border
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.bg,
      borderRadius: 11,
      padding: '11px 14px',
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 14,
      color: K.navy
    }
  }, label)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 20,
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy,
      margin: '0 0 14px'
    }
  }, "Prioritas Bunda"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, priorities.map(p => /*#__PURE__*/React.createElement("label", {
    key: p.id,
    onClick: () => togglePriority(p.id),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 4px',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 7,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: p.done ? K.teal : '#fff',
      border: p.done ? 'none' : `1.5px solid ${K.border}`,
      color: '#fff'
    }
  }, p.done && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 14.5,
      color: p.done ? K.fg3 : K.navy,
      textDecoration: p.done ? 'line-through' : 'none'
    }
  }, p.label))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.yellow100,
      borderRadius: 16,
      padding: 20,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sticky-note",
    size: 18,
    color: K.yellow700
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy,
      margin: 0
    }
  }, "Catatan")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      lineHeight: 1.6,
      color: K.fg2,
      margin: 0,
      fontStyle: 'italic',
      flex: 1
    }
  }, "\"Proses, bukan sulap.\" Rayakan kemajuan kecil si kecil hari ini."), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-journal.svg",
    alt: "",
    style: {
      width: 86,
      height: 'auto',
      flex: 'none',
      marginBottom: -8
    }
  })))));
}
Object.assign(window, {
  DailyPlanner
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/planner/DailyPlanner.jsx", error: String((e && e.message) || e) }); }

// ui_kits/planner/Dashboard.jsx
try { (() => {
/* global React, K, Icon */
// Learning dashboard view: KPI tiles, weekly eating chart, plate donut, tasks.

function Dashboard({
  tasks,
  toggleTask
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(KpiTile, {
    label: "Modul Selesai",
    value: "4 / 5",
    delta: "+1",
    up: true,
    icon: "book-open",
    tint: K.teal100,
    fg: K.teal700
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Porsi Habis",
    value: "68%",
    delta: "\u22124%",
    icon: "utensils",
    tint: K.coral100,
    fg: K.coral700
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Streak Journal",
    value: "12 hari",
    delta: "+5",
    up: true,
    valueColor: K.teal700,
    icon: "calendar-check",
    tint: K.blue100,
    fg: K.blue700
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Pola Makan Mingguan",
    legend: [['Porsi habis', K.teal], ['Menolak (GTM)', K.coral]]
  }, /*#__PURE__*/React.createElement(CashFlowChart, null)), /*#__PURE__*/React.createElement(Panel, {
    title: "Isi Piring Minggu Ini"
  }, /*#__PURE__*/React.createElement(DonutBreakdown, null))), /*#__PURE__*/React.createElement(Panel, {
    title: "Tugas Mendatang",
    action: "Lihat semua"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, tasks.map(t => /*#__PURE__*/React.createElement("label", {
    key: t.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '11px 6px',
      borderRadius: 10,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => toggleTask(t.id),
    style: {
      width: 22,
      height: 22,
      borderRadius: 7,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: t.done ? K.teal : '#fff',
      border: t.done ? 'none' : `1.5px solid ${K.border}`,
      color: '#fff',
      transition: 'all .15s ease'
    }
  }, t.done && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 14.5,
      color: t.done ? K.fg3 : K.navy,
      textDecoration: t.done ? 'line-through' : 'none'
    }
  }, t.label), t.tag && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 11,
      padding: '4px 10px',
      borderRadius: 999,
      background: t.tagBg,
      color: t.tagFg
    }
  }, t.tag))))));
}
function KpiTile({
  label,
  value,
  delta,
  up,
  icon,
  tint,
  fg,
  valueColor
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 18,
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 11,
      background: tint,
      color: fg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 11,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: K.fg3
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 30,
      color: valueColor || K.navy,
      letterSpacing: '-.02em'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      marginTop: 4,
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 12.5,
      color: up ? K.teal700 : K.coral700
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: up ? 'trending-up' : 'trending-down',
    size: 14
  }), " ", delta, " vs bulan lalu"));
}
function Panel({
  title,
  legend,
  action,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 20,
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy,
      margin: 0
    }
  }, title), legend && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginLeft: 16
    }
  }, legend.map(([l, c]) => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: 999,
      background: c
    }
  }), " ", l))), action && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13,
      color: K.blue700,
      cursor: 'pointer'
    }
  }, action)), children);
}
function CashFlowChart() {
  const income = [70, 52, 58, 34, 40, 20, 26];
  const expense = [78, 72, 66, 70, 58, 62, 52];
  const labels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const W = 520,
    H = 180,
    pad = 14;
  const x = i => pad + i * (W - pad * 2) / (labels.length - 1);
  const pts = arr => arr.map((v, i) => `${x(i)},${v / 100 * H}`).join(' ');
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${W} ${H + 22}`,
    style: {
      width: '100%',
      height: 200
    }
  }, [0.25, 0.5, 0.75, 1].map((g, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: pad,
    x2: W - pad,
    y1: g * H,
    y2: g * H,
    stroke: K.border,
    strokeWidth: "1",
    strokeDasharray: "3 4"
  })), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.teal,
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: pts(income)
  }), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.coral,
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: pts(expense)
  }), income.map((v, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: x(i),
    cy: v / 100 * H,
    r: "4",
    fill: "#fff",
    stroke: K.teal,
    strokeWidth: "2.5"
  })), labels.map((l, i) => /*#__PURE__*/React.createElement("text", {
    key: l,
    x: x(i),
    y: H + 16,
    textAnchor: "middle",
    fontFamily: "Poppins",
    fontSize: "11",
    fill: K.fg3
  }, l))));
}
function DonutBreakdown() {
  const segs = [['Protein hewani', 38, K.teal], ['Karbohidrat', 22, K.coral], ['Sayur', 18, K.yellow], ['Buah', 12, K.blue], ['Lemak tambahan', 10, K.navy300]];
  let acc = 0;
  const stops = segs.map(([, p, c]) => {
    const s = `${c} ${acc}% ${acc + p}%`;
    acc += p;
    return s;
  }).join(', ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 124,
      height: 124,
      borderRadius: '50%',
      background: `conic-gradient(${stops})`,
      position: 'relative',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 26,
      background: '#fff',
      borderRadius: '50%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 19,
      color: K.navy
    }
  }, "21"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 10,
      color: K.fg3
    }
  }, "menu"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 9,
      flex: 1
    }
  }, segs.map(([l, p, c]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 3,
      background: c
    }
  }), " ", l, /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: K.display,
      fontWeight: 600,
      color: K.navy
    }
  }, p, "%")))));
}
Object.assign(window, {
  Dashboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/planner/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/planner/Sidebar.jsx
try { (() => {
/* global React, K, Icon */
// Left navigation rail for the Kidomido learner app.

function Sidebar({
  view,
  setView
}) {
  const nav = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'layout-dashboard'
  }, {
    id: 'budget',
    label: 'Kelas Saya',
    icon: 'book-open'
  }, {
    id: 'planner',
    label: 'Jadwal Harian',
    icon: 'calendar-check'
  }, {
    id: 'goals',
    label: 'Target',
    icon: 'target'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 248,
      background: '#fff',
      borderRight: `1px solid ${K.border}`,
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 16px',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '4px 8px 22px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "Kidomido",
    style: {
      width: 38,
      height: 38
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 17,
      color: K.navy
    }
  }, "Kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 8,
      letterSpacing: '.2em',
      color: K.teal
    }
  }, "KELAS PARENTING"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, nav.map(n => {
    const active = view === n.id;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => setView(n.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 12px',
        borderRadius: 12,
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        background: active ? K.teal100 : 'transparent',
        color: active ? K.teal700 : K.fg2,
        fontFamily: K.display,
        fontWeight: active ? 600 : 500,
        fontSize: 14.5,
        transition: 'all .15s ease'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 19
    }), " ", n.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '11px 12px',
      borderRadius: 12,
      border: 'none',
      cursor: 'pointer',
      background: 'transparent',
      color: K.fg2,
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 14.5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 19
  }), " Pengaturan"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      borderRadius: 16,
      padding: 16,
      marginTop: 8,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      color: '#fff',
      marginBottom: 4
    }
  }, "Paket Lengkap"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: 'rgba(255,255,255,.7)',
      lineHeight: 1.4,
      marginBottom: 12
    }
  }, "Buka semua kelas 0\u20137 tahun."), /*#__PURE__*/React.createElement("button", {
    style: {
      background: K.teal,
      color: '#fff',
      border: 'none',
      borderRadius: 9,
      padding: '8px 14px',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12.5,
      cursor: 'pointer'
    }
  }, "Upgrade"))));
}
Object.assign(window, {
  Sidebar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/planner/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/planner/Topbar.jsx
try { (() => {
/* global React, K, Icon */
// Top bar: page title, month switcher, search, avatar.

function Topbar({
  title,
  month,
  setMonth
}) {
  const months = ['Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '18px 28px',
      borderBottom: `1px solid ${K.border}`,
      background: 'rgba(246,247,244,.7)',
      backdropFilter: 'blur(8px)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 23,
      color: K.navy,
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3,
      marginTop: 1
    }
  }, "Selamat datang lagi, Bun \u2014 yuk lanjut belajar.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      border: `1px solid ${K.border}`,
      borderRadius: 11,
      padding: '9px 14px',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13.5,
      color: K.navy,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 16,
    color: K.teal700
  }), " ", month, " 2026 ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 15
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 46,
      right: 0,
      background: '#fff',
      border: `1px solid ${K.border}`,
      borderRadius: 12,
      boxShadow: '0 12px 30px rgba(26,39,68,.14)',
      padding: 6,
      zIndex: 20,
      minWidth: 150
    }
  }, months.map(m => /*#__PURE__*/React.createElement("div", {
    key: m,
    onClick: () => {
      setMonth(m);
      setOpen(false);
    },
    style: {
      padding: '9px 12px',
      borderRadius: 8,
      fontFamily: K.body,
      fontSize: 13.5,
      color: m === month ? K.teal700 : K.fg1,
      background: m === month ? K.teal100 : 'transparent',
      cursor: 'pointer'
    }
  }, m)))), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 11,
      background: '#fff',
      border: `1px solid ${K.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: K.navy,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 999,
      background: K.coral,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 15
    }
  }, "B")));
}
Object.assign(window, {
  Topbar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/planner/Topbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/planner/lib.jsx
try { (() => {
/* global React */
// Shared primitives for the Kidomido UI kits.

const K = {
  navy: '#1A2744',
  navy500: '#2E3E60',
  navy300: '#6B7894',
  blue: '#5B6B8F',
  blue700: '#45557A',
  blue100: '#E8EBF2',
  teal: '#12977A',
  teal700: '#0E7C64',
  teal100: '#D5F1E8',
  coral: '#FF5757',
  coral700: '#E5483F',
  coral100: '#FFE4E0',
  yellow: '#FCBF10',
  yellow700: '#C99300',
  yellow100: '#FFF2C7',
  bg: '#F6F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F0EA',
  border: '#E7E5DD',
  fg1: '#1A2744',
  fg2: '#4A546B',
  fg3: '#8A91A3',
  display: "'Fredoka', system-ui, sans-serif",
  body: "'Poppins', system-ui, sans-serif"
};

// Lucide-backed icon. Re-renders SVG on each paint so it survives React updates.
function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      if (color) svg.style.color = color;
    }
  });
  return React.createElement('span', {
    ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  });
}

// Decorative confetti scatter — sparse, brand-colored, edge-placed.
function Confetti({
  items
}) {
  const palette = [K.blue, K.teal, K.coral, K.yellow];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, items.map((it, idx) => {
    const c = it.color || palette[idx % palette.length];
    const base = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      width: it.s || 16,
      height: it.s || 16,
      background: c,
      borderRadius: it.round ? '50%' : 5,
      transform: `rotate(${it.r || 0}deg)`,
      opacity: it.o ?? 1
    };
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: base
    });
  }));
}

// Primary / secondary / promo / navy / ghost button.
function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const variants = {
    primary: {
      bg: K.teal,
      color: '#fff',
      shadow: '0 8px 20px rgba(18,151,122,.32)',
      hoverBg: K.teal700
    },
    promo: {
      bg: K.coral,
      color: '#fff',
      shadow: '0 8px 20px rgba(255,87,87,.32)',
      hoverBg: K.coral700
    },
    navy: {
      bg: K.navy,
      color: '#fff',
      shadow: '0 6px 16px rgba(26,39,68,.2)',
      hoverBg: K.navy500
    },
    secondary: {
      bg: '#fff',
      color: K.blue700,
      border: `1.5px solid ${K.blue}`,
      hoverBg: K.blue100
    },
    ghost: {
      bg: 'transparent',
      color: K.navy,
      hoverBg: 'rgba(26,39,68,.06)'
    }
  };
  const v = variants[variant];
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 16px' : '11px 22px';
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 14.5;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: fs,
      border: v.border || 'none',
      background: hover && v.hoverBg ? v.hoverBg : v.bg,
      color: v.color,
      cursor: 'pointer',
      borderRadius: 12,
      padding: pad,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: down ? '0 2px 8px rgba(18,151,122,.25)' : hover ? v.shadow ? v.shadow.replace('20px', '26px') : 'none' : v.shadow || 'none',
      transform: down ? 'scale(.97)' : hover ? 'translateY(-2px)' : 'none',
      transition: 'all .18s cubic-bezier(.2,.8,.2,1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: fs + 3
  }), children);
}
Object.assign(window, {
  K,
  Icon,
  Confetti,
  Button
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/planner/lib.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/carousel-mistakes.jsx
try { (() => {
/* global React, K, Icon */
// CAROUSEL PACK A — "Mealtime mistakes" listicle.
// Style: bold dark editorial. Near-black navy, giant outlined red numerals,
// white condensed headlines, red ✕ chips. High contrast, punchy, minimal.

function MistFooter({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 56,
      left: 80,
      right: 80,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: 'rgba(255,255,255,.6)'
    }
  }, "@kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: 'rgba(255,255,255,.45)'
    }
  }, n, "/", total), n < total && /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 30,
    color: K.coral
  })));
}
const MIST = [{
  n: '01',
  title: 'Makan sambil nonton gadget',
  body: 'Si kecil jadi tidak sadar rasa lapar dan kenyangnya. Matikan layar saat jam makan.'
}, {
  n: '02',
  title: 'Memaksa suapan terakhir',
  body: 'Paksaan membuat jam makan terasa menakutkan. Hargai saat ia bilang cukup.'
}, {
  n: '03',
  title: 'Camilan tanpa jadwal',
  body: 'Ngemil terus bikin perut tidak pernah benar-benar lapar. Atur jedanya.'
}, {
  n: '04',
  title: 'Durasi makan terlalu lama',
  body: 'Lebih dari 30 menit justru melelahkan. Akhiri dengan tenang, coba lagi nanti.'
}];
function MistakesSlide({
  index
}) {
  const total = MIST.length + 2;
  const bg = '#0F1A30';
  if (index === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: bg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: -60,
        right: -40,
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 520,
        color: 'rgba(255,87,87,.12)',
        lineHeight: 1
      }
    }, "!"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 100,
        left: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        border: `2px solid ${K.coral}`,
        color: K.coral,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 26,
        padding: '10px 24px',
        borderRadius: 999
      }
    }, "BACA DULU, BUN")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 330,
        left: 80,
        right: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 120,
        color: '#fff',
        lineHeight: .98
      }
    }, "4 kebiasaan yang bikin si kecil ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: K.coral
      }
    }, "GTM")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 40,
        color: 'rgba(255,255,255,.65)',
        marginTop: 34
      }
    }, "(dan cara mudah memperbaikinya) \u2192")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-bowl.svg",
      alt: "",
      style: {
        position: 'absolute',
        right: 70,
        bottom: 150,
        width: 280
      }
    }), /*#__PURE__*/React.createElement(MistFooter, {
      n: 1,
      total: total
    }));
  }
  if (index === total - 1) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: K.teal,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 180,
        left: 80,
        right: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 96,
        color: '#fff',
        lineHeight: 1.02
      }
    }, "Mana yang mau Bunda perbaiki dulu?"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 42,
        color: 'rgba(255,255,255,.9)',
        marginTop: 28
      }
    }, "Pelajari langkah lengkapnya di kelas Anti-GTM. Cek link di bio.")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-heart.svg",
      alt: "",
      style: {
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: 230,
        width: 300
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 150,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 40,
        color: K.navy
      }
    }, "Simpan \xB7 Bagikan \xB7 Ikuti"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 56,
        left: 80,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 26,
        color: 'rgba(255,255,255,.85)'
      }
    }, "@kidomido"));
  }
  const m = MIST[index - 1];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 60,
      left: 60,
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 380,
      color: 'transparent',
      WebkitTextStroke: `3px rgba(255,87,87,.45)`,
      lineHeight: 1
    }
  }, m.n), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 470,
      left: 80,
      right: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 16,
      background: 'rgba(217,59,59,.18)',
      color: '#D93B3B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 40,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: K.coral
    }
  }, "Kesalahan ", m.n)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 80,
      color: '#fff',
      lineHeight: 1.04
    }
  }, m.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 44,
      color: 'rgba(255,255,255,.7)',
      lineHeight: 1.45,
      marginTop: 30
    }
  }, m.body)), /*#__PURE__*/React.createElement(MistFooter, {
    n: index + 1,
    total: total
  }));
}
Object.assign(window, {
  MistakesSlide,
  MIST_COUNT: MIST.length + 2
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/carousel-mistakes.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/carousel-tour.jsx
try { (() => {
/* global React, K, Icon */
// CAROUSEL PACK C — "Platform tour" walkthrough of the Kidomido learner app.
// Style: clean & techy. White bg, slate accent, each slide frames a mock UI
// "screen" in a rounded device-ish card with a numbered caption below.

function TourFooter({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 50,
      left: 80,
      right: 80,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: K.fg3
    }
  }, "@kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: K.fg3
    }
  }, n, "/", total), n < total && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      color: K.blue700,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, "Tour ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 28,
    color: K.blue700
  }))));
}

// --- mock UI screens (decorative) ---
function MockDash() {
  const donut = `conic-gradient(${K.teal} 0 38%, ${K.coral} 38% 60%, ${K.yellow} 60% 78%, ${K.blue} 78% 100%)`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 16,
      marginBottom: 18
    }
  }, [['Modul', '4/5', K.teal700], ['Jam belajar', '6,5', K.coral700], ['Streak', '12 hr', K.navy]].map(([l, v, c]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: '18px 20px',
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 17,
      color: K.fg3,
      textTransform: 'uppercase'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 40,
      color: c,
      marginTop: 6
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 24,
      boxShadow: '0 2px 8px rgba(26,39,68,.06)',
      display: 'flex',
      gap: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 140,
      height: 140,
      borderRadius: '50%',
      background: donut,
      position: 'relative',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 34,
      background: '#fff',
      borderRadius: '50%'
    }
  })), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 130",
    style: {
      flex: 1,
      height: 140
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.teal,
    strokeWidth: "6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "10,100 60,74 110,84 160,46 210,56 270,24 312,36"
  }), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.coral,
    strokeWidth: "6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "10,116 60,108 110,98 160,102 210,86 270,92 312,78"
  }))));
}
function MockPlanner() {
  const rows = [['Selesaikan kuis Modul 3', false], ['Coba 1 menu tekstur baru', true], ['Catat respons si kecil', false], ['Tonton video Feeding Rules', true]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 28,
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      color: K.navy,
      marginBottom: 22
    }
  }, "Prioritas Bunda"), rows.map(([t, done], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '16px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 11,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: done ? K.teal : '#fff',
      border: done ? 'none' : `2px solid ${K.border}`,
      color: '#fff'
    }
  }, done && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 24,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 30,
      color: done ? K.fg3 : K.navy,
      textDecoration: done ? 'line-through' : 'none'
    }
  }, t)))));
}
function MockGoals() {
  const goals = [['Kelas Anti-GTM', 80, K.teal], ['Food journal 30 hari', 40, K.blue], ['MPASI Pertama', 33, K.coral]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 30,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, goals.map(([n, p, c]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: '22px 26px',
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      color: K.navy
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 28,
      color: c
    }
  }, p, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 18,
      borderRadius: 999,
      background: K.surfaceAlt,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: p + '%',
      height: '100%',
      background: c,
      borderRadius: 999
    }
  })))));
}
const TOUR = [{
  tag: 'Dashboard',
  title: 'Semua progres, sekilas',
  body: 'Modul, jam belajar dan streak journal tercatat otomatis.',
  Mock: MockDash
}, {
  tag: 'Jadwal Harian',
  title: 'Rutinitas yang lebih tenang',
  body: 'Jadwal, prioritas dan catatan dalam satu tempat.',
  Mock: MockPlanner
}, {
  tag: 'Target Belajar',
  title: 'Lihat progresmu tumbuh',
  body: 'Bar progres visual bikin Bunda tetap semangat.',
  Mock: MockGoals
}];
function TourSlide({
  index
}) {
  const total = TOUR.length + 2;
  if (index === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: '#fff',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 520,
        background: K.blue100
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 110,
        left: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        background: '#fff',
        color: K.blue700,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 28,
        padding: '12px 26px',
        borderRadius: 999,
        boxShadow: '0 4px 14px rgba(26,39,68,.1)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "layout-dashboard",
      size: 26
    }), " TUR PLATFORM")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 230,
        left: 80,
        right: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 88,
        color: K.navy,
        lineHeight: 1.02
      }
    }, "Intip ruang ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: K.blue
      }
    }, "belajar"), " Bunda")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 150,
        left: 80,
        right: 80,
        background: K.navy,
        borderRadius: 32,
        padding: 30,
        transform: 'rotate(-2deg)'
      }
    }, /*#__PURE__*/React.createElement(MockDash, null)), /*#__PURE__*/React.createElement(TourFooter, {
      n: 1,
      total: total
    }));
  }
  if (index === total - 1) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: K.blue,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 200,
        left: 80,
        right: 80,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 100,
        color: '#fff',
        lineHeight: 1.02
      }
    }, "Siap mulai belajar?"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 42,
        color: 'rgba(255,255,255,.9)',
        marginTop: 28
      }
    }, "Akses seumur hidup \xB7 HP, tablet & laptop")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-heart.svg",
      alt: "",
      style: {
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        top: 440,
        width: 300
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 200,
        left: 0,
        right: 0,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        background: '#fff',
        color: K.blue700,
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 40,
        padding: '24px 50px',
        borderRadius: 999
      }
    }, "Ikut kelas \u2014 Rp149rb")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 56,
        left: 80,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 26,
        color: 'rgba(255,255,255,.85)'
      }
    }, "@kidomido"));
  }
  const t = TOUR[index - 1];
  const Mock = t.Mock;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: '#fff',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 90,
      left: 80,
      right: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: K.blue
    }
  }, String(index).padStart(2, '0'), " \xB7 ", t.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 72,
      color: K.navy,
      lineHeight: 1.05,
      marginTop: 12
    }
  }, t.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 38,
      color: K.fg2,
      marginTop: 16
    }
  }, t.body)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 400,
      left: 80,
      right: 80,
      bottom: 170,
      background: K.bg,
      borderRadius: 32,
      border: `1px solid ${K.border}`,
      overflow: 'hidden',
      boxShadow: '0 24px 50px rgba(26,39,68,.14)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      background: '#fff',
      borderBottom: `1px solid ${K.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 24px'
    }
  }, [K.coral, K.yellow, K.teal].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 16,
      height: 16,
      borderRadius: 999,
      background: c
    }
  }))), /*#__PURE__*/React.createElement(Mock, null)), /*#__PURE__*/React.createElement(TourFooter, {
    n: index + 1,
    total: total
  }));
}
Object.assign(window, {
  TourSlide,
  TOUR_COUNT: TOUR.length + 2
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/carousel-tour.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/carousel-wins.jsx
try { (() => {
/* global React, K, Icon, Confetti */
// CAROUSEL PACK B — "Real wins" testimonials.
// Style: warm & soft. Off-white with yellow blobs, rounded quote cards,
// 5-star ratings, colorful avatar initials. Friendly, social-proof vibe.

function Stars() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(Icon, {
    key: i,
    name: "star",
    size: 34,
    color: K.yellow
  })));
}
function WinFooter({
  n,
  total,
  dark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 56,
      left: 80,
      right: 80,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    style: {
      height: 44,
      width: 44
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.85)' : K.fg2
    }
  }, "@kidomido")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.6)' : K.fg3
    }
  }, n, "/", total), n < total && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      color: dark ? '#fff' : K.navy,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, "Lanjut ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 28,
    color: dark ? '#fff' : K.navy
  }))));
}
const WINS = [{
  quote: 'Sekarang jam makan nggak lagi drama. Si kecil mulai mau coba sayur!',
  name: 'Maya R.',
  role: 'Bunda dari Kenzo, 2 thn',
  c: K.teal
}, {
  quote: 'Food journal-nya bikin aku paham pola makan anak. Dokter juga terbantu.',
  name: 'Dewi K.',
  role: 'Bunda dari Alya, 14 bln',
  c: K.blue
}, {
  quote: 'Videonya singkat, bisa ditonton pas anak tidur siang. Pas banget buat ibu kerja.',
  name: 'Putri S.',
  role: 'Bunda dari Raka, 4 thn',
  c: K.coral
}];
function WinsSlide({
  index
}) {
  const total = WINS.length + 2;
  if (index === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: K.bg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        width: 700,
        height: 700,
        borderRadius: '50%',
        background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)',
        right: -180,
        top: -160
      }
    }), /*#__PURE__*/React.createElement(Confetti, {
      items: [{
        x: 100,
        y: 360,
        s: 26,
        r: 14,
        color: K.blue
      }, {
        x: 150,
        y: 720,
        s: 20,
        r: -8,
        color: K.coral,
        round: true
      }]
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 110,
        left: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        background: K.coral100,
        color: K.coral700,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 28,
        padding: '12px 26px',
        borderRadius: 999
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "heart",
      size: 26
    }), " DIPERCAYA 12.400+ BUNDA")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 320,
        left: 80,
        right: 120
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 116,
        color: K.navy,
        lineHeight: 1
      }
    }, "Cerita nyata, ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: K.teal
      }
    }, "hasil nyata")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 42,
        color: K.fg2,
        marginTop: 30
      }
    }, "Geser untuk kenalan dengan mereka \u2192")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-star.svg",
      alt: "",
      style: {
        position: 'absolute',
        right: 60,
        bottom: 150,
        width: 310
      }
    }), /*#__PURE__*/React.createElement(WinFooter, {
      n: 1,
      total: total
    }));
  }
  if (index === total - 1) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: K.navy,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 200,
        left: 80,
        right: 80,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(Stars, null), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(1.4)',
        display: 'inline-block'
      }
    }, /*#__PURE__*/React.createElement(Stars, null))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 92,
        color: '#fff',
        lineHeight: 1.05,
        marginTop: 50
      }
    }, "Giliran Bunda berikutnya."), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 42,
        color: 'rgba(255,255,255,.8)',
        marginTop: 26
      }
    }, "Ikut kelasnya \u2014 cek link di bio.")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-heart.svg",
      alt: "",
      style: {
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: 200,
        width: 300
      }
    }), /*#__PURE__*/React.createElement(WinFooter, {
      n: total,
      total: total,
      dark: true
    }));
  }
  const w = WINS[index - 1];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 600,
      height: 600,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#E8EBF2,rgba(232,235,242,0) 70%)',
      left: -160,
      bottom: -140
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 150,
      left: 80,
      right: 80,
      background: '#fff',
      borderRadius: 44,
      padding: 64,
      boxShadow: '0 30px 70px rgba(26,39,68,.12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 150,
      color: w.c,
      lineHeight: .5,
      height: 80
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 60,
      color: K.navy,
      lineHeight: 1.25
    }
  }, w.quote), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 50
    }
  }, /*#__PURE__*/React.createElement(Stars, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 92,
      height: 92,
      borderRadius: 999,
      background: w.c,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 44,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, w.name[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 40,
      color: K.navy
    }
  }, w.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 32,
      color: K.fg3
    }
  }, w.role)))), /*#__PURE__*/React.createElement(WinFooter, {
    n: index + 1,
    total: total
  }));
}
Object.assign(window, {
  WinsSlide,
  WINS_COUNT: WINS.length + 2
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/carousel-wins.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/carousel.jsx
try { (() => {
/* global React, K, Icon, Confetti */
// Educational content carousel for Kidomido — a 6-slide swipeable sequence.
// Topic: "Cara membaca sinyal lapar & kenyang si kecil."
// Each slide is 1080×1080. Slides share a consistent template for cohesion.

function SlideShell({
  children,
  bg = K.bg,
  n,
  total,
  dark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, children, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 56,
      left: 70,
      right: 70,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    style: {
      height: 46,
      width: 46
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.8)' : K.fg2
    }
  }, "@kidomido")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.55)' : K.fg3
    }
  }, n, " / ", total), n < total && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      color: dark ? '#fff' : K.navy,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, "Geser ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 30,
    color: dark ? '#fff' : K.navy
  })))));
}

// Cover slide
function EduCover({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement(SlideShell, {
    bg: K.navy,
    n: n,
    total: total,
    dark: true
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 110,
      y: 130,
      s: 30,
      r: 14,
      color: K.blue
    }, {
      x: 930,
      y: 110,
      s: 24,
      r: -10,
      color: K.coral
    }, {
      x: 120,
      y: 760,
      s: 22,
      r: 18,
      color: K.yellow,
      round: true
    }, {
      x: 950,
      y: 700,
      s: 26,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 90,
      left: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(18,151,122,.18)',
      color: K.teal,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '12px 26px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "book-open",
    size: 26
  }), " MPASI 101")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 250,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 96,
      color: '#fff',
      lineHeight: 1.02
    }
  }, "Cara membaca sinyal ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "lapar & kenyang")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: 'rgba(255,255,255,.75)',
      marginTop: 30,
      lineHeight: 1.4
    }
  }, "4 langkah sederhana, bisa dicoba hari ini. \u2192")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-bowl.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 50,
      bottom: 150,
      width: 300
    }
  }));
}

// Reusable numbered step slide
function EduStep({
  n,
  total,
  step,
  accent,
  tint,
  icon,
  title,
  body
}) {
  return /*#__PURE__*/React.createElement(SlideShell, {
    n: n,
    total: total
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 90,
      left: 70,
      display: 'flex',
      alignItems: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 96,
      height: 96,
      borderRadius: 28,
      background: accent,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 54,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, step), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: accent
    }
  }, "Langkah ", step)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 270,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 76,
      color: K.navy,
      lineHeight: 1.05
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 42,
      color: K.fg2,
      lineHeight: 1.45,
      marginTop: 28
    },
    dangerouslySetInnerHTML: {
      __html: body
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 70,
      bottom: 200,
      width: 220,
      height: 220,
      borderRadius: 40,
      background: tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 120,
    color: accent,
    strokeWidth: 1.8
  })));
}

// Closing / CTA slide
function EduCTA({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement(SlideShell, {
    bg: K.teal,
    n: n,
    total: total,
    dark: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 150,
      left: 70,
      right: 70,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 88,
      color: '#fff',
      lineHeight: 1.05
    }
  }, "Simpan untuk", /*#__PURE__*/React.createElement("br", null), "jam makan berikutnya"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: 'rgba(255,255,255,.85)',
      marginTop: 28,
      lineHeight: 1.4
    }
  }, "Mau belajar lebih lengkap bareng kami?")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-sprout.svg",
    alt: "",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      top: 410,
      width: 320
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 200,
      left: 70,
      right: 70,
      display: 'flex',
      justifyContent: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: '#fff',
      color: K.navy,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      padding: '24px 40px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bookmark",
    size: 32,
    color: K.navy
  }), " Simpan"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      padding: '24px 40px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "heart",
    size: 32,
    color: "#fff"
  }), " Ikuti")));
}

// Ordered slide list + renderer
const EDU_SLIDES = [{
  key: 'cover'
}, {
  key: 'step',
  step: 1,
  accent: K.teal,
  tint: K.teal100,
  icon: 'eye',
  title: 'Amati tanda lapar',
  body: 'Membuka mulut, mencondongkan badan, menunjuk makanan. Itu tanda <b>siap makan</b>.'
}, {
  key: 'step',
  step: 2,
  accent: K.blue,
  tint: K.blue100,
  icon: 'hand',
  title: 'Kenali tanda kenyang',
  body: 'Menutup mulut, memalingkan wajah, mendorong sendok. Hargai sinyalnya.'
}, {
  key: 'step',
  step: 3,
  accent: K.coral,
  tint: K.coral100,
  icon: 'timer',
  title: 'Batasi 30 menit',
  body: 'Lebih dari <b>30 menit</b> justru melelahkan. Akhiri dengan tenang, coba lagi nanti.'
}, {
  key: 'step',
  step: 4,
  accent: K.yellow700,
  tint: K.yellow100,
  icon: 'notebook-pen',
  title: 'Catat di food journal',
  body: 'Tulis menu, porsi dan respons si kecil. Pola akan terlihat dalam seminggu.'
}, {
  key: 'cta'
}];
function EduSlide({
  index
}) {
  const total = EDU_SLIDES.length;
  const s = EDU_SLIDES[index];
  const n = index + 1;
  if (s.key === 'cover') return /*#__PURE__*/React.createElement(EduCover, {
    n: n,
    total: total
  });
  if (s.key === 'cta') return /*#__PURE__*/React.createElement(EduCTA, {
    n: n,
    total: total
  });
  return /*#__PURE__*/React.createElement(EduStep, {
    n: n,
    total: total,
    ...s
  });
}
Object.assign(window, {
  EduSlide,
  EDU_SLIDES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/carousel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/lib.jsx
try { (() => {
/* global React */
// Shared primitives for the Kidomido UI kits.

const K = {
  navy: '#1A2744',
  navy500: '#2E3E60',
  navy300: '#6B7894',
  blue: '#5B6B8F',
  blue700: '#45557A',
  blue100: '#E8EBF2',
  teal: '#12977A',
  teal700: '#0E7C64',
  teal100: '#D5F1E8',
  coral: '#FF5757',
  coral700: '#E5483F',
  coral100: '#FFE4E0',
  yellow: '#FCBF10',
  yellow700: '#C99300',
  yellow100: '#FFF2C7',
  bg: '#F6F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F0EA',
  border: '#E7E5DD',
  fg1: '#1A2744',
  fg2: '#4A546B',
  fg3: '#8A91A3',
  display: "'Fredoka', system-ui, sans-serif",
  body: "'Poppins', system-ui, sans-serif"
};

// Lucide-backed icon. Re-renders SVG on each paint so it survives React updates.
function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      if (color) svg.style.color = color;
    }
  });
  return React.createElement('span', {
    ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  });
}

// Decorative confetti scatter — sparse, brand-colored, edge-placed.
function Confetti({
  items
}) {
  const palette = [K.blue, K.teal, K.coral, K.yellow];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, items.map((it, idx) => {
    const c = it.color || palette[idx % palette.length];
    const base = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      width: it.s || 16,
      height: it.s || 16,
      background: c,
      borderRadius: it.round ? '50%' : 5,
      transform: `rotate(${it.r || 0}deg)`,
      opacity: it.o ?? 1
    };
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: base
    });
  }));
}

// Primary / secondary / promo / navy / ghost button.
function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const variants = {
    primary: {
      bg: K.teal,
      color: '#fff',
      shadow: '0 8px 20px rgba(18,151,122,.32)',
      hoverBg: K.teal700
    },
    promo: {
      bg: K.coral,
      color: '#fff',
      shadow: '0 8px 20px rgba(255,87,87,.32)',
      hoverBg: K.coral700
    },
    navy: {
      bg: K.navy,
      color: '#fff',
      shadow: '0 6px 16px rgba(26,39,68,.2)',
      hoverBg: K.navy500
    },
    secondary: {
      bg: '#fff',
      color: K.blue700,
      border: `1.5px solid ${K.blue}`,
      hoverBg: K.blue100
    },
    ghost: {
      bg: 'transparent',
      color: K.navy,
      hoverBg: 'rgba(26,39,68,.06)'
    }
  };
  const v = variants[variant];
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 16px' : '11px 22px';
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 14.5;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: fs,
      border: v.border || 'none',
      background: hover && v.hoverBg ? v.hoverBg : v.bg,
      color: v.color,
      cursor: 'pointer',
      borderRadius: 12,
      padding: pad,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: down ? '0 2px 8px rgba(18,151,122,.25)' : hover ? v.shadow ? v.shadow.replace('20px', '26px') : 'none' : v.shadow || 'none',
      transform: down ? 'scale(.97)' : hover ? 'translateY(-2px)' : 'none',
      transition: 'all .18s cubic-bezier(.2,.8,.2,1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: fs + 3
  }), children);
}
Object.assign(window, {
  K,
  Icon,
  Confetti,
  Button
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/lib.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/posts-extra.jsx
try { (() => {
/* global React, K, Icon, Confetti, Lockup, Handle, DotGrid */
// Extra Kidomido social templates — more feed variations, story variations and
// two new aspect ratios (Pinterest pin + link/cover banner).
// Native pixel sizes; the gallery scales them down.

// =========================================================================
// FEED · 1080×1080
// =========================================================================

// --- Event / live workshop announcement (slate) ---------------------------
function AnnouncementPost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.blue,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(DotGrid, {
    color: "rgba(255,255,255,.45)",
    x: 780,
    y: 760,
    cols: 6,
    rows: 6,
    gap: 30,
    r: 5,
    opacity: .5
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 250,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(255,255,255,.2)',
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '12px 26px',
      borderRadius: 999,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 999,
      background: K.coral,
      display: 'inline-block'
    }
  }), " LIVE GRATIS"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 92,
      color: '#fff',
      lineHeight: 1.02
    }
  }, "Kenali GTM", /*#__PURE__*/React.createElement("br", null), "dalam 60 Menit")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 600,
      left: 70,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, [['calendar', 'Kamis, 10 Juli'], ['clock', '16.00 WIB · via Zoom'], ['gift', 'Gratis food journal untuk peserta']].map(([ic, t]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 18,
      background: 'rgba(255,255,255,.18)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 34,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 36,
      color: '#fff'
    }
  }, t)))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-bowl.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 40,
      bottom: 150,
      width: 300
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, {
    dark: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      right: 70,
      background: '#fff',
      color: K.blue700,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '18px 36px',
      borderRadius: 18
    }
  }, "Daftar gratis"));
}

// --- Big statistic / data highlight (white) ------------------------------
function StatPost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: '#fff',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 560,
      height: 560,
      borderRadius: '50%',
      background: K.teal100,
      left: -160,
      bottom: -160
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 260,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.12em',
      color: K.teal700,
      textTransform: 'uppercase'
    }
  }, "Bunda tahu?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 300,
      color: K.teal,
      lineHeight: .9,
      marginTop: 10
    }
  }, "60", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 150
    }
  }, "%+")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 58,
      color: K.navy,
      lineHeight: 1.12,
      marginTop: 10
    }
  }, "balita di Indonesia pernah mengalami masalah makan, termasuk GTM."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 28,
      color: K.fg3,
      marginTop: 28
    }
  }, "Sumber: tulis referensi studi di sini")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      right: 70,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '18px 34px',
      borderRadius: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bookmark",
    size: 30,
    color: "#fff"
  }), " Simpan"));
}

// --- "This or That" engagement post (off-white) --------------------------
function ThisOrThatPost() {
  const Side = ({
    bg,
    icon,
    label
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: bg,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 30
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 180,
      height: 180,
      borderRadius: 44,
      background: 'rgba(255,255,255,.22)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 96,
    color: "#fff",
    strokeWidth: 1.8
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 50,
      color: '#fff',
      textAlign: 'center',
      lineHeight: 1.1,
      padding: '0 40px'
    }
  }, label));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      left: 0,
      right: 0,
      textAlign: 'center',
      zIndex: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    scale: 1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 62,
      color: K.navy,
      marginTop: 26
    }
  }, "Pilih yang mana?")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 280,
      left: 0,
      right: 0,
      bottom: 200,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Side, {
    bg: K.teal,
    icon: "utensils",
    label: "BLW / finger food"
  }), /*#__PURE__*/React.createElement(Side, {
    bg: K.coral,
    icon: "soup",
    label: "Disuapi bubur"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '54%',
      left: '50%',
      transform: 'translate(-50%,-50%)',
      width: 150,
      height: 150,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 14px 34px rgba(26,39,68,.22)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 56,
      color: K.navy,
      zIndex: 4
    }
  }, "VS"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 70,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 40,
      color: K.navy
    }
  }, "Tulis pilihan Bunda di komentar"));
}

// --- Single testimonial / review card (warm yellow) ----------------------
function ReviewPost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.yellow100,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(DotGrid, {
    color: K.yellow700,
    x: 70,
    y: 120,
    cols: 4,
    rows: 4,
    gap: 28,
    r: 4,
    opacity: .3
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 250,
      left: 70,
      right: 70,
      background: '#fff',
      borderRadius: 36,
      padding: '60px 56px',
      boxShadow: '0 30px 60px rgba(26,39,68,.12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 26
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(Icon, {
    key: i,
    name: "star",
    size: 56,
    color: K.yellow700,
    strokeWidth: 0,
    style: {
      fill: K.yellow
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 56,
      color: K.navy,
      lineHeight: 1.25
    }
  }, "\u201CAkhirnya jam makan jadi ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "tenang"), ". Dua minggu ikut kelas, si kecil mulai mau coba menu baru.\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 84,
      height: 84,
      borderRadius: 999,
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, "RA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 36,
      color: K.navy
    }
  }, "Rani A."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 28,
      color: K.fg3
    }
  }, "Peserta kelas \xB7 Jakarta")))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-heart.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 60,
      bottom: 70,
      width: 220
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 86,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, null)));
}

// --- Launch countdown (navy) ---------------------------------------------
function CountdownPost() {
  const boxes = [['03', 'hari'], ['12', 'jam'], ['45', 'menit']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.navy,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 110,
      y: 140,
      s: 28,
      r: 14,
      color: K.blue
    }, {
      x: 940,
      y: 120,
      s: 24,
      r: -10,
      color: K.coral
    }, {
      x: 120,
      y: 760,
      s: 22,
      r: 18,
      color: K.yellow,
      round: true
    }, {
      x: 950,
      y: 720,
      s: 26,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 270,
      left: 70,
      right: 70,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 32,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Sebentar lagi, Bun"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 108,
      color: '#fff',
      lineHeight: 1.0,
      marginTop: 18
    }
  }, "Kelas MPASI", /*#__PURE__*/React.createElement("br", null), "dibuka dalam")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 620,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      gap: 28
    }
  }, boxes.map(([num, unit]) => /*#__PURE__*/React.createElement("div", {
    key: unit,
    style: {
      width: 220,
      height: 220,
      borderRadius: 32,
      background: 'rgba(255,255,255,.08)',
      border: '2px solid rgba(255,255,255,.16)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 110,
      color: K.teal,
      lineHeight: 1
    }
  }, num), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 32,
      color: 'rgba(255,255,255,.7)',
      letterSpacing: '.08em',
      textTransform: 'uppercase'
    }
  }, unit)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, {
    dark: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      right: 70,
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '18px 36px',
      borderRadius: 18
    }
  }, "Ingatkan saya"));
}

// =========================================================================
// STORY · 1080×1920
// =========================================================================

// --- Quote story (off-white) ---------------------------------------------
function QuoteStory() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1920,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 640,
      height: 640,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#D5F1E8,rgba(213,241,232,0) 70%)',
      left: -160,
      top: 120
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 520,
      height: 520,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)',
      right: -140,
      bottom: 360
    }
  }), /*#__PURE__*/React.createElement(DotGrid, {
    color: K.blue,
    x: 760,
    y: 220,
    cols: 5,
    rows: 6,
    gap: 28,
    r: 5,
    opacity: .3
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 110,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    scale: 1.2
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 560,
      left: 90,
      right: 90,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 200,
      color: K.teal,
      lineHeight: .5,
      height: 110
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 100,
      color: K.navy,
      lineHeight: 1.14
    }
  }, "Langkah kecil setiap hari, ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "lebih kuat"), " dari rencana besar.")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-sprout.svg",
    alt: "",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: 320,
      width: 400
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 180,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 40,
      color: K.fg2
    }
  }, "Ketuk untuk lanjut \u2192"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 80,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Handle, null))));
}

// --- Poll / question sticker story (navy) ---------------------------------
function PollStory() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1920,
      background: K.navy,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 130,
      y: 360,
      s: 34,
      r: 14,
      color: K.blue
    }, {
      x: 880,
      y: 300,
      s: 26,
      r: -10,
      color: K.coral
    }, {
      x: 150,
      y: 1380,
      s: 24,
      r: 18,
      color: K.yellow,
      round: true
    }, {
      x: 900,
      y: 1320,
      s: 30,
      r: 10,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 110,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.2
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 420,
      left: 90,
      right: 90,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      letterSpacing: '.12em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Polling singkat"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 104,
      color: '#fff',
      lineHeight: 1.06,
      marginTop: 22
    }
  }, "Si kecil paling susah makan saat\u2026?")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 880,
      left: 90,
      right: 90,
      background: '#fff',
      borderRadius: 40,
      overflow: 'hidden',
      boxShadow: '0 24px 60px rgba(0,0,0,.3)'
    }
  }, [['Makan malam', K.teal, '64%'], ['Sarapan', K.coral, '36%']].map(([label, c, pct], i) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      position: 'relative',
      padding: '46px 50px',
      borderTop: i ? `2px solid ${K.border}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      width: pct,
      background: i ? K.coral100 : K.teal100
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 54,
      color: K.navy
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 54,
      color: c
    }
  }, pct))))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-journal.svg",
    alt: "",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: 250,
      width: 340
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 80,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Handle, {
    dark: true
  }))));
}

// =========================================================================
// PINTEREST PIN · 1000×1500 (2:3)
// =========================================================================
function PinPost() {
  const tips = ['Duduk bareng di meja makan', 'Porsi kecil, boleh tambah', 'Kenalkan 1 menu baru', 'Akhiri tanpa drama'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1000,
      height: 1500,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 620,
      background: K.navy,
      borderRadius: '0 0 64px 64px'
    }
  }), /*#__PURE__*/React.createElement(DotGrid, {
    color: "rgba(255,255,255,.4)",
    x: 720,
    y: 90,
    cols: 5,
    rows: 5,
    gap: 28,
    r: 5,
    opacity: .4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 60,
      left: 64
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 220,
      left: 64,
      right: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Simpan dulu, Bun"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 92,
      color: '#fff',
      lineHeight: 1.04,
      marginTop: 16
    }
  }, "4 kebiasaan makan yang tenang")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 700,
      left: 64,
      right: 64,
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, tips.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      background: '#fff',
      borderRadius: 24,
      padding: '26px 30px',
      boxShadow: '0 8px 22px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 999,
      background: [K.teal, K.blue, K.coral, K.yellow700][i],
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 34,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 40,
      color: K.navy
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      left: 64,
      right: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(Handle, null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      color: K.teal700
    }
  }, "kidomido.id")));
}

// =========================================================================
// LINK / COVER BANNER · 1200×630 (1.91:1)
// =========================================================================
function CoverBanner() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1200,
      height: 630,
      background: K.teal,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(DotGrid, {
    color: "rgba(255,255,255,.45)",
    x: 60,
    y: 420,
    cols: 6,
    rows: 4,
    gap: 28,
    r: 5,
    opacity: .4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 520,
      height: 520,
      borderRadius: '50%',
      background: 'rgba(255,255,255,.08)',
      right: -120,
      top: -120
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 80
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.05
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 220,
      left: 80,
      right: 440
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 76,
      color: '#fff',
      lineHeight: 1.04
    }
  }, "Kelas parenting yang bikin tenang."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 30,
      color: 'rgba(255,255,255,.85)',
      marginTop: 22,
      lineHeight: 1.4
    }
  }, "Video singkat & modul praktis untuk Bunda dengan anak 0\u20137 tahun.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 70,
      left: 80,
      background: '#fff',
      color: K.teal700,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '16px 34px',
      borderRadius: 16
    }
  }, "kidomido.id"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-star.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 70,
      bottom: 110,
      width: 340
    }
  }));
}
Object.assign(window, {
  AnnouncementPost,
  StatPost,
  ThisOrThatPost,
  ReviewPost,
  CountdownPost,
  QuoteStory,
  PollStory,
  PinPost,
  CoverBanner
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/posts-extra.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/posts.jsx
try { (() => {
/* global React, K, Icon, Confetti */
// Kidomido social-media post templates, drawn at native pixel sizes.
// Each returns a fixed-size canvas; the gallery scales them down.

// --- shared bits ---------------------------------------------------------
function Lockup({
  dark,
  scale = 1
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14 * scale
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    style: {
      height: 64 * scale,
      width: 64 * scale
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 32 * scale,
      color: dark ? '#fff' : K.navy
    }
  }, "Kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 11 * scale,
      letterSpacing: '.2em',
      color: K.teal,
      marginTop: 4 * scale
    }
  }, "KELAS PARENTING")));
}
function Handle({
  dark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.75)' : K.fg2,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 999,
      background: K.coral,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 16
    }
  }, "@"), "Kidomido");
}
function DotGrid({
  color,
  x,
  y,
  cols = 6,
  rows = 6,
  gap = 26,
  r = 5,
  opacity = 1
}) {
  const dots = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) dots.push(/*#__PURE__*/React.createElement("circle", {
    key: i + '-' + j,
    cx: i * gap + r,
    cy: j * gap + r,
    r: r,
    fill: color
  }));
  return /*#__PURE__*/React.createElement("svg", {
    width: cols * gap,
    height: rows * gap,
    style: {
      position: 'absolute',
      left: x,
      top: y,
      opacity
    }
  }, dots);
}

// --- 1080×1080 promo -----------------------------------------------------
function PromoPost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.navy,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 120,
      y: 120,
      s: 34,
      r: 14,
      color: K.blue
    }, {
      x: 940,
      y: 90,
      s: 26,
      r: -10,
      color: K.coral
    }, {
      x: 90,
      y: 880,
      s: 22,
      r: 20,
      color: K.yellow,
      round: true
    }, {
      x: 980,
      y: 820,
      s: 30,
      r: 12,
      color: K.teal
    }, {
      x: 540,
      y: 70,
      s: 18,
      r: 0,
      color: K.coral,
      round: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 250,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(255,87,87,.2)',
      color: K.coral,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '12px 26px',
      borderRadius: 999,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "zap",
    size: 28
  }), " PROMO TERBATAS"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 150,
      color: '#fff',
      lineHeight: .95
    }
  }, "HEMAT ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.coral
    }
  }, "50%")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 46,
      color: '#fff',
      marginTop: 10
    }
  }, "semua kelas parenting"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 22,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 80,
      color: K.teal
    }
  }, "Rp149rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 44,
      color: 'rgba(255,255,255,.4)',
      textDecoration: 'line-through'
    }
  }, "Rp298rb"))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-star.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 48,
      bottom: 150,
      width: 340
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, {
    dark: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      right: 70,
      background: K.teal,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '18px 36px',
      borderRadius: 18
    }
  }, "Cek link di bio \u2192"));
}

// --- 1080×1080 quote -----------------------------------------------------
function QuotePost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(DotGrid, {
    color: K.blue,
    x: 70,
    y: 250,
    cols: 5,
    rows: 8,
    gap: 30,
    r: 5,
    opacity: .35
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 520,
      height: 520,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)',
      right: -120,
      top: -120
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 330,
      left: 110,
      right: 110,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 120,
      color: K.teal,
      lineHeight: .6,
      height: 60
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 78,
      color: K.navy,
      lineHeight: 1.12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "Proses"), ", bukan sulap. Pelan-pelan, Bun.")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-sprout.svg",
    alt: "",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: 140,
      width: 300
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Handle, null))));
}

// --- 1080×1080 product feature ------------------------------------------
function FeaturePost() {
  const donut = `conic-gradient(${K.teal} 0 38%, ${K.coral} 38% 60%, ${K.yellow} 60% 78%, ${K.blue} 78% 90%, ${K.navy300} 90% 100%)`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: '#fff',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 360,
      background: K.teal100
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 210,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.12em',
      color: K.teal700,
      textTransform: 'uppercase'
    }
  }, "Fitur baru"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 68,
      color: K.navy,
      lineHeight: 1.05,
      marginTop: 12
    }
  }, "Food Journal", /*#__PURE__*/React.createElement("br", null), "Harian")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 440,
      left: 70,
      right: 70,
      background: K.bg,
      borderRadius: 28,
      padding: 36,
      boxShadow: '0 30px 60px rgba(26,39,68,.16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 20,
      marginBottom: 24
    }
  }, [['Pagi', '75%', K.teal700], ['Siang', '60%', K.coral700], ['Sore', '92%', K.navy]].map(([l, v, c]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: '22px 24px',
      boxShadow: '0 2px 8px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 20,
      color: K.fg3,
      textTransform: 'uppercase',
      letterSpacing: '.05em'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 48,
      color: c,
      marginTop: 8
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 180,
      height: 180,
      borderRadius: '50%',
      background: donut,
      position: 'relative',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 42,
      background: '#fff',
      borderRadius: '50%'
    }
  })), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 140",
    style: {
      flex: 1,
      height: 160
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.teal,
    strokeWidth: "6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "10,110 60,80 110,92 160,50 210,62 270,28 312,40"
  }), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.coral,
    strokeWidth: "6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "10,124 60,116 110,104 160,110 210,92 270,98 312,82"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      right: 70,
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      padding: '18px 36px',
      borderRadius: 18
    }
  }, "Coba sekarang"));
}

// --- 1080×1080 tips list -------------------------------------------------
function TipPost() {
  const tips = ['Jadwal makan yang teratur', 'Maksimal 30 menit per sesi', 'Tanpa gadget di meja makan', 'Pujian, bukan paksaan'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.teal,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement(DotGrid, {
    color: "rgba(255,255,255,.5)",
    x: 820,
    y: 120,
    cols: 6,
    rows: 6,
    gap: 30,
    r: 5,
    opacity: .4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 70,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 240,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 72,
      color: '#fff',
      lineHeight: 1.05
    }
  }, "4 aturan makan", /*#__PURE__*/React.createElement("br", null), "yang bikin tenang")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 460,
      left: 70,
      right: 360,
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, tips.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      background: 'rgba(255,255,255,.16)',
      borderRadius: 20,
      padding: '22px 28px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 58,
      height: 58,
      borderRadius: 999,
      background: '#fff',
      color: K.teal700,
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 34,
      color: '#fff'
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  })))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-bowl.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 50,
      bottom: 120,
      width: 280
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 64,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(Handle, {
    dark: true
  })));
}

// --- 1080×1920 story -----------------------------------------------------
function StoryPost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1920,
      background: K.bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1100,
      background: K.navy,
      borderRadius: '0 0 80px 80px'
    }
  }), /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 120,
      y: 360,
      s: 36,
      r: 14,
      color: K.blue
    }, {
      x: 900,
      y: 300,
      s: 28,
      r: -10,
      color: K.coral
    }, {
      x: 160,
      y: 820,
      s: 24,
      r: 18,
      color: K.yellow,
      round: true
    }, {
      x: 920,
      y: 760,
      s: 30,
      r: 10,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 90,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    dark: true,
    scale: 1.3
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 300,
      left: 80,
      right: 80,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Kelas baru"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 110,
      color: '#fff',
      lineHeight: 1.02,
      marginTop: 20
    }
  }, "Makan lebih", /*#__PURE__*/React.createElement("br", null), "tenang")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-heart.svg",
    alt: "",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      top: 740,
      width: 440
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 1230,
      left: 80,
      right: 80,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: K.fg2,
      lineHeight: 1.5
    }
  }, "Kelas Anti-GTM untuk Bunda dengan si kecil 6 bln\u20137 thn. Akses seumur hidup.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 280,
      left: 80,
      right: 80,
      background: K.teal,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 46,
      padding: '32px',
      borderRadius: 26,
      textAlign: 'center',
      boxShadow: '0 16px 40px rgba(18,151,122,.4)'
    }
  }, "Ikut kelas \u2014 Rp149rb"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 130,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      color: K.navy
    }
  }, "\u2191 Geser ke atas"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 60,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Handle, null))));
}

// --- 1080×1080 profile avatar -------------------------------------------
function AvatarPost() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: K.navy,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 760,
      height: 760,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#FFFFFF,#F6F7F4 60%,rgba(246,247,244,0) 72%)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    style: {
      position: 'relative',
      width: 560,
      height: 560
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 70,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13,
      color: 'rgba(255,255,255,.5)',
      letterSpacing: '.1em'
    }
  }, "1080 \xD7 1080 \xB7 PROFILE AVATAR"));
}
Object.assign(window, {
  PromoPost,
  QuotePost,
  FeaturePost,
  TipPost,
  StoryPost,
  AvatarPost
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/posts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Features.jsx
try { (() => {
/* global React, K, Icon */
// Feature grid — four benefit cards with tinted icon chips.

function Features() {
  const feats = [{
    icon: 'stethoscope',
    tint: K.teal100,
    fg: K.teal700,
    title: 'Berbasis sains',
    body: 'Disusun dari panduan WHO & IDAI, dijelaskan dengan bahasa sehari-hari.'
  }, {
    icon: 'play-circle',
    tint: K.blue100,
    fg: K.blue700,
    title: 'Video 5–10 menit',
    body: 'Materi singkat yang bisa ditonton sambil si kecil tidur siang.'
  }, {
    icon: 'notebook-pen',
    tint: K.yellow100,
    fg: K.yellow700,
    title: 'Praktik langsung',
    body: 'Worksheet dan food journal harian supaya ilmunya langsung dipakai di rumah.'
  }, {
    icon: 'heart-handshake',
    tint: K.coral100,
    fg: K.coral700,
    title: 'Tanpa rasa bersalah',
    body: 'Komunitas dan sesi tanya jawab yang hangat — Bunda nggak sendirian.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '40px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: K.teal
    }
  }, "Kenapa Kidomido"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 36,
      color: K.navy,
      margin: '10px 0 0'
    }
  }, "Semua yang Bunda butuhkan, dalam satu kelas")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 20
    }
  }, feats.map((f, i) => /*#__PURE__*/React.createElement(FeatureCard, {
    key: i,
    ...f
  }))));
}
function FeatureCard({
  icon,
  tint,
  fg,
  title,
  body
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      boxShadow: hover ? '0 18px 40px rgba(26,39,68,.12)' : '0 2px 8px rgba(26,39,68,.07)',
      transform: hover ? 'translateY(-4px)' : 'none',
      transition: 'all .2s cubic-bezier(.2,.8,.2,1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: tint,
      color: fg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 18,
      color: K.navy,
      margin: '0 0 8px',
      lineHeight: 1.25
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      lineHeight: 1.5,
      color: K.fg2,
      margin: 0
    }
  }, body));
}
Object.assign(window, {
  Features
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Features.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
/* global React, K, Icon */
// Site footer with brand mark, link columns, and social handles.

function Footer() {
  const cols = [{
    h: 'Kelas',
    items: ['Anti-GTM', 'MPASI Pertama', 'Tumbuh Kembang', 'Paket Hemat']
  }, {
    h: 'Kidomido',
    items: ['Tentang kami', 'Cara belajar', 'Testimoni', 'Kontak']
  }, {
    h: 'Bantuan',
    items: ['Pusat bantuan', 'Panduan akses', 'FAQ', 'Refund']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: '#fff',
      borderTop: `1px solid ${K.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '48px 28px 28px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "Kidomido",
    style: {
      width: 40,
      height: 40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 19,
      color: K.navy
    }
  }, "Kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 8.5,
      letterSpacing: '.22em',
      color: K.teal
    }
  }, "KELAS PARENTING"))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 13.5,
      color: K.fg2,
      lineHeight: 1.55,
      maxWidth: 280,
      margin: '0 0 16px'
    }
  }, "Belajar tenang, praktik nyata, tumbuh bareng si kecil."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, [{
    name: 'Instagram',
    path: 'M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.6 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.62c-3.14 0-3.51.01-4.75.07-.9.04-1.39.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.81-.32 1.71-.06 1.24-.07 1.61-.07 4.75s.01 3.51.07 4.75c.04.9.19 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.81.28 1.71.32 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c.9-.04 1.39-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.81.32-1.71.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.04-.9-.19-1.39-.32-1.71a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.32-.13-.81-.28-1.71-.32-1.24-.06-1.61-.07-4.75-.07zm0 2.76a5.42 5.42 0 1 1 0 10.84 5.42 5.42 0 0 1 0-10.84zm0 8.94a3.52 3.52 0 1 0 0-7.04 3.52 3.52 0 0 0 0 7.04zm6.9-9.15a1.27 1.27 0 1 1-2.54 0 1.27 1.27 0 0 1 2.54 0z'
  }, {
    name: 'TikTok',
    path: 'M16.6 5.82c-.88-.58-1.5-1.5-1.7-2.57a4.2 4.2 0 0 1-.07-.75h-2.9v11.6a2.1 2.1 0 0 1-2.1 2.05 2.1 2.1 0 0 1-2.1-2.1c0-1.16.94-2.1 2.1-2.1.22 0 .43.04.63.1v-2.95a5.06 5.06 0 0 0-.63-.04 5.04 5.04 0 1 0 5.04 5.04V8.6a7.06 7.06 0 0 0 4.13 1.32V6.97c-.9 0-1.74-.27-2.43-.73a4.2 4.2 0 0 1 0 .01z'
  }, {
    name: 'YouTube',
    path: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z'
  }].map(s => /*#__PURE__*/React.createElement("a", {
    key: s.name,
    title: s.name,
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: K.bg,
      border: `1px solid ${K.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: K.navy,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: s.path
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3,
      marginTop: 14
    }
  }, "@kidomido")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13.5,
      color: K.navy,
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, c.items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    style: {
      fontFamily: K.body,
      fontSize: 13.5,
      color: K.fg2,
      cursor: 'pointer',
      textDecoration: 'none'
    }
  }, it)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '18px 28px',
      borderTop: `1px solid ${K.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, "\xA9 2026 Kidomido. All rights reserved."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3,
      cursor: 'pointer'
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3,
      cursor: 'pointer'
    }
  }, "Terms"))));
}
Object.assign(window, {
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
/* global React, K, Icon, Button */
// Sticky top navigation for the Kidomido course site.

function Header({
  onNav,
  cartCount,
  onCart
}) {
  const links = ['Kelas', 'Paket Hemat', 'Cara belajar', 'Testimoni'];
  const [active, setActive] = React.useState('Kelas');
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(246,247,244,.85)',
      backdropFilter: 'blur(10px)',
      borderBottom: `1px solid ${K.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '14px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer'
    },
    onClick: () => onNav && onNav('home')
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "Kidomido",
    style: {
      width: 40,
      height: 40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 800,
      fontSize: 19,
      color: K.navy
    }
  }, "Kidomido"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 8.5,
      letterSpacing: '.22em',
      color: K.teal
    }
  }, "KELAS PARENTING"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 4,
      marginLeft: 12
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    onClick: () => setActive(l),
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 14.5,
      cursor: 'pointer',
      color: active === l ? K.navy : K.fg2,
      padding: '8px 14px',
      borderRadius: 9,
      background: active === l ? '#fff' : 'transparent',
      boxShadow: active === l ? '0 1px 3px rgba(26,39,68,.06)' : 'none',
      transition: 'all .15s ease'
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCart,
    style: {
      position: 'relative',
      background: '#fff',
      border: `1px solid ${K.border}`,
      width: 42,
      height: 42,
      borderRadius: 11,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: K.navy
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-bag",
    size: 19
  }), cartCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -6,
      right: -6,
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 11,
      minWidth: 19,
      height: 19,
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 5px',
      border: '2px solid #F6F7F4'
    }
  }, cartCount)), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    icon: "play-circle",
    onClick: () => onNav && onNav('home')
  }, "Mulai belajar"))));
}
Object.assign(window, {
  Header
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
/* global React, K, Icon, Button, Confetti */
// Hero with the K mark on a soft halo, colored-verb headline, CTAs and trust row.

function Hero({
  onBuy
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      maxWidth: 1200,
      margin: '0 auto',
      padding: '64px 28px 40px'
    }
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 36,
      y: 30,
      s: 18,
      r: 14,
      color: K.blue
    }, {
      x: 12,
      y: 150,
      s: 14,
      r: -8,
      color: K.coral
    }, {
      x: 70,
      y: 260,
      s: 12,
      r: 20,
      color: K.yellow,
      round: true
    }, {
      x: '52%',
      y: 18,
      s: 16,
      r: -12,
      color: K.teal
    }, {
      x: '60%',
      y: 90,
      s: 11,
      r: 0,
      color: K.coral,
      round: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.05fr .95fr',
      gap: 40,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: K.teal100,
      color: K.teal700,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13,
      padding: '7px 14px',
      borderRadius: 999,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 15
  }), " Kelas baru: Anti-GTM 2026"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: K.display,
      fontWeight: 800,
      fontSize: 54,
      lineHeight: 1.05,
      letterSpacing: '-.02em',
      color: K.navy,
      margin: '0 0 18px'
    }
  }, "Bantu Bunda", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.blue
    }
  }, "belajar"), ",", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "praktik"), ", dan", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.coral
    }
  }, "tumbuh bareng"), "."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 18,
      lineHeight: 1.55,
      color: K.fg2,
      margin: '0 0 28px',
      maxWidth: 480
    }
  }, "Video singkat, modul praktis dan food journal untuk anak usia 0\u20137 tahun. Berbasis panduan WHO & IDAI, bisa ditonton kapan saja dari HP."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: "play-circle",
    onClick: onBuy
  }, "Ikut kelas \u2014 Rp149rb"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    icon: "play"
  }, "Tonton cuplikan")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, [K.teal, K.blue, K.coral, K.yellow].map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 34,
      height: 34,
      borderRadius: 999,
      background: c,
      border: '2.5px solid #F6F7F4',
      marginLeft: i ? -10 : 0
    }
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2,
      color: K.yellow700
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(Icon, {
    key: i,
    name: "star",
    size: 15,
    color: K.yellow
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg2,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy
    }
  }, "4.9"), " dari 12.400+ Bunda")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      width: 360,
      height: 360,
      borderRadius: '50%',
      background: `radial-gradient(circle at 50% 42%, #FFFFFF 0%, #FFF8F2 55%, ${K.yellow100} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 20px 40px rgba(26,39,68,.12)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "Kidomido K mark",
    style: {
      width: 250,
      height: 250
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 2,
      bottom: 24,
      left: 4,
      background: '#fff',
      borderRadius: 14,
      boxShadow: '0 12px 30px rgba(26,39,68,.14)',
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 9,
      background: K.teal100,
      color: K.teal700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check-circle",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 15,
      color: K.navy
    }
  }, "Modul 3 selesai"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3
    }
  }, "Progres kelas 60%"))))));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Promo.jsx
try { (() => {
/* global React, K, Icon, Button, Confetti */
// Promo band — the "50% OFF, limited time" sales moment from the brand banner.

function Promo({
  onBuy
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '48px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: K.navy,
      borderRadius: 28,
      padding: '46px 48px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 32,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: '4%',
      y: 26,
      s: 16,
      r: 14,
      color: K.blue
    }, {
      x: '14%',
      y: 120,
      s: 12,
      r: -10,
      color: K.coral,
      round: true
    }, {
      x: '40%',
      y: 18,
      s: 14,
      r: 20,
      color: K.yellow
    }, {
      x: '56%',
      y: 150,
      s: 11,
      r: 0,
      color: K.teal,
      round: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: 'rgba(255,87,87,.18)',
      color: K.coral,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13,
      padding: '7px 14px',
      borderRadius: 999,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "zap",
    size: 15
  }), " Promo terbatas"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 38,
      color: '#fff',
      margin: '0 0 10px',
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.coral
    }
  }, "Hemat 50%"), " semua kelas"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 16,
      color: 'rgba(255,255,255,.8)',
      margin: 0,
      maxWidth: 420
    }
  }, "Paket lengkap 0\u20137 tahun \u2014 Anti-GTM, MPASI Pertama dan Tumbuh Kembang \u2014 setengah harga. Akses seumur hidup, belajar kapan saja.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-star.svg",
    alt: "",
    style: {
      width: 150,
      height: 'auto',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 46,
      color: '#fff'
    }
  }, "Rp299rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 20,
      color: 'rgba(255,255,255,.45)',
      textDecoration: 'line-through'
    }
  }, "Rp598rb")), /*#__PURE__*/React.createElement(Button, {
    variant: "promo",
    size: "lg",
    icon: "play-circle",
    onClick: onBuy
  }, "Ambil promonya")))));
}
Object.assign(window, {
  Promo
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Promo.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Showcase.jsx
try { (() => {
/* global React, K, Icon, Button */
// Course showcase — copy on the left, a stylized learning-dashboard preview on the right.

function Showcase({
  onBuy
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#fff',
      borderTop: `1px solid ${K.border}`,
      borderBottom: `1px solid ${K.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '56px 28px',
      display: 'grid',
      gridTemplateColumns: '.9fr 1.1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: K.coral
    }
  }, "Isi kelas"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 34,
      color: K.navy,
      margin: '10px 0 16px',
      lineHeight: 1.15
    }
  }, "Pantau progres belajar dan pola makan si kecil"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 16,
      lineHeight: 1.55,
      color: K.fg2,
      margin: '0 0 22px'
    }
  }, "Setiap modul yang selesai dan setiap catatan makan langsung tercatat di dashboard Kidomido \u2014 jadi Bunda tahu perkembangannya, dan punya bekal saat konsultasi ke dokter."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginBottom: 26
    }
  }, ['5 modul, 40+ video singkat', 'Food journal harian + grafik porsi makan', 'Sertifikat & sesi tanya jawab bulanan'].map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 999,
      background: K.teal100,
      color: K.teal700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 14.5,
      color: K.navy
    }
  }, t)))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: "play-circle",
    onClick: onBuy
  }, "Ikut kelas")), /*#__PURE__*/React.createElement(MiniDashboard, null)));
}

// Stylized preview of the learning dashboard (decorative, not interactive).
function MiniDashboard() {
  const donut = `conic-gradient(${K.teal} 0 38%, ${K.coral} 38% 60%, ${K.yellow} 60% 78%, ${K.blue} 78% 90%, ${K.navy300} 90% 100%)`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.bg,
      borderRadius: 20,
      boxShadow: '0 24px 60px rgba(26,39,68,.16)',
      padding: 22,
      border: `1px solid ${K.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 16,
      color: K.navy
    }
  }, "Dashboard Belajar"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 999,
      background: K.coral
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 999,
      background: K.yellow
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 999,
      background: K.teal
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 12,
      marginBottom: 14
    }
  }, [['Modul', '4/5', K.teal700], ['Jam belajar', '6,5', K.coral700], ['Streak', '12 hr', K.navy]].map(([l, v, c], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: '#fff',
      borderRadius: 12,
      padding: '12px 14px',
      boxShadow: '0 1px 3px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 9.5,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: K.fg3
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 22,
      color: c,
      marginTop: 3
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 12,
      padding: 14,
      boxShadow: '0 1px 3px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 11,
      color: K.navy,
      marginBottom: 10
    }
  }, "Porsi makan / minggu"), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 220 90",
    style: {
      width: '100%',
      height: 90
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.teal,
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "6,70 40,52 74,58 108,34 142,40 176,20 214,26"
  }), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: K.coral,
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    points: "6,78 40,72 74,66 108,70 142,58 176,62 214,52"
  }), [[6, 70], [40, 52], [74, 58], [108, 34], [142, 40], [176, 20], [214, 26]].map(([x, y], i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: x,
    cy: y,
    r: "3",
    fill: K.teal
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 12,
      padding: 14,
      boxShadow: '0 1px 3px rgba(26,39,68,.06)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 11,
      color: K.navy,
      marginBottom: 8,
      alignSelf: 'flex-start'
    }
  }, "Gizi piring"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 74,
      height: 74,
      borderRadius: '50%',
      background: donut,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 16,
      background: '#fff',
      borderRadius: '50%'
    }
  }))))));
}
Object.assign(window, {
  Showcase,
  MiniDashboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Showcase.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/lib.jsx
try { (() => {
/* global React */
// Shared primitives for the Kidomido UI kits.

const K = {
  navy: '#1A2744',
  navy500: '#2E3E60',
  navy300: '#6B7894',
  blue: '#5B6B8F',
  blue700: '#45557A',
  blue100: '#E8EBF2',
  teal: '#12977A',
  teal700: '#0E7C64',
  teal100: '#D5F1E8',
  coral: '#FF5757',
  coral700: '#E5483F',
  coral100: '#FFE4E0',
  yellow: '#FCBF10',
  yellow700: '#C99300',
  yellow100: '#FFF2C7',
  bg: '#F6F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F0EA',
  border: '#E7E5DD',
  fg1: '#1A2744',
  fg2: '#4A546B',
  fg3: '#8A91A3',
  display: "'Fredoka', system-ui, sans-serif",
  body: "'Poppins', system-ui, sans-serif"
};

// Lucide-backed icon. Re-renders SVG on each paint so it survives React updates.
function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      if (color) svg.style.color = color;
    }
  });
  return React.createElement('span', {
    ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  });
}

// Decorative confetti scatter — sparse, brand-colored, edge-placed.
function Confetti({
  items
}) {
  const palette = [K.blue, K.teal, K.coral, K.yellow];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, items.map((it, idx) => {
    const c = it.color || palette[idx % palette.length];
    const base = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      width: it.s || 16,
      height: it.s || 16,
      background: c,
      borderRadius: it.round ? '50%' : 5,
      transform: `rotate(${it.r || 0}deg)`,
      opacity: it.o ?? 1
    };
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: base
    });
  }));
}

// Primary / secondary / promo / navy / ghost button.
function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const variants = {
    primary: {
      bg: K.teal,
      color: '#fff',
      shadow: '0 8px 20px rgba(18,151,122,.32)',
      hoverBg: K.teal700
    },
    promo: {
      bg: K.coral,
      color: '#fff',
      shadow: '0 8px 20px rgba(255,87,87,.32)',
      hoverBg: K.coral700
    },
    navy: {
      bg: K.navy,
      color: '#fff',
      shadow: '0 6px 16px rgba(26,39,68,.2)',
      hoverBg: K.navy500
    },
    secondary: {
      bg: '#fff',
      color: K.blue700,
      border: `1.5px solid ${K.blue}`,
      hoverBg: K.blue100
    },
    ghost: {
      bg: 'transparent',
      color: K.navy,
      hoverBg: 'rgba(26,39,68,.06)'
    }
  };
  const v = variants[variant];
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 16px' : '11px 22px';
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 14.5;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: fs,
      border: v.border || 'none',
      background: hover && v.hoverBg ? v.hoverBg : v.bg,
      color: v.color,
      cursor: 'pointer',
      borderRadius: 12,
      padding: pad,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: down ? '0 2px 8px rgba(18,151,122,.25)' : hover ? v.shadow ? v.shadow.replace('20px', '26px') : 'none' : v.shadow || 'none',
      transform: down ? 'scale(.97)' : hover ? 'translateY(-2px)' : 'none',
      transition: 'all .18s cubic-bezier(.2,.8,.2,1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: fs + 3
  }), children);
}
Object.assign(window, {
  K,
  Icon,
  Confetti,
  Button
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/lib.jsx", error: String((e && e.message) || e) }); }

})();
