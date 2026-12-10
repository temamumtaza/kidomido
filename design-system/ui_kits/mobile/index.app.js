// GENERATED from index.app.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
// Page script for index.html (compiled to index.app.js)
function App() {
  return /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      maxWidth: 1720,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '.14em',
      color: K.teal700
    }
  }, "UI KIT · MOBILE-FIRST PWA"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 44,
      color: K.navy,
      lineHeight: 1.1,
      marginTop: 6
    }
  }, "Kidomido — aplikasi belajar Bunda")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 15,
      color: K.fg2,
      maxWidth: 520,
      textAlign: 'right',
      lineHeight: 1.5
    }
  }, "Satu kelas = satu produk. Halaman detail kelas juga jadi pola landing page iklan Meta. Desain 390×844, aman untuk 360–430px.")), /*#__PURE__*/React.createElement("div", {
    className: "row"
  }, /*#__PURE__*/React.createElement(Phone, {
    label: "01 · Masuk (OTP WhatsApp)"
  }, /*#__PURE__*/React.createElement(ScreenLogin, null)), /*#__PURE__*/React.createElement(Phone, {
    label: "02 · Beranda"
  }, /*#__PURE__*/React.createElement(ScreenHome, null)), /*#__PURE__*/React.createElement(Phone, {
    label: "03 · Jelajah kelas"
  }, /*#__PURE__*/React.createElement(ScreenExplore, null)), /*#__PURE__*/React.createElement(Phone, {
    label: "04 · Detail kelas"
  }, /*#__PURE__*/React.createElement(ScreenDetail, null))), /*#__PURE__*/React.createElement("div", {
    className: "row"
  }, /*#__PURE__*/React.createElement(Phone, {
    label: "05 · Checkout (bottom sheet)"
  }, /*#__PURE__*/React.createElement(ScreenCheckout, null)), /*#__PURE__*/React.createElement(Phone, {
    label: "06 · Pemutar materi",
    statusDark: true
  }, /*#__PURE__*/React.createElement(ScreenLesson, null)), /*#__PURE__*/React.createElement(Phone, {
    label: "07 · Kelasku (offline)"
  }, /*#__PURE__*/React.createElement(ScreenMine, null)), /*#__PURE__*/React.createElement(Phone, {
    label: "08 · Jurnal (empty state)"
  }, /*#__PURE__*/React.createElement(ScreenJournal, null))));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
