// GENERATED from parts.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React, K, Icon, IL, rp */
// Mobile PWA primitives. Built for a 360–430px viewport; every tap target is ≥ 44px.
const T = {
  tap: 44,
  tapLg: 48,
  gutter: 16,
  appbar: 56,
  nav: 64,
  r: 16
};

// ---------- Device frame (presentation only — not part of the product) ----------
function Phone({
  children,
  label,
  dark,
  statusDark,
  w = 390,
  h = 844
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w + 20,
      height: h + 20,
      borderRadius: 54,
      background: '#0F1A30',
      padding: 10,
      boxShadow: '0 30px 60px rgba(26,39,68,.22)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      borderRadius: 44,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? K.navy : K.bg,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(StatusBar, {
    dark: dark || statusDark
  }), children, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      left: '50%',
      marginLeft: -67,
      width: 134,
      height: 5,
      borderRadius: 3,
      background: dark ? 'rgba(255,255,255,.7)' : 'rgba(26,39,68,.85)',
      zIndex: 50
    }
  }))), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, label));
}
function StatusBar({
  dark
}) {
  const c = dark ? '#fff' : K.navy;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 47,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 30px 0 34px',
      fontFamily: K.body,
      fontWeight: 600,
      fontSize: 15,
      color: c,
      position: 'relative',
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      marginLeft: -60,
      top: 11,
      width: 120,
      height: 34,
      borderRadius: 20,
      background: '#000'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal",
    size: 16,
    color: c
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 16,
    color: c
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery-full",
    size: 20,
    color: c
  })));
}

// ---------- Navigation ----------
function AppBar({
  title,
  back,
  actions = [],
  large,
  transparent,
  onDark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      minHeight: T.appbar,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 8px',
      background: transparent ? 'transparent' : K.bg,
      position: 'relative',
      zIndex: 5
    }
  }, back ? /*#__PURE__*/React.createElement(IconBtn, {
    name: "chevron-left",
    label: "Kembali",
    onDark: onDark
  }) : /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "Kidomido",
    style: {
      width: 34,
      height: 34,
      margin: '0 6px 0 8px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: large ? 22 : 18,
      color: onDark ? '#fff' : K.navy,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), actions.map(a => /*#__PURE__*/React.createElement(IconBtn, {
    key: a.name,
    onDark: onDark,
    ...a
  })));
}
function IconBtn({
  name,
  label,
  badge,
  onDark,
  bg
}) {
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    style: {
      width: T.tap,
      height: T.tap,
      borderRadius: 14,
      border: 'none',
      background: bg || 'transparent',
      color: onDark ? '#fff' : K.navy,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      cursor: 'pointer',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: name,
    size: 22
  }), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 9,
      right: 9,
      width: 9,
      height: 9,
      borderRadius: 5,
      background: K.coral,
      border: '2px solid ' + K.bg
    }
  }));
}
const NAV = [['home', 'Beranda'], ['compass', 'Jelajah'], ['play-circle', 'Kelasku'], ['notebook-pen', 'Jurnal'], ['user-round', 'Profil']];
function BottomNav({
  active = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      height: T.nav + 26,
      paddingBottom: 26,
      background: '#fff',
      borderTop: '1px solid ' + K.border,
      display: 'flex',
      position: 'relative',
      zIndex: 20
    }
  }, NAV.map(([ic, lb], i) => {
    const on = i === active;
    return /*#__PURE__*/React.createElement("button", {
      key: lb,
      style: {
        flex: 1,
        border: 'none',
        background: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        cursor: 'pointer',
        color: on ? K.teal700 : K.fg3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 56,
        height: 30,
        borderRadius: 999,
        background: on ? K.teal100 : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 21,
      strokeWidth: on ? 2.4 : 2
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: K.display,
        fontWeight: on ? 600 : 500,
        fontSize: 11.5
      }
    }, lb));
  }));
}
function Tabs({
  items,
  active = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: K.surfaceAlt,
      borderRadius: 14,
      padding: 4,
      gap: 4
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      flex: 1,
      height: 40,
      borderRadius: 11,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      background: i === active ? '#fff' : 'transparent',
      color: i === active ? K.navy : K.fg3,
      boxShadow: i === active ? '0 1px 4px rgba(26,39,68,.1)' : 'none'
    }
  }, t)));
}

