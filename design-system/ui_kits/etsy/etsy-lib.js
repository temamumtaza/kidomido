// GENERATED from etsy-lib.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
  }), " kidomido.id/kelas — Dashboard Belajar")), /*#__PURE__*/React.createElement("div", {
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
