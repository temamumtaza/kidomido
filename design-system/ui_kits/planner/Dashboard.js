// GENERATED from Dashboard.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
    delta: "−4%",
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
