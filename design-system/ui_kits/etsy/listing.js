// GENERATED from listing.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React, K, Icon, Confetti, ELockup, InstantBadge, Stars, CompatChip, MockDash, ASSET */
// Etsy listing gallery — the 9 images a buyer swipes through on the listing page.
// Native size 2000×1500 (4:3, Etsy's recommended ratio). Product: the Anti-GTM
// course + printable Food Journal & MPASI planner bundle.

const W = 2000,
  H = 1500;
function SlideCanvas({
  bg,
  children,
  pad = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: W,
      height: H,
      background: bg || K.navy,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: K.body,
      padding: pad ? 130 : 0,
      boxSizing: 'border-box'
    }
  }, children);
}
function VerbHead({
  children,
  size = 118,
  dark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.02,
      color: dark ? '#fff' : K.navy,
      letterSpacing: '-0.01em'
    }
  }, children);
}

// ── 0 · Main thumbnail ────────────────────────────────────────────────────
function SlideHero() {
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.navy,
    pad: false
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 150,
      y: 150,
      s: 40,
      r: 14,
      color: K.blue
    }, {
      x: 1780,
      y: 120,
      s: 30,
      r: -10,
      color: K.coral
    }, {
      x: 110,
      y: 1150,
      s: 26,
      r: 20,
      color: K.yellow,
      round: true
    }, {
      x: 1840,
      y: 1180,
      s: 34,
      r: 12,
      color: K.teal
    }, {
      x: 960,
      y: 90,
      s: 20,
      r: 0,
      color: K.coral,
      round: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 110,
      left: 130
    }
  }, /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 1.1
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 340,
      left: 130,
      width: 880
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 32,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase',
      marginBottom: 22
    }
  }, "Kelas Anti-GTM + Food Journal"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 122
  }, "Jam makan", /*#__PURE__*/React.createElement("br", null), "jadi lebih", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "tenang")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 35,
      color: 'rgba(255,255,255,.96)',
      marginTop: 30,
      lineHeight: 1.4,
      maxWidth: 720
    }
  }, "Kelas video 5 modul, food journal harian & MPASI planner — untuk Bunda dengan si kecil 6 bln–7 thn."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 38
    }
  }, /*#__PURE__*/React.createElement(InstantBadge, {
    scale: 1.05,
    light: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 80,
      top: 420,
      width: 880,
      transform: 'rotate(3deg)'
    }
  }, /*#__PURE__*/React.createElement(MockDash, {
    width: 880
  })), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-heart.svg',
    alt: "",
    style: {
      position: 'absolute',
      right: 80,
      bottom: 70,
      width: 280
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 130,
      bottom: 96,
      display: 'flex',
      alignItems: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 74,
      color: K.teal
    }
  }, "Rp149rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 40,
      color: 'rgba(255,255,255,.4)',
      textDecoration: 'line-through'
    }
  }, "Rp298rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '12px 24px',
      borderRadius: 999,
      marginLeft: 8
    }
  }, "HEMAT 50%")));
}

// ── 1 · What's included ───────────────────────────────────────────────────
function SlideIncluded() {
  const items = [['play-circle', '5 Modul Video', '40+ video singkat 5–10 menit'], ['notebook-pen', 'Food Journal', 'Catatan makan harian, siap cetak'], ['calendar-days', 'MPASI Planner', 'Menu mingguan sesuai tahapan usia'], ['utensils', 'Feeding Rules', 'Aturan makan yang bikin suasana netral'], ['alert-triangle', 'Cek Red Flags', 'Kapan perlu ke dokter anak'], ['messages-square', 'Live Q&amp;A', 'Sesi tanya jawab bulanan']];
  const tints = [K.teal100, K.blue100, K.coral100, K.yellow100, K.teal100, K.blue100];
  const strong = [K.teal700, K.blue700, K.coral700, K.yellow700, K.teal700, K.blue700];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.teal700,
      textTransform: 'uppercase'
    }
  }, "Yang Bunda dapat"), /*#__PURE__*/React.createElement(VerbHead, {
    size: 108
  }, "6 materi,", /*#__PURE__*/React.createElement("br", null), "satu paket rapi")), /*#__PURE__*/React.createElement(ELockup, {
    scale: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 34,
      marginTop: 70
    }
  }, items.map(([ic, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      borderRadius: 26,
      padding: 42,
      boxShadow: '0 8px 26px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96,
      height: 96,
      borderRadius: 999,
      background: tints[i],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 48,
    color: strong[i]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 40,
      color: K.navy
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 27,
      color: K.fg2,
      marginTop: 12,
      lineHeight: 1.4
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  })))));
}

