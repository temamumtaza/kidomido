// GENERATED from posts.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
  }, "Cek link di bio →"));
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
  }, "“"), /*#__PURE__*/React.createElement("div", {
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
  }, "Kelas Anti-GTM untuk Bunda dengan si kecil 6 bln–7 thn. Akses seumur hidup.")), /*#__PURE__*/React.createElement("div", {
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
  }, "Ikut kelas — Rp149rb"), /*#__PURE__*/React.createElement("div", {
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
  }, "↑ Geser ke atas"), /*#__PURE__*/React.createElement("div", {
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
  }, "1080 × 1080 · PROFILE AVATAR"));
}
Object.assign(window, {
  PromoPost,
  QuotePost,
  FeaturePost,
  TipPost,
  StoryPost,
  AvatarPost
});
