// GENERATED from DailyPlanner.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