// ---------- Actions ----------
function MButton({
  children,
  variant = 'primary',
  icon,
  size = 'lg',
  block,
  style
}) {
  const v = {
    primary: [K.teal, '#fff', '0 8px 20px rgba(18,151,122,.32)'],
    promo: [K.coral, '#fff', '0 8px 20px rgba(255,87,87,.3)'],
    navy: [K.navy, '#fff', 'none'],
    secondary: ['#fff', K.blue700, 'none', '1.5px solid ' + K.blue],
    ghost: ['transparent', K.navy, 'none'],
    disabled: [K.surfaceAlt, K.fg3, 'none']
  }[variant];
  const h = size === 'lg' ? 52 : size === 'md' ? 44 : 36;
  return /*#__PURE__*/React.createElement("button", {
    style: {
      height: h,
      padding: '0 20px',
      width: block ? '100%' : 'auto',
      borderRadius: 14,
      border: v[3] || 'none',
      background: v[0],
      color: v[1],
      boxShadow: v[2],
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: size === 'lg' ? 16 : 14.5,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19
  }), children);
}
function StickyCTA({
  price,
  was,
  label = 'Beli kelas',
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      background: '#fff',
      borderTop: '1px solid ' + K.border,
      padding: '12px 16px 34px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      boxShadow: '0 -8px 24px rgba(26,39,68,.06)',
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none'
    }
  }, was && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3,
      textDecoration: 'line-through'
    }
  }, rp(was)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 22,
      color: K.navy,
      lineHeight: 1.1
    }
  }, rp(price)), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 11,
      color: K.teal700,
      fontWeight: 500
    }
  }, note)), /*#__PURE__*/React.createElement(MButton, {
    block: true
  }, label));
}

// ---------- Inputs ----------
function SearchBar({
  placeholder = 'Cari kelas, misal "tidur"'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 48,
      flex: 'none',
      borderRadius: 14,
      background: '#fff',
      border: '1.5px solid ' + K.border,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px',
      color: K.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 15
    }
  }, placeholder));
}
function Chip({
  children,
  on,
  icon
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      height: 36,
      padding: '0 14px',
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      flex: 'none',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 13.5,
      background: on ? K.navy : '#fff',
      color: on ? '#fff' : K.fg2,
      border: on ? 'none' : '1.5px solid ' + K.border
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 15
  }), children);
}
function Field({
  label,
  value,
  placeholder,
  state,
  help,
  icon,
  prefix
}) {
  const bc = state === 'error' ? '#D93B3B' : state === 'focus' ? K.teal : K.border;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      color: K.navy,
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      height: 52,
      borderRadius: 14,
      background: '#fff',
      border: '1.5px solid ' + bc,
      boxShadow: state === 'focus' ? '0 0 0 4px rgba(18,151,122,.18)' : 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px'
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19,
    color: K.fg3
  }), prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 16,
      color: K.fg2,
      paddingRight: 10,
      borderRight: '1px solid ' + K.border
    }
  }, prefix), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 16,
      color: value ? K.navy : K.fg3
    }
  }, value || placeholder), state === 'focus' && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1.5,
      height: 20,
      background: K.teal,
      marginLeft: -8
    }
  })), help && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      marginTop: 6,
      fontFamily: K.body,
      fontSize: 12.5,
      color: state === 'error' ? '#B82C24' : K.fg3
    }
  }, state === 'error' && /*#__PURE__*/React.createElement(Icon, {
    name: "alert-circle",
    size: 14
  }), help));
}
function OTP({
  digits = '4 8 2 _ _ _'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, digits.split(' ').map((d, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      flex: 1,
      height: 56,
      borderRadius: 14,
      background: '#fff',
      border: '1.5px solid ' + (i === 3 ? K.teal : K.border),
      boxShadow: i === 3 ? '0 0 0 4px rgba(18,151,122,.18)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 24,
      color: K.navy
    }
  }, d === '_' ? '' : d)));
}
function Toggle({
  on
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 52,
      height: 32,
      borderRadius: 999,
      background: on ? K.teal : '#D5D8E0',
      position: 'relative',
      display: 'inline-block',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 23 : 3,
      width: 26,
      height: 26,
      borderRadius: 13,
      background: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,.15)'
    }
  }));
}
function Check({
  on
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 8,
      flex: 'none',
      background: on ? K.teal : '#fff',
      border: on ? 'none' : '2px solid #C9CDD6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff'
    }
  }, on && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    strokeWidth: 3
  }));
}