// ── 2 · Big product showcase ──────────────────────────────────────────────
function SlideShowcase() {
  const callouts = [['Progres tercatat otomatis', K.teal700, K.teal100], ['Grafik pola makan', K.coral700, K.coral100], ['Bekal konsultasi dokter', K.blue700, K.blue100]];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: '#fff'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 520,
      background: K.navy
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Intip isinya"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 104
  }, "Rapi, hangat &", /*#__PURE__*/React.createElement("br", null), "gampang diikuti")), /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 80,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(MockDash, {
    width: 1320
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 130,
      right: 130,
      bottom: 90,
      display: 'flex',
      gap: 26,
      justifyContent: 'center'
    }
  }, callouts.map(([t, c, bgc]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      background: bgc,
      color: c,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 28,
      padding: '18px 30px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 28,
    color: c
  }), " ", t))));
}

// ── 3 · How instant download works ────────────────────────────────────────
function SlideHowItWorks() {
  const steps = [['shopping-bag', 'Beli &amp; bayar', 'Checkout aman — tanpa perlu install aplikasi.'], ['mail', 'Terima akses', 'Link kelas &amp; file printable langsung dikirim.'], ['play-circle', 'Mulai belajar', 'Buka link, login, dan tonton Modul 1 hari ini juga.']];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.teal
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: 'rgba(255,255,255,.8)',
      textTransform: 'uppercase'
    }
  }, "Cara aksesnya"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 108
  }, "Siap dalam", /*#__PURE__*/React.createElement("br", null), "3 langkah")), /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 34,
      marginTop: 80
    }
  }, steps.map(([ic, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      borderRadius: 28,
      padding: 46,
      position: 'relative',
      boxShadow: '0 16px 40px rgba(26,39,68,.16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -34,
      left: 46,
      width: 80,
      height: 80,
      borderRadius: 999,
      background: K.navy,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 110,
      height: 110,
      borderRadius: 26,
      background: K.teal100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '36px 0 28px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 56,
    color: K.teal700
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 42,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 28,
      color: K.fg2,
      marginTop: 14,
      lineHeight: 1.45
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  })))), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-journal.svg',
    alt: "",
    style: {
      position: 'absolute',
      right: 110,
      bottom: 20,
      width: 230
    }
  }));
}

// ── 4 · Why you'll love it (benefits) ─────────────────────────────────────
function SlideBenefits() {
  const rows = [['stethoscope', 'Berbasis panduan WHO &amp; IDAI', 'Sains dijelaskan dengan bahasa sehari-hari, tanpa istilah ribet.'], ['clock', 'Video 5–10 menit', 'Bisa ditonton sambil si kecil tidur siang.'], ['smartphone', 'Belajar dari HP', 'Akses dari HP, tablet atau laptop — kapan saja.'], ['infinity', 'Sekali bayar, akses selamanya', 'Termasuk update materi gratis — tanpa langganan.']];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.coral700,
      textTransform: 'uppercase'
    }
  }, "Kenapa Bunda suka"), /*#__PURE__*/React.createElement(VerbHead, {
    size: 108
  }, "Lebih tenang,", /*#__PURE__*/React.createElement("br", null), "tanpa drama")), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-sprout.svg',
    alt: "",
    style: {
      width: 230
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 32,
      marginTop: 64
    }
  }, rows.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 30,
      background: '#fff',
      borderRadius: 26,
      padding: 40,
      boxShadow: '0 8px 26px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 92,
      height: 92,
      borderRadius: 22,
      background: K.teal100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 46,
    color: K.teal700
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 38,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 26,
      color: K.fg2,
      marginTop: 10,
      lineHeight: 1.45
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  }))))));
}

