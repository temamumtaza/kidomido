// GENERATED from index.app.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
// Page script for index.html (compiled to index.app.js)
const {
  useState,
  useEffect
} = React;
function Toast({
  show,
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: show ? 26 : -80,
      left: '50%',
      transform: 'translateX(-50%)',
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 14.5,
      padding: '13px 20px',
      borderRadius: 14,
      boxShadow: '0 12px 32px rgba(26,39,68,.3)',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      zIndex: 100,
      transition: 'bottom .35s cubic-bezier(.2,.8,.2,1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 999,
      background: K.teal,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15,
    strokeWidth: 3
  })), text);
}
function App() {
  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState(false);
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  }, []);
  const buy = () => {
    setCart(c => c + 1);
    setToast(true);
    clearTimeout(window.__t);
    window.__t = setTimeout(() => setToast(false), 2200);
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Header, {
    cartCount: cart,
    onCart: buy,
    onNav: () => {}
  }), /*#__PURE__*/React.createElement(Hero, {
    onBuy: buy
  }), /*#__PURE__*/React.createElement(Features, null), /*#__PURE__*/React.createElement(Showcase, {
    onBuy: buy
  }), /*#__PURE__*/React.createElement(Promo, {
    onBuy: buy
  }), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(Toast, {
    show: toast,
    text: "Masuk keranjang — akses kelas langsung aktif!"
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
