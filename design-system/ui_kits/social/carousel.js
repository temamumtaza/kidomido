// GENERATED from carousel.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React, K, Icon, Confetti */
// Educational content carousel for Kidomido — a 6-slide swipeable sequence.
// Topic: "Cara membaca sinyal lapar & kenyang si kecil."
// Each slide is 1080×1080. Slides share a consistent template for cohesion.

function SlideShell({
  children,
  bg = K.bg,
  n,
  total,
  dark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, children, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 56,
      left: 70,
      right: 70,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    style: {
      height: 46,
      width: 46
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.8)' : K.fg2
    }
  }, "@kidomido")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: dark ? 'rgba(255,255,255,.55)' : K.fg3
    }
  }, n, " / ", total), n < total && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      color: dark ? '#fff' : K.navy,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, "Geser ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 30,
    color: dark ? '#fff' : K.navy
  })))));
}

// Cover slide
function EduCover({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement(SlideShell, {
    bg: K.navy,
    n: n,
    total: total,
    dark: true
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 110,
      y: 130,
      s: 30,
      r: 14,
      color: K.blue
    }, {
      x: 930,
      y: 110,
      s: 24,
      r: -10,
      color: K.coral
    }, {
      x: 120,
      y: 760,
      s: 22,
      r: 18,
      color: K.yellow,
      round: true
    }, {
      x: 950,
      y: 700,
      s: 26,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 90,
      left: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(18,151,122,.18)',
      color: K.teal,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '12px 26px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "book-open",
    size: 26
  }), " MPASI 101")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 250,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 96,
      color: '#fff',
      lineHeight: 1.02
    }
  }, "Cara membaca sinyal ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "lapar & kenyang")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: 'rgba(255,255,255,.75)',
      marginTop: 30,
      lineHeight: 1.4
    }
  }, "4 langkah sederhana, bisa dicoba hari ini. →")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-bowl.svg",
    alt: "",
    style: {
      position: 'absolute',
      right: 50,
      bottom: 150,
      width: 300
    }
  }));
}

// Reusable numbered step slide
function EduStep({
  n,
  total,
  step,
  accent,
  tint,
  icon,
  title,
  body
}) {
  return /*#__PURE__*/React.createElement(SlideShell, {
    n: n,
    total: total
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 90,
      left: 70,
      display: 'flex',
      alignItems: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 96,
      height: 96,
      borderRadius: 28,
      background: accent,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 54,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, step), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: accent
    }
  }, "Langkah ", step)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 270,
      left: 70,
      right: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 76,
      color: K.navy,
      lineHeight: 1.05
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 42,
      color: K.fg2,
      lineHeight: 1.45,
      marginTop: 28
    },
    dangerouslySetInnerHTML: {
      __html: body
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 70,
      bottom: 200,
      width: 220,
      height: 220,
      borderRadius: 40,
      background: tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 120,
    color: accent,
    strokeWidth: 1.8
  })));
}

// Closing / CTA slide
function EduCTA({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement(SlideShell, {
    bg: K.teal,
    n: n,
    total: total,
    dark: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 150,
      left: 70,
      right: 70,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 88,
      color: '#fff',
      lineHeight: 1.05
    }
  }, "Simpan untuk", /*#__PURE__*/React.createElement("br", null), "jam makan berikutnya"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: 'rgba(255,255,255,.85)',
      marginTop: 28,
      lineHeight: 1.4
    }
  }, "Mau belajar lebih lengkap bareng kami?")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/illustrations/illo-sprout.svg",
    alt: "",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      top: 410,
      width: 320
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 200,
      left: 70,
      right: 70,
      display: 'flex',
      justifyContent: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: '#fff',
      color: K.navy,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      padding: '24px 40px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bookmark",
    size: 32,
    color: K.navy
  }), " Simpan"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      padding: '24px 40px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "heart",
    size: 32,
    color: "#fff"
  }), " Ikuti")));
}

// Ordered slide list + renderer
const EDU_SLIDES = [{
  key: 'cover'
}, {
  key: 'step',
  step: 1,
  accent: K.teal,
  tint: K.teal100,
  icon: 'eye',
  title: 'Amati tanda lapar',
  body: 'Membuka mulut, mencondongkan badan, menunjuk makanan. Itu tanda <b>siap makan</b>.'
}, {
  key: 'step',
  step: 2,
  accent: K.blue,
  tint: K.blue100,
  icon: 'hand',
  title: 'Kenali tanda kenyang',
  body: 'Menutup mulut, memalingkan wajah, mendorong sendok. Hargai sinyalnya.'
}, {
  key: 'step',
  step: 3,
  accent: K.coral,
  tint: K.coral100,
  icon: 'timer',
  title: 'Batasi 30 menit',
  body: 'Lebih dari <b>30 menit</b> justru melelahkan. Akhiri dengan tenang, coba lagi nanti.'
}, {
  key: 'step',
  step: 4,
  accent: K.yellow700,
  tint: K.yellow100,
  icon: 'notebook-pen',
  title: 'Catat di food journal',
  body: 'Tulis menu, porsi dan respons si kecil. Pola akan terlihat dalam seminggu.'
}, {
  key: 'cta'
}];
function EduSlide({
  index
}) {
  const total = EDU_SLIDES.length;
  const s = EDU_SLIDES[index];
  const n = index + 1;
  if (s.key === 'cover') return /*#__PURE__*/React.createElement(EduCover, {
    n: n,
    total: total
  });
  if (s.key === 'cta') return /*#__PURE__*/React.createElement(EduCTA, {
    n: n,
    total: total
  });
  return /*#__PURE__*/React.createElement(EduStep, {
    n: n,
    total: total,
    ...s
  });
}
Object.assign(window, {
  EduSlide,
  EDU_SLIDES
});
