// GENERATED from Features.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React, K, Icon */
// Feature grid — four benefit cards with tinted icon chips.

function Features() {
  const feats = [{
    icon: 'stethoscope',
    tint: K.teal100,
    fg: K.teal700,
    title: 'Berbasis sains',
    body: 'Disusun dari panduan WHO & IDAI, dijelaskan dengan bahasa sehari-hari.'
  }, {
    icon: 'play-circle',
    tint: K.blue100,
    fg: K.blue700,
    title: 'Video 5–10 menit',
    body: 'Materi singkat yang bisa ditonton sambil si kecil tidur siang.'
  }, {
    icon: 'notebook-pen',
    tint: K.yellow100,
    fg: K.yellow700,
    title: 'Praktik langsung',
    body: 'Worksheet dan food journal harian supaya ilmunya langsung dipakai di rumah.'
  }, {
    icon: 'heart-handshake',
    tint: K.coral100,
    fg: K.coral700,
    title: 'Tanpa rasa bersalah',
    body: 'Komunitas dan sesi tanya jawab yang hangat — Bunda nggak sendirian.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '40px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: K.teal
    }
  }, "Kenapa Kidomido"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 36,
      color: K.navy,
      margin: '10px 0 0'
    }
  }, "Semua yang Bunda butuhkan, dalam satu kelas")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 20
    }
  }, feats.map((f, i) => /*#__PURE__*/React.createElement(FeatureCard, {
    key: i,
    ...f
  }))));
}
function FeatureCard({
  icon,
  tint,
  fg,
  title,
  body
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      boxShadow: hover ? '0 18px 40px rgba(26,39,68,.12)' : '0 2px 8px rgba(26,39,68,.07)',
      transform: hover ? 'translateY(-4px)' : 'none',
      transition: 'all .2s cubic-bezier(.2,.8,.2,1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: tint,
      color: fg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 18,
      color: K.navy,
      margin: '0 0 8px',
      lineHeight: 1.25
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      lineHeight: 1.5,
      color: K.fg2,
      margin: 0
    }
  }, body));
}
Object.assign(window, {
  Features
});
