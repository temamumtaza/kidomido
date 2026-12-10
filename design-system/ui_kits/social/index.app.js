// GENERATED from index.app.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
// Page script for index.html (compiled to index.app.js)
const {
  useEffect
} = React;

// Scales a native-sized post down to a display width.
function PostFrame({
  w,
  h,
  dispW,
  label,
  dims,
  children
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
      borderRadius: 18,
      overflow: 'hidden',
      boxShadow: '0 18px 44px rgba(26,39,68,.14)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      transform: `scale(${k})`,
      transformOrigin: 'top left'
    }
  }, children)), /*#__PURE__*/React.createElement("div", {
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
  width: 44,
  height: 44,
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

// Reusable carousel viewer: big stage + arrows/dots + filmstrip thumbnails.
function CarouselViewer({
  render,
  count,
  accent
}) {
  const [slide, setSlide] = React.useState(0);
  const go = d => setSlide(s => (s + d + count) % count);
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  }, [slide]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 36,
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
      width: 460,
      height: 460,
      borderRadius: 22,
      overflow: 'hidden',
      boxShadow: '0 22px 50px rgba(26,39,68,.16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      transform: `scale(${460 / 1080})`,
      transformOrigin: 'top left'
    }
  }, render(slide))), /*#__PURE__*/React.createElement("div", {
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
    size: 22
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
      width: i === slide ? 26 : 10,
      height: 10,
      borderRadius: 999,
      background: i === slide ? accent : K.border,
      cursor: 'pointer',
      transition: 'all .2s ease'
    }
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => go(1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 22
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3,
      textAlign: 'center'
    }
  }, "Tap the dots or arrows — swipeable ", count, "-slide sequence")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 320,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, 156px)',
      gap: 14
    }
  }, Array.from({
    length: count
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => setSlide(i),
    style: {
      cursor: 'pointer',
      width: 156,
      height: 156,
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: i === slide ? `0 0 0 3px ${accent}` : '0 4px 14px rgba(26,39,68,.1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      transform: `scale(${156 / 1080})`,
      transformOrigin: 'top left'
    }
  }, render(i))))));
}
function App() {
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '40px 32px 64px'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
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
  }, "Social Media Post Kit"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 15,
      color: K.fg2,
      marginTop: 2
    }
  }, "Ready-to-post templates for @kidomido — Instagram, TikTok & YouTube."))), /*#__PURE__*/React.createElement(SectionLabel, null, "Feed · 1080 × 1080"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
      gap: 32,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Promo / sale",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(PromoPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Motivational quote",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(QuotePost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Product feature",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(FeaturePost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Tips / carousel",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(TipPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Profile avatar",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(AvatarPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Event / workshop",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(AnnouncementPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Stat highlight",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(StatPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "This or that (poll)",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(ThisOrThatPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Customer review",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(ReviewPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1080,
    dispW: 360,
    label: "Launch countdown",
    dims: "1080×1080"
  }, /*#__PURE__*/React.createElement(CountdownPost, null))), /*#__PURE__*/React.createElement(SectionLabel, null, "Story · 1080 × 1920"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      flexWrap: 'wrap',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1920,
    dispW: 300,
    label: "Story / swipe-up",
    dims: "1080×1920"
  }, /*#__PURE__*/React.createElement(StoryPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1920,
    dispW: 300,
    label: "Quote story",
    dims: "1080×1920"
  }, /*#__PURE__*/React.createElement(QuoteStory, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1080,
    h: 1920,
    dispW: 300,
    label: "Poll sticker story",
    dims: "1080×1920"
  }, /*#__PURE__*/React.createElement(PollStory, null))), /*#__PURE__*/React.createElement(SectionLabel, null, "More formats · Pinterest & link cards"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      flexWrap: 'wrap',
      marginBottom: 8,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(PostFrame, {
    w: 1000,
    h: 1500,
    dispW: 300,
    label: "Pinterest pin",
    dims: "1000×1500"
  }, /*#__PURE__*/React.createElement(PinPost, null)), /*#__PURE__*/React.createElement(PostFrame, {
    w: 1200,
    h: 630,
    dispW: 460,
    label: "Link / cover banner",
    dims: "1200×630"
  }, /*#__PURE__*/React.createElement(CoverBanner, null))), /*#__PURE__*/React.createElement(CarouselBlock, {
    title: "Educational carousel",
    sub: "Clean & friendly · how-to / value content",
    accent: K.teal,
    render: i => /*#__PURE__*/React.createElement(EduSlide, {
      index: i
    }),
    count: EDU_SLIDES.length
  }), /*#__PURE__*/React.createElement(CarouselBlock, {
    title: "Listicle carousel",
    sub: "Bold dark editorial · “mealtime mistakes”",
    accent: K.coral,
    render: i => /*#__PURE__*/React.createElement(MistakesSlide, {
      index: i
    }),
    count: MIST_COUNT
  }), /*#__PURE__*/React.createElement(CarouselBlock, {
    title: "Testimonial carousel",
    sub: "Warm & soft · social-proof / reviews",
    accent: K.yellow700,
    render: i => /*#__PURE__*/React.createElement(WinsSlide, {
      index: i
    }),
    count: WINS_COUNT
  }), /*#__PURE__*/React.createElement(CarouselBlock, {
    title: "Product-tour carousel",
    sub: "Clean & techy · feature walkthrough",
    accent: K.blue,
    render: i => /*#__PURE__*/React.createElement(TourSlide, {
      index: i
    }),
    count: TOUR_COUNT
  }));
}
function CarouselBlock({
  title,
  sub,
  accent,
  render,
  count
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
      margin: '30px 0 18px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: accent
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3
    }
  }, sub, " · 1080×1080 ×", count)), /*#__PURE__*/React.createElement(CarouselViewer, {
    render: render,
    count: count,
    accent: accent
  }));
}
function SectionLabel({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: K.teal,
      margin: '28px 0 18px'
    }
  }, children);
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
