/* global React, K, Icon */
// Left navigation rail for the Kidomido learner app.

function Sidebar({ view, setView }) {
  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
    { id: 'budget', label: 'Kelas Saya', icon: 'book-open' },
    { id: 'planner', label: 'Jadwal Harian', icon: 'calendar-check' },
    { id: 'goals', label: 'Target', icon: 'target' },
  ];
  return (
    <aside style={{ width: 248, background: '#fff', borderRight: `1px solid ${K.border}`, display: 'flex', flexDirection: 'column', padding: '20px 16px', flex: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px 22px' }}>
        <img src="../../assets/logo-mark.svg" alt="Kidomido" style={{ width: 38, height: 38 }} />
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 17, color: K.navy }}>Kidomido</div>
          <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 8, letterSpacing: '.2em', color: K.teal }}>KELAS PARENTING</div>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {nav.map(n => {
          const active = view === n.id;
          return (
            <button key={n.id} onClick={() => setView(n.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 12,
              border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%',
              background: active ? K.teal100 : 'transparent',
              color: active ? K.teal700 : K.fg2,
              fontFamily: K.display, fontWeight: active ? 600 : 500, fontSize: 14.5,
              transition: 'all .15s ease',
            }}>
              <Icon name={n.icon} size={19} /> {n.label}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'transparent', color: K.fg2, fontFamily: K.display, fontWeight: 500, fontSize: 14.5 }}>
          <Icon name="settings" size={19} /> Pengaturan
        </button>
        <div style={{ background: K.navy, borderRadius: 16, padding: 16, marginTop: 8, position: 'relative', overflow: 'hidden' }}>
          <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 14, color: '#fff', marginBottom: 4 }}>Paket Lengkap</div>
          <div style={{ fontFamily: K.body, fontSize: 12, color: 'rgba(255,255,255,.7)', lineHeight: 1.4, marginBottom: 12 }}>Buka semua kelas 0–7 tahun.</div>
          <button style={{ background: K.teal, color: '#fff', border: 'none', borderRadius: 9, padding: '8px 14px', fontFamily: K.display, fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>Upgrade</button>
        </div>
      </div>
    </aside>
  );
}

Object.assign(window, { Sidebar });