// ---------- Content ----------
function Badge({
  children,
  tone = 'teal'
}) {
  const t = {
    teal: [K.teal100, K.teal700],
    blue: [K.blue100, K.blue700],
    coral: [K.coral100, K.coral700],
    yellow: [K.yellow100, '#9A7406'],
    navy: [K.navy, '#fff'],
    red: ['#FDE8E7', '#B82C24']
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 24,
      padding: '0 9px',
      borderRadius: 999,
      background: t[0],
      color: t[1],
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: 'nowrap'
    }
  }, children);
}
function Progress({
  pct,
  c = K.teal,
  h = 8
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: h,
      borderRadius: 999,
      background: K.surfaceAlt,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      borderRadius: 999,
      background: c
    }
  }));
}
function Ring({
  pct,
  size = 56,
  c = K.teal,
  label
}) {
  const r = (size - 8) / 2,
    L = 2 * Math.PI * r;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flex: 'none',
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: K.surfaceAlt,
    strokeWidth: "7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: c,
    strokeWidth: "7",
    strokeLinecap: "round",
    strokeDasharray: L,
    strokeDashoffset: L * (1 - pct / 100),
    transform: `rotate(-90 ${size / 2} ${size / 2})`
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: size * .26,
      color: K.navy
    }
  }, label || pct + '%'));
}
function CourseCard({
  c,
  layout = 'row',
  owned
}) {
  const soon = c.status === 'soon';
  if (layout === 'tile') return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 168,
      flex: 'none',
      background: '#fff',
      borderRadius: 18,
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(26,39,68,.07)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 108,
      background: c.tint,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-' + c.illo + '.svg',
    alt: "",
    style: {
      width: 104,
      height: 104
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, c.age))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy,
      lineHeight: 1.2,
      height: 36
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 16,
      color: K.navy
    }
  }, rp(c.price)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 11.5,
      color: K.fg3,
      textDecoration: 'line-through'
    }
  }, rp(c.was)))));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: 12,
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      boxShadow: '0 2px 8px rgba(26,39,68,.07)',
      opacity: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 84,
      height: 84,
      borderRadius: 14,
      background: c.tint,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-' + c.illo + '.svg',
    alt: "",
    style: {
      width: 80,
      height: 80,
      filter: soon ? 'saturate(.55)' : 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 4
    }
  }, soon ? /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Segera hadir") : /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, c.age), owned && /*#__PURE__*/React.createElement(Badge, null, "Dimiliki")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15.5,
      color: K.navy,
      lineHeight: 1.2
    }
  }, c.title), soon ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3,
      marginTop: 4
    }
  }, c.mod, " modul · Usia ", c.age) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 4,
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star",
    size: 13,
    color: K.yellow700
  }), " ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy,
      fontWeight: 600
    }
  }, c.rating), " · ", c.mod, " modul · ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: K.navy,
      fontWeight: 600
    }
  }, rp(c.price)))), soon ? /*#__PURE__*/React.createElement(IconBtn, {
    name: "bell-plus",
    label: "Ingatkan saya",
    bg: K.surfaceAlt
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 20,
    color: K.fg3
  }));
}
function LessonRow({
  n,
  title,
  dur,
  state
}) {
  const s = {
    done: [K.teal, '#fff', 'check'],
    play: [K.yellow, K.navy, 'play'],
    open: [K.surfaceAlt, K.navy, null],
    lock: [K.surfaceAlt, K.fg3, 'lock']
  }[state];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 60,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '8px 4px',
      borderRadius: 14,
      background: state === 'play' ? K.yellow100 : 'transparent'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 12,
      background: s[0],
      color: s[1],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 14,
      flex: 'none'
    }
  }, s[2] ? /*#__PURE__*/React.createElement(Icon, {
    name: s[2],
    size: 16,
    strokeWidth: 2.6
  }) : n), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14.5,
      color: state === 'lock' ? K.fg3 : K.navy,
      lineHeight: 1.25
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.body,
      fontSize: 12,
      color: K.fg3,
      marginTop: 2
    }
  }, state === 'play' ? 'Sedang ditonton · ' : '', dur)), state === 'open' && /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 18,
    color: K.fg3
  }));
}

