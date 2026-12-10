// GENERATED from carousel-mistakes.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React, K, Icon */
// CAROUSEL PACK A — "Mealtime mistakes" listicle.
// Style: bold dark editorial. Near-black navy, giant outlined red numerals,
// white condensed headlines, red ✕ chips. High contrast, punchy, minimal.

function MistFooter({
  n,
  total
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 56,
      left: 80,
      right: 80,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      color: 'rgba(255,255,255,.6)'
    }
  }, "@kidomido"), /*#__PURE__*/React.createElement("div", {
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
      color: 'rgba(255,255,255,.45)'
    }
  }, n, "/", total), n < total && /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 30,
    color: K.coral
  })));
}
const MIST = [{
  n: '01',
  title: 'Makan sambil nonton gadget',
  body: 'Si kecil jadi tidak sadar rasa lapar dan kenyangnya. Matikan layar saat jam makan.'
}, {
  n: '02',
  title: 'Memaksa suapan terakhir',
  body: 'Paksaan membuat jam makan terasa menakutkan. Hargai saat ia bilang cukup.'
}, {
  n: '03',
  title: 'Camilan tanpa jadwal',
  body: 'Ngemil terus bikin perut tidak pernah benar-benar lapar. Atur jedanya.'
}, {
  n: '04',
  title: 'Durasi makan terlalu lama',
  body: 'Lebih dari 30 menit justru melelahkan. Akhiri dengan tenang, coba lagi nanti.'
}];
function MistakesSlide({
  index
}) {
  const total = MIST.length + 2;
  const bg = '#0F1A30';
  if (index === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: bg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: -60,
        right: -40,
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 520,
        color: 'rgba(255,87,87,.12)',
        lineHeight: 1
      }
    }, "!"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 100,
        left: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        border: `2px solid ${K.coral}`,
        color: K.coral,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 26,
        padding: '10px 24px',
        borderRadius: 999
      }
    }, "BACA DULU, BUN")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 330,
        left: 80,
        right: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 120,
        color: '#fff',
        lineHeight: .98
      }
    }, "4 kebiasaan yang bikin si kecil ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: K.coral
      }
    }, "GTM")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 40,
        color: 'rgba(255,255,255,.65)',
        marginTop: 34
      }
    }, "(dan cara mudah memperbaikinya) →")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-bowl.svg",
      alt: "",
      style: {
        position: 'absolute',
        right: 70,
        bottom: 150,
        width: 280
      }
    }), /*#__PURE__*/React.createElement(MistFooter, {
      n: 1,
      total: total
    }));
  }
  if (index === total - 1) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        height: 1080,
        background: K.teal,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: K.body
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 180,
        left: 80,
        right: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 96,
        color: '#fff',
        lineHeight: 1.02
      }
    }, "Mana yang mau Bunda perbaiki dulu?"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 42,
        color: 'rgba(255,255,255,.9)',
        marginTop: 28
      }
    }, "Pelajari langkah lengkapnya di kelas Anti-GTM. Cek link di bio.")), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/illustrations/illo-heart.svg",
      alt: "",
      style: {
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: 230,
        width: 300
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 150,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 40,
        color: K.navy
      }
    }, "Simpan · Bagikan · Ikuti"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 56,
        left: 80,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 26,
        color: 'rgba(255,255,255,.85)'
      }
    }, "@kidomido"));
  }
  const m = MIST[index - 1];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 60,
      left: 60,
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 380,
      color: 'transparent',
      WebkitTextStroke: `3px rgba(255,87,87,.45)`,
      lineHeight: 1
    }
  }, m.n), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 470,
      left: 80,
      right: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 16,
      background: 'rgba(217,59,59,.18)',
      color: '#D93B3B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 40,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: K.coral
    }
  }, "Kesalahan ", m.n)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 80,
      color: '#fff',
      lineHeight: 1.04
    }
  }, m.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 44,
      color: 'rgba(255,255,255,.7)',
      lineHeight: 1.45,
      marginTop: 30
    }
  }, m.body)), /*#__PURE__*/React.createElement(MistFooter, {
    n: index + 1,
    total: total
  }));
}
Object.assign(window, {
  MistakesSlide,
  MIST_COUNT: MIST.length + 2
});
