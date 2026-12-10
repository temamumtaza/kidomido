// GENERATED from Sidebar.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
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
  }, "Buka semua kelas 0–7 tahun."), /*#__PURE__*/React.createElement("button", {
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
