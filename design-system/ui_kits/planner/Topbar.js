// GENERATED from Topbar.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
  }, "Selamat datang lagi, Bun — yuk lanjut belajar.")), /*#__PURE__*/React.createElement("div", {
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
