// GENERATED from index.app.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
// Page script for index.html (compiled to index.app.js)
const {
  useEffect
} = React;
function SectionLabel({
  children,
  sub,
  accent = K.teal
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
      margin: '44px 0 20px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: accent
    }
  }, children), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 13.5,
      color: K.fg3
    }
  }, sub));
}

// Scale any native-sized canvas into a fixed display box.
function Frame({
  w,
  h,
  dispW,
  label,
  dims,
  children,
  radius = 16
}) {
  const k = dispW / w;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: dispW,
      height: h * k,
      borderRadius: radius,
      overflow: 'hidden',
      boxShadow: '0 18px 44px rgba(26,39,68,.14)',
      flex: 'none',
      border: `1px solid ${K.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      transform: `scale(${k})`,
      transformOrigin: 'top left'
    }
  }, children)), label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, dims)));
}
const navBtn = {
  width: 48,
  height: 48,
  borderRadius: 12,
  border: `1px solid ${K.border}`,
  background: '#fff',
  color: K.navy,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flex: 'none'
};

// 4:3 listing-gallery viewer — big stage, arrows/dots, numbered filmstrip.
function ListingViewer() {
  const count = window.LISTING_COUNT;
  const labels = window.LISTING_LABELS;
  const [slide, setSlide] = React.useState(0);
  const go = d => setSlide(s => (s + d + count) % count);
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  }, [slide]);
  const stageW = 720,
    k = stageW / 2000;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40,
      flexWrap: 'wrap',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: stageW,
      height: 1500 * k,
      borderRadius: 20,
      overflow: 'hidden',
      boxShadow: '0 24px 56px rgba(26,39,68,.18)',
      border: `1px solid ${K.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 2000,
      height: 1500,
      transform: `scale(${k})`,
      transformOrigin: 'top left'
    }
  }, /*#__PURE__*/React.createElement(ListingSlide, {
    index: slide
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => go(-1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-left",
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flex: 1,
      justifyContent: 'center'
    }
  }, Array.from({
    length: count
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    onClick: () => setSlide(i),
    style: {
      width: i === slide ? 28 : 10,
      height: 10,
      borderRadius: 999,
      background: i === slide ? K.teal : K.border,
      cursor: 'pointer',
      transition: 'all .2s ease'
    }
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => go(1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 24
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy
    }
  }, slide + 1, " / ", count, " · ", labels[slide])), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 300,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, 168px)',
      gap: 14,
      alignContent: 'flex-start'
    }
  }, Array.from({
    length: count
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => setSlide(i),
    style: {
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 168,
      height: 126,
      borderRadius: 10,
      overflow: 'hidden',
      boxShadow: i === slide ? `0 0 0 3px ${K.teal}` : '0 4px 14px rgba(26,39,68,.1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 2000,
      height: 1500,
      transform: `scale(${168 / 2000})`,
      transformOrigin: 'top left'
    }
  }, /*#__PURE__*/React.createElement(ListingSlide, {
    index: i
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 11.5,
      color: i === slide ? K.navy : K.fg3,
      fontWeight: i === slide ? 600 : 400
    }
  }, i + 1, ". ", labels[i])))));
}
function App() {
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '40px 32px 80px'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-icon.png",
    alt: "",
    style: {
      width: 52,
      height: 52
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 30,
      color: K.navy,
      margin: 0
    }
  }, "Etsy Marketing Kit"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 15,
      color: K.fg2,
      marginTop: 2
    }
  }, "Everything you need to sell Kidomido classes & printables on Etsy-style digital marketplaces — listing gallery, shop branding, sale badges & review insert."))), /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "9 images · 2000×1500 (4:3) · swipe through like a buyer would"
  }, "Listing gallery"), /*#__PURE__*/React.createElement(ListingViewer, null), /*#__PURE__*/React.createElement(SectionLabel, {
    accent: K.blue,
    sub: "Cover banner & shop icon for your storefront"
  }, "Shop branding"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      flexWrap: 'wrap',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    w: 1600,
    h: 400,
    dispW: 760,
    label: "Shop cover banner",
    dims: "1600×400",
    radius: 14
  }, /*#__PURE__*/React.createElement(ShopBanner, null)), /*#__PURE__*/React.createElement(Frame, {
    w: 500,
    h: 500,
    dispW: 200,
    label: "Shop icon",
    dims: "500×500",
    radius: 999
  }, /*#__PURE__*/React.createElement(ShopIcon, null))), /*#__PURE__*/React.createElement(SectionLabel, {
    accent: K.coral,
    sub: "Drop onto thumbnails & promo graphics — re-theme the colours per campaign"
  }, "Sale badges & stickers"), /*#__PURE__*/React.createElement(Frame, {
    w: 1600,
    h: 540,
    dispW: 900,
    label: "Badge set",
    dims: "rosette · starburst · ribbon · pill",
    radius: 16
  }, /*#__PURE__*/React.createElement(SaleBadges, null)), /*#__PURE__*/React.createElement(SectionLabel, {
    accent: K.yellow700,
    sub: "Goes inside the download — turns buyers into 5-star reviews"
  }, "Thank-you / review insert"), /*#__PURE__*/React.createElement(Frame, {
    w: 1240,
    h: 1754,
    dispW: 420,
    label: "Thank-you card (A4)",
    dims: "1240×1754 · printable PDF page",
    radius: 14
  }, /*#__PURE__*/React.createElement(ThankYouCard, null)), /*#__PURE__*/React.createElement(SectionLabel, {
    accent: K.teal,
    sub: "Cross-sell the rest of the shop at the end of a listing"
  }, "You may also like"), /*#__PURE__*/React.createElement(Frame, {
    w: 2000,
    h: 1500,
    dispW: 760,
    label: "Cross-sell image",
    dims: "2000×1500",
    radius: 16
  }, /*#__PURE__*/React.createElement(CrossSell, null)));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