// ── 5 · Reviews / social proof ────────────────────────────────────────────
function SlideReviews() {
  const reviews = [['Akhirnya jam makan nggak drama lagi. Materinya jelas banget!', 'Maya R.', K.teal100], ['Food journal-nya bikin aku paham pola makan si kecil. Dokter juga terbantu.', 'Dewi K.', K.coral100], ['Videonya singkat, pas buat ibu bekerja. Si kecil mulai mau coba sayur.', 'Putri S.', K.blue100]];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 700,
      height: 700,
      borderRadius: '50%',
      background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)',
      right: -180,
      top: -180
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Stars, {
    size: 56
  }), /*#__PURE__*/React.createElement(VerbHead, {
    size: 104
  }, "Dipercaya ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "1.200+"), /*#__PURE__*/React.createElement("br", null), "Bunda"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 32,
      color: K.fg2,
      marginTop: 18
    }
  }, "★ 4,9 rata-rata rating kelas")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 30,
      marginTop: 70
    }
  }, reviews.map(([q, who, tint]) => /*#__PURE__*/React.createElement("div", {
    key: who,
    style: {
      background: '#fff',
      borderRadius: 26,
      padding: 40,
      boxShadow: '0 8px 26px rgba(26,39,68,.08)'
    }
  }, /*#__PURE__*/React.createElement(Stars, {
    size: 32
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 500,
      fontSize: 33,
      color: K.navy,
      marginTop: 20,
      lineHeight: 1.3
    }
  }, "“", q, "”"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 999,
      background: tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 26,
      color: K.navy
    }
  }, who[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontWeight: 600,
      fontSize: 26,
      color: K.fg2
    }
  }, who))))));
}

// ── 6 · Compatibility ─────────────────────────────────────────────────────
function SlideCompat() {
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.navy
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 160,
      y: 200,
      s: 30,
      r: 14,
      color: K.blue
    }, {
      x: 1780,
      y: 240,
      s: 24,
      r: -10,
      color: K.coral
    }, {
      x: 1820,
      y: 1180,
      s: 30,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.yellow,
      textTransform: 'uppercase'
    }
  }, "Belajar di mana saja"), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 112
  }, "HP, tablet", /*#__PURE__*/React.createElement("br", null), "& laptop siap")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      justifyContent: 'center',
      flexWrap: 'wrap',
      marginTop: 80
    }
  }, /*#__PURE__*/React.createElement(CompatChip, {
    label: "Aplikasi web",
    tint: "#fff",
    strong: K.teal700,
    icon: "globe"
  }), /*#__PURE__*/React.createElement(CompatChip, {
    label: "PDF siap cetak",
    tint: "#fff",
    strong: K.blue700,
    icon: "printer"
  }), /*#__PURE__*/React.createElement(CompatChip, {
    label: "HP & tablet",
    tint: "#fff",
    strong: K.coral700,
    icon: "smartphone"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: 30,
      marginTop: 70,
      maxWidth: 1280,
      margin: '70px auto 0'
    }
  }, [['Tanpa install aplikasi', 'Langsung dari browser.'], ['Tanpa biaya bulanan', 'Sekali bayar, akses selamanya.'], ['Bisa dicetak', 'Food journal &amp; planner format A4.'], ['Update gratis', 'Materi baru masuk otomatis.']].map(([t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      background: 'rgba(255,255,255,.07)',
      border: '1px solid rgba(255,255,255,.12)',
      borderRadius: 22,
      padding: '28px 34px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 60,
      height: 60,
      borderRadius: 999,
      background: K.teal,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 34,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 34,
      color: '#fff'
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 25,
      color: 'rgba(255,255,255,.7)',
      marginTop: 4
    },
    dangerouslySetInnerHTML: {
      __html: d
    }
  }))))));
}

