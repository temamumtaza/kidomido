// GENERATED from Showcase.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
  }, "Setiap modul yang selesai dan setiap catatan makan langsung tercatat di dashboard Kidomido — jadi Bunda tahu perkembangannya, dan punya bekal saat konsultasi ke dokter."), /*#__PURE__*/React.createElement("div", {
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