// ---------- Feedback & system ----------
function Toast({
  text = 'Modul ditandai selesai',
  icon = 'check-circle-2',
  tone = 'navy',
  action
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: tone === 'navy' ? K.navy : '#B82C24',
      color: '#fff',
      borderRadius: 14,
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      boxShadow: '0 10px 24px rgba(26,39,68,.22)',
      fontFamily: K.body,
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20,
    color: tone === 'navy' ? K.teal : '#fff'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, text), action && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      color: K.yellow
    }
  }, action));
}
function OfflineBanner() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.yellow100,
      color: '#7A5C05',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 16px',
      fontFamily: K.body,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wifi-off",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, "Bunda sedang offline."), " Video yang sudah diunduh tetap bisa ditonton."));
}
function InstallCard({
  compact
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      borderRadius: 20,
      padding: compact ? 14 : 16,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: '#fff',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-icon.png",
    alt: "",
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      background: '#fff',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15.5
    }
  }, "Pasang Kidomido di HP"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 12.5,
      color: 'rgba(255,255,255,.75)',
      marginTop: 2
    }
  }, "Buka kelas 1 ketuk, tanpa download app store.")), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    style: {
      padding: '0 16px',
      boxShadow: 'none'
    }
  }, "Pasang"));
}
function Skeleton() {
  const b = (w, h, r = 8) => /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      borderRadius: r,
      background: 'linear-gradient(90deg,#EFEEE8,#F7F6F1,#EFEEE8)'
    }
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: 12,
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, b(84, 84, 14), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'grid',
      gap: 8
    }
  }, b(70, 18, 9), b('90%', 14), b('60%', 12)));
}
function EmptyState({
  illo = 'sprout',
  title,
  text,
  cta
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '8px 12px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IL + 'illo-' + illo + '.svg',
    alt: "",
    style: {
      width: 128,
      height: 128
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 18,
      color: K.navy,
      marginTop: 6
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.body,
      fontSize: 13.5,
      color: K.fg2,
      margin: '6px auto 14px',
      maxWidth: 260,
      lineHeight: 1.5
    }
  }, text), cta && /*#__PURE__*/React.createElement(MButton, {
    size: "md"
  }, cta));
}
function Sheet({
  title,
  children,
  handle = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: '24px 24px 0 0',
      padding: '10px 16px 34px',
      boxShadow: '0 -12px 40px rgba(26,39,68,.18)'
    }
  }, handle && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 5,
      borderRadius: 3,
      background: '#D5D8E0',
      margin: '0 auto 12px'
    }
  }), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 18,
      color: K.navy
    }
  }, title), /*#__PURE__*/React.createElement(IconBtn, {
    name: "x",
    label: "Tutup",
    bg: K.surfaceAlt
  })), children);
}
function ListItem({
  icon,
  title,
  sub,
  right,
  tint = K.surfaceAlt,
  c = K.navy
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 56,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '6px 0'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: tint,
      color: c,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 15,
      color: K.navy
    }
  }, title), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: K.body,
      fontSize: 12.5,
      color: K.fg3
    }
  }, sub)), right || /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 19,
    color: K.fg3
  }));
}
Object.assign(window, {
  T,
  Phone,
  StatusBar,
  AppBar,
  IconBtn,
  BottomNav,
  Tabs,
  MButton,
  StickyCTA,
  SearchBar,
  Chip,
  Field,
  OTP,
  Toggle,
  Check,
  Badge,
  Progress,
  Ring,
  CourseCard,
  LessonRow,
  Toast,
  OfflineBanner,
  InstallCard,
  Skeleton,
  EmptyState,
  Sheet,
  ListItem
});
