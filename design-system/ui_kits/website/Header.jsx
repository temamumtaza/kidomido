/* global React, K, Icon, Button */
// Sticky top navigation for the Kidomido course site.

function Header({ onNav, cartCount, onCart }) {
  const links = ['Kelas', 'Paket Hemat', 'Cara belajar', 'Testimoni'];
  const [active, setActive] = React.useState('Kelas');
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50, background: 'rgba(246,247,244,.85)',
      backdropFilter: 'blur(10px)', borderBottom: `1px solid ${K.border}`,
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '14px 28px',
        display: 'flex', alignItems: 'center', gap: 28,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => onNav && onNav('home')}>
          <img src="../../assets/logo-mark.svg" alt="Kidomido" style={{ width: 40, height: 40 }} />
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontFamily: K.display, fontWeight: 800, fontSize: 19, color: K.navy }}>Kidomido</div>
            <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 8.5, letterSpacing: '.22em', color: K.teal }}>KELAS PARENTING</div>
          </div>
        </div>

        <nav style={{ display: 'flex', gap: 4, marginLeft: 12 }}>
          {links.map(l => (
            <a key={l} onClick={() => setActive(l)} style={{
              fontFamily: K.display, fontWeight: 500, fontSize: 14.5, cursor: 'pointer',
              color: active === l ? K.navy : K.fg2, padding: '8px 14px', borderRadius: 9,
              background: active === l ? '#fff' : 'transparent',
              boxShadow: active === l ? '0 1px 3px rgba(26,39,68,.06)' : 'none',
              transition: 'all .15s ease',
            }}>{l}</a>
          ))}
        </nav>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
          <button onClick={onCart} style={{
            position: 'relative', background: '#fff', border: `1px solid ${K.border}`,
            width: 42, height: 42, borderRadius: 11, cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', color: K.navy,
          }}>
            <Icon name="shopping-bag" size={19} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: -6, right: -6, background: K.coral, color: '#fff',
                fontFamily: K.display, fontWeight: 700, fontSize: 11, minWidth: 19, height: 19,
                borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '0 5px', border: '2px solid #F6F7F4',
              }}>{cartCount}</span>
            )}
          </button>
          <Button variant="primary" size="md" icon="play-circle" onClick={() => onNav && onNav('home')}>Mulai belajar</Button>
        </div>
      </div>
    </header>
  );
}

Object.assign(window, { Header });