// ── 7 · Bundle value / pricing ────────────────────────────────────────────
function SlideBundle() {
  const incl = ['5 modul video', 'Food journal harian', 'MPASI planner', 'Feeding rules', 'Checklist Red Flags', 'Live Q&amp;A bulanan', 'Sertifikat kelas', 'Update materi gratis'];
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.bg
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 60,
      height: '100%',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '.14em',
      color: K.coral700,
      textTransform: 'uppercase'
    }
  }, "Paket lengkap"), /*#__PURE__*/React.createElement(VerbHead, {
    size: 100
  }, "Semuanya,", /*#__PURE__*/React.createElement("br", null), "satu harga"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 18
    }
  }, incl.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 999,
      background: K.teal100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 26,
    color: K.teal700
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 28,
      color: K.navy
    },
    dangerouslySetInnerHTML: {
      __html: t
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      borderRadius: 36,
      padding: 64,
      textAlign: 'center',
      boxShadow: '0 30px 70px rgba(26,39,68,.25)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 40,
      right: 40,
      background: K.coral,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 26,
      padding: '12px 22px',
      borderRadius: 999
    }
  }, "HEMAT 50%"), /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-star.svg',
    alt: "",
    style: {
      width: 260,
      margin: '0 auto'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'center',
      gap: 20,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 130,
      color: K.teal
    }
  }, "Rp149rb"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 48,
      color: 'rgba(255,255,255,.4)',
      textDecoration: 'line-through'
    }
  }, "Rp298rb")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 28,
      color: 'rgba(255,255,255,.75)',
      marginTop: 8
    }
  }, "8 materi · akses instan"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(InstantBadge, {
    scale: 1.05,
    light: true
  })))));
}

// ── 8 · Final CTA / thank you ─────────────────────────────────────────────
function SlideCTA() {
  return /*#__PURE__*/React.createElement(SlideCanvas, {
    bg: K.navy,
    pad: false
  }, /*#__PURE__*/React.createElement(Confetti, {
    items: [{
      x: 200,
      y: 200,
      s: 40,
      r: 14,
      color: K.blue
    }, {
      x: 1740,
      y: 160,
      s: 30,
      r: -10,
      color: K.coral
    }, {
      x: 150,
      y: 1180,
      s: 28,
      r: 20,
      color: K.yellow,
      round: true
    }, {
      x: 1800,
      y: 1200,
      s: 34,
      r: 12,
      color: K.teal
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: 120
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ASSET + 'illustrations/illo-heart.svg',
    alt: "",
    style: {
      width: 340
    }
  }), /*#__PURE__*/React.createElement(VerbHead, {
    dark: true,
    size: 128
  }, "Siap mulai", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "belajar?")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontWeight: 500,
      fontSize: 38,
      color: 'rgba(255,255,255,.96)',
      marginTop: 26,
      maxWidth: 1100
    }
  }, "Tekan “Tambah ke keranjang”, akses langsung aktif, dan mulai Modul 1 hari ini."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44,
      background: K.teal,
      color: '#fff',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 46,
      padding: '30px 64px',
      borderRadius: 22,
      boxShadow: '0 16px 40px rgba(18,151,122,.4)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-cart",
    size: 46,
    color: "#fff"
  }), " Tambah ke keranjang — Rp149rb"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30,
      fontFamily: K.body,
      fontSize: 26,
      color: 'rgba(255,255,255,.6)'
    }
  }, "Akses instan · Seumur hidup · Update gratis")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 70,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(ELockup, {
    dark: true,
    scale: 0.85
  })));
}
const LISTING = [SlideHero, SlideIncluded, SlideShowcase, SlideHowItWorks, SlideBenefits, SlideReviews, SlideCompat, SlideBundle, SlideCTA];
const LISTING_LABELS = ['Main thumbnail', "What's included", 'Product showcase', 'How it works', "Why you'll love it", 'Reviews', 'Compatibility', 'Bundle & price', 'Add to cart'];
const LISTING_COUNT = LISTING.length;
function ListingSlide({
  index
}) {
  const C = LISTING[index] || LISTING[0];
  return /*#__PURE__*/React.createElement(C, null);
}
Object.assign(window, {
  ListingSlide,
  LISTING_COUNT,
  LISTING_LABELS
});
