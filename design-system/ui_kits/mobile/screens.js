// GENERATED from screens.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React, K, Icon, COURSES, AGES, IL, rp, T, AppBar, IconBtn, BottomNav, Tabs, MButton, StickyCTA, SearchBar, Chip, Field, OTP, Toggle, Check, Badge, Progress, Ring, CourseCard, LessonRow, Toast, OfflineBanner, InstallCard, Skeleton, EmptyState, Sheet, ListItem */
// Eight reference screens for the Kidomido mobile PWA (390×844, iPhone 15 class).
const Scroll = ({
  children,
  pad = 16,
  gap = 16,
  bg
}) => /*#__PURE__*/React.createElement("div", {
  className: "m-scroll",
  style: {
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
    padding: `4px ${pad}px 16px`,
    display: 'flex',
    flexDirection: 'column',
    gap,
    background: bg
  }
}, children);
const H = ({
  children,
  more
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: K.display,
    fontWeight: 600,
    fontSize: 18,
    color: K.navy
  }
}, children), more && /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: K.display,
    fontWeight: 600,
    fontSize: 14,
    color: K.blue700
  }
}, more));
const C = id => COURSES.find(c => c.id === id);
function ScreenLogin() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: ""
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 18,
    pad: 20
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-heart.svg',
    alt: "",
    style: {
      width: 132,
      height: 132,
      alignSelf: 'center',
      marginTop: 8
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 28,
      color: K.navy,
      lineHeight: 1.15
    }
  }, "Masuk ke ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: K.teal
    }
  }, "Kidomido")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 15,
      color: K.fg2,
      marginTop: 8,
      lineHeight: 1.5
    }
  }, "Kami kirim kode 6 digit ke WhatsApp Bunda. Tanpa password.")), /*#__PURE__*/React.createElement(Field, {
    label: "Nomor WhatsApp",
    prefix: "+62",
    value: "812 3456 7890"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      color: K.navy,
      marginBottom: 6
    }
  }, "Kode verifikasi"), /*#__PURE__*/React.createElement(OTP, null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3,
      marginTop: 10
    }
  }, "Kirim ulang dalam ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy
    }
  }, "0:42"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(MButton, {
    block: true
  }, "Masuk"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3,
      lineHeight: 1.5
    }
  }, "Dengan masuk, Bunda setuju dengan Syarat & Kebijakan Privasi.")));
}
function ScreenHome() {
  const g = C('gtm');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    title: "",
    actions: [{
      name: 'search',
      label: 'Cari'
    }, {
      name: 'bell',
      label: 'Notifikasi',
      badge: true
    }]
  }), /*#__PURE__*/React.createElement(Scroll, null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      color: K.fg2
    }
  }, "Selamat pagi,"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 26,
      color: K.navy,
      lineHeight: 1.15
    }
  }, "Bunda Rina")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: 14,
      boxShadow: '0 2px 8px rgba(26,39,68,.07)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 14,
      background: g.tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-bowl.svg',
    alt: "",
    style: {
      width: 62
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: '.1em',
      color: K.teal700
    }
  }, "LANJUTKAN BELAJAR"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 16,
      color: K.navy,
      lineHeight: 1.2,
      marginTop: 2
    }
  }, "Modul 4 · Feeding Rules"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, "Kelas Anti-GTM · sisa 8 menit")), /*#__PURE__*/React.createElement(Ring, {
    pct: 72,
    size: 52,
    c: K.teal
  })), /*#__PURE__*/React.createElement(MButton, {
    block: true,
    size: "md",
    icon: "play",
    style: {
      marginTop: 12
    }
  }, "Lanjut tonton")), /*#__PURE__*/React.createElement(InstallCard, null), /*#__PURE__*/React.createElement(H, {
    more: "Lihat semua"
  }, "Kelas sesuai usia si kecil"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '-6px -16px 0',
      padding: '0 16px',
      overflow: 'hidden'
    }
  }, AGES.map((a, i) => /*#__PURE__*/React.createElement(Chip, {
    key: a,
    on: i === 2
  }, a))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      margin: '0 -16px',
      padding: '0 16px 4px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(CourseCard, {
    c: C('sleep'),
    layout: "tile"
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: C('emosi'),
    layout: "tile"
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: C('fonik'),
    layout: "tile"
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: 0
  }));
}
function ScreenExplore() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    title: "Jelajah kelas",
    large: true,
    actions: [{
      name: 'sliders-horizontal',
      label: 'Filter'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 12
  }, /*#__PURE__*/React.createElement(SearchBar, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '0 -16px',
      padding: '0 16px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Chip, {
    on: true
  }, "Semua"), /*#__PURE__*/React.createElement(Chip, {
    icon: "utensils"
  }, "Makan"), /*#__PURE__*/React.createElement(Chip, {
    icon: "moon"
  }, "Tidur"), /*#__PURE__*/React.createElement(Chip, {
    icon: "message-circle"
  }, "Bicara"), /*#__PURE__*/React.createElement(Chip, {
    icon: "heart"
  }, "Emosi")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13,
      color: K.fg3
    }
  }, "8 kelas · 6 tersedia, 2 segera hadir"), ['gtm', 'sleep', 'monte', 'stim', 'potty', 'calis'].map(id => /*#__PURE__*/React.createElement(CourseCard, {
    key: id,
    c: C(id),
    owned: id === 'gtm'
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: 1
  }));
}
function ScreenDetail({
  dim
}) {
  const c = C('sleep');
  const mods = [['Kenali pola tidur 0–3 tahun', '6 video'], ['Rutinitas sebelum tidur', '7 video'], ['Bangun malam & menyusui', '8 video']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 330,
      background: c.tint
    }
  }), /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: "",
    transparent: true,
    actions: [{
      name: 'share-2',
      label: 'Bagikan'
    }, {
      name: 'heart',
      label: 'Simpan'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 14
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-moon.svg',
    alt: "",
    style: {
      width: 190,
      height: 190,
      alignSelf: 'center',
      position: 'relative',
      marginTop: -6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 24,
      padding: 18,
      margin: '0 -16px',
      position: 'relative',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, "Usia ", c.age), /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Hemat 50%")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 26,
      color: K.navy,
      lineHeight: 1.12
    }
  }, "Kelas ", c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 14.5,
      color: K.fg2,
      lineHeight: 1.5
    }
  }, "Bantu si kecil ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.blue700
    }
  }, "tidur nyenyak"), " dan bunda ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.teal700
    }
  }, "ikut istirahat"), " — metode lembut, tanpa membiarkan menangis lama."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, [['star', c.rating, 'rating'], ['play-circle', c.vid, 'video'], ['users', c.buyers, 'bunda']].map(([ic, v, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1,
      background: K.surfaceAlt,
      borderRadius: 14,
      padding: '10px 8px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 17,
      color: K.navy,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 15,
    color: K.blue
  }), v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3
    }
  }, l)))), /*#__PURE__*/React.createElement(H, null, "Isi kelas · ", c.mod, " modul"), mods.map(([t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      minHeight: 48,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      borderBottom: '1px solid ' + K.border
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      color: K.blue,
      width: 20
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14.5,
      color: K.navy
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3
    }
  }, d), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 18,
    color: K.fg3
  }))))), /*#__PURE__*/React.createElement(StickyCTA, {
    price: c.price,
    was: c.was,
    note: "Akses seumur hidup"
  }), dim && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(15,26,48,.5)',
      zIndex: 30
    }
  }));
}
function ScreenCheckout() {
  const pays = [['qr-code', 'QRIS', 'Semua e-wallet & m-banking', true], ['wallet', 'GoPay / OVO / DANA', null], ['landmark', 'Transfer Virtual Account', 'BCA, Mandiri, BRI, BNI']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ScreenDetail, {
    dim: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 35
    }
  }, /*#__PURE__*/React.createElement(Sheet, {
    title: "Pembayaran"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      background: K.blue100,
      borderRadius: 16,
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-moon.svg',
    alt: "",
    style: {
      width: 52
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, "Kelas Sleep Training"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg2
    }
  }, "6 modul · akses seumur hidup"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      margin: '14px 0'
    }
  }, pays.map(([ic, t, s, on]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      minHeight: 56,
      borderRadius: 14,
      border: '1.5px solid ' + (on ? K.teal : K.border),
      background: on ? '#F3FCF8' : '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 20,
    color: K.navy
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14.5,
      color: K.navy
    }
  }, t), s && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3
    }
  }, s)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 11,
      border: on ? '7px solid ' + K.teal : '2px solid #C9CDD6',
      boxSizing: 'border-box'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: K.body,
      fontSize: 14,
      color: K.fg2,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", null, "Harga kelas"), /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'line-through'
    }
  }, rp(298))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: K.body,
      fontSize: 14,
      color: K.teal700,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", null, "Diskon peluncuran"), /*#__PURE__*/React.createElement("span", null, "−", rp(149))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      color: K.navy
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 24,
      color: K.navy
    }
  }, "Rp149.000")), /*#__PURE__*/React.createElement(MButton, {
    block: true,
    icon: "lock"
  }, "Bayar Rp149.000"))));
}
function ScreenLesson() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      margin: '-47px 0 0',
      paddingTop: 47
    }
  }, /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: "Kelas Anti-GTM",
    transparent: true,
    onDark: true,
    actions: [{
      name: 'more-vertical',
      label: 'Lainnya'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 212,
      background: '#0F1A30',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-bowl.svg',
    alt: "",
    style: {
      width: 150,
      opacity: .9
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      width: 64,
      height: 64,
      borderRadius: 32,
      background: 'rgba(255,255,255,.95)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: K.teal
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pause",
    size: 28
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 14,
      right: 14,
      bottom: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: K.body,
      fontSize: 12,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("span", null, "04:12"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Progress, {
    pct: 46,
    c: K.yellow,
    h: 5
  })), /*#__PURE__*/React.createElement("span", null, "09:05"), /*#__PURE__*/React.createElement(Icon, {
    name: "maximize",
    size: 16
  })))), /*#__PURE__*/React.createElement(Scroll, {
    gap: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: '.1em',
      color: K.teal700
    }
  }, "MODUL 4 · VIDEO 3 DARI 9"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 21,
      color: K.navy,
      lineHeight: 1.2,
      marginTop: 2
    }
  }, "Aturan makan 30 menit")), /*#__PURE__*/React.createElement(Tabs, {
    items: ['Materi', 'Catatan', 'Unduhan']
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 1,
    title: "Kenapa si kecil menolak makan",
    dur: "6 mnt",
    state: "done"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 2,
    title: "Jadwal makan & camilan",
    dur: "8 mnt",
    state: "done"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 3,
    title: "Aturan makan 30 menit",
    dur: "9 mnt",
    state: "play"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 4,
    title: "Porsi kecil, boleh tambah",
    dur: "7 mnt",
    state: "open"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 5,
    title: "Kuis: cek pemahaman Bunda",
    dur: "5 soal",
    state: "lock"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      padding: '10px 16px 34px',
      background: '#fff',
      borderTop: '1px solid ' + K.border,
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    variant: "secondary",
    size: "lg",
    icon: "notebook-pen",
    style: {
      padding: '0 16px'
    }
  }, "Catat"), /*#__PURE__*/React.createElement(MButton, {
    block: true,
    icon: "check"
  }, "Tandai selesai")));
}
function ScreenMine() {
  const mine = [['gtm', 72], ['sleep', 18]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(OfflineBanner, null), /*#__PURE__*/React.createElement(AppBar, {
    title: "Kelasku",
    large: true,
    actions: [{
      name: 'download',
      label: 'Unduhan'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 12
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: ['Sedang belajar', 'Selesai']
  }), mine.map(([id, p]) => {
    const c = C(id);
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      style: {
        background: '#fff',
        borderRadius: 18,
        padding: 14,
        boxShadow: '0 2px 8px rgba(26,39,68,.07)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 60,
        height: 60,
        borderRadius: 14,
        background: c.tint,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: IL + 'illo-' + c.illo + '.svg',
      alt: "",
      style: {
        width: 58
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 15.5,
        color: K.navy
      }
    }, "Kelas ", c.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 12.5,
        color: K.fg3,
        display: 'flex',
        alignItems: 'center',
        gap: 5
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check-circle-2",
      size: 13,
      color: K.teal
    }), " ", id === 'gtm' ? '3 video tersimpan offline' : 'Perlu internet'))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement(Progress, {
      pct: p,
      c: c.c
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 13,
        color: K.navy
      }
    }, p, "%")));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.teal100,
      borderRadius: 18,
      padding: 14,
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-star.svg',
    alt: "",
    style: {
      width: 58
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, "Streak 12 hari!"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg2
    }
  }, "Sedikit tiap hari, lama-lama jadi bukit."))), /*#__PURE__*/React.createElement(H, {
    more: "Jelajah"
  }, "Mungkin Bunda suka"), /*#__PURE__*/React.createElement(CourseCard, {
    c: C('emosi')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 104,
      zIndex: 25
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    text: "Modul 3 tersimpan untuk ditonton offline",
    action: "Lihat"
  })), /*#__PURE__*/React.createElement(BottomNav, {
    active: 2
  }));
}
function ScreenJournal() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppBar, {
    title: "Jurnal makan",
    large: true,
    actions: [{
      name: 'calendar-days',
      label: 'Kalender'
    }]
  }), /*#__PURE__*/React.createElement(Scroll, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      flex: 1,
      height: 64,
      borderRadius: 14,
      background: i === 3 ? K.navy : '#fff',
      color: i === 3 ? '#fff' : K.navy,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      boxShadow: '0 1px 4px rgba(26,39,68,.06)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 11,
      opacity: .7
    }
  }, d), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 17
    }
  }, 8 + i), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 3,
      background: i < 3 ? K.teal : i === 3 ? K.yellow : 'transparent'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: '20px 12px'
    }
  }, /*#__PURE__*/React.createElement(EmptyState, {
    illo: "journal",
    title: "Belum ada catatan hari ini",
    text: "Catat menu, porsi, dan suasana makan — 1 menit saja, Bun.",
    cta: "Catat makan siang"
  })), /*#__PURE__*/React.createElement(H, null, "Pengingat"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: '4px 14px'
    }
  }, /*#__PURE__*/React.createElement(ListItem, {
    icon: "sunrise",
    tint: K.yellow100,
    c: "#9A7406",
    title: "Sarapan",
    sub: "07.00",
    right: /*#__PURE__*/React.createElement(Toggle, {
      on: true
    })
  }), /*#__PURE__*/React.createElement(ListItem, {
    icon: "sun",
    tint: K.teal100,
    c: K.teal700,
    title: "Makan siang",
    sub: "12.00",
    right: /*#__PURE__*/React.createElement(Toggle, {
      on: true
    })
  }), /*#__PURE__*/React.createElement(ListItem, {
    icon: "moon",
    tint: K.blue100,
    c: K.blue700,
    title: "Makan malam",
    sub: "18.00",
    right: /*#__PURE__*/React.createElement(Toggle, null)
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: 3
  }));
}
Object.assign(window, {
  ScreenLogin,
  ScreenHome,
  ScreenExplore,
  ScreenDetail,
  ScreenCheckout,
  ScreenLesson,
  ScreenMine,
  ScreenJournal
});
