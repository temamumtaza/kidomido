// GENERATED from lib.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
/* global React */
// Shared primitives for the Kidomido UI kits.

const K = {
  navy: '#1A2744',
  navy500: '#2E3E60',
  navy300: '#6B7894',
  blue: '#5B6B8F',
  blue700: '#45557A',
  blue100: '#E8EBF2',
  teal: '#12977A',
  teal700: '#0E7C64',
  teal100: '#D5F1E8',
  coral: '#FF5757',
  coral700: '#E5483F',
  coral100: '#FFE4E0',
  yellow: '#FCBF10',
  yellow700: '#C99300',
  yellow100: '#FFF2C7',
  bg: '#F6F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F0EA',
  border: '#E7E5DD',
  fg1: '#1A2744',
  fg2: '#4A546B',
  fg3: '#8A91A3',
  display: "'Fredoka', system-ui, sans-serif",
  body: "'Poppins', system-ui, sans-serif"
};

// Lucide-backed icon. Re-renders SVG on each paint so it survives React updates.
function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      if (color) svg.style.color = color;
    }
  });
  return React.createElement('span', {
    ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  });
}

// Decorative confetti scatter — sparse, brand-colored, edge-placed.
function Confetti({
  items
}) {
  const palette = [K.blue, K.teal, K.coral, K.yellow];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, items.map((it, idx) => {
    const c = it.color || palette[idx % palette.length];
    const base = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      width: it.s || 16,
      height: it.s || 16,
      background: c,
      borderRadius: it.round ? '50%' : 5,
      transform: `rotate(${it.r || 0}deg)`,
      opacity: it.o ?? 1
    };
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: base
    });
  }));
}

// Primary / secondary / promo / navy / ghost button.
function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const variants = {
    primary: {
      bg: K.teal,
      color: '#fff',
      shadow: '0 8px 20px rgba(18,151,122,.32)',
      hoverBg: K.teal700
    },
    promo: {
      bg: K.coral,
      color: '#fff',
      shadow: '0 8px 20px rgba(255,87,87,.32)',
      hoverBg: K.coral700
    },
    navy: {
      bg: K.navy,
      color: '#fff',
      shadow: '0 6px 16px rgba(26,39,68,.2)',
      hoverBg: K.navy500
    },
    secondary: {
      bg: '#fff',
      color: K.blue700,
      border: `1.5px solid ${K.blue}`,
      hoverBg: K.blue100
    },
    ghost: {
      bg: 'transparent',
      color: K.navy,
      hoverBg: 'rgba(26,39,68,.06)'
    }
  };
  const v = variants[variant];
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 16px' : '11px 22px';
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 14.5;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: fs,
      border: v.border || 'none',
      background: hover && v.hoverBg ? v.hoverBg : v.bg,
      color: v.color,
      cursor: 'pointer',
      borderRadius: 12,
      padding: pad,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: down ? '0 2px 8px rgba(18,151,122,.25)' : hover ? v.shadow ? v.shadow.replace('20px', '26px') : 'none' : v.shadow || 'none',
      transform: down ? 'scale(.97)' : hover ? 'translateY(-2px)' : 'none',
      transition: 'all .18s cubic-bezier(.2,.8,.2,1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: fs + 3
  }), children);
}
Object.assign(window, {
  K,
  Icon,
  Confetti,
  Button
});
