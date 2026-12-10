/* global React, K, Icon */
// CAROUSEL PACK C — "Platform tour" walkthrough of the Kidomido learner app.
// Style: clean & techy. White bg, slate accent, each slide frames a mock UI
// "screen" in a rounded device-ish card with a numbered caption below.

function TourFooter({ n, total }) {
  return (
    <div style={{ position: 'absolute', bottom: 50, left: 80, right: 80, display: 'flex', alignItems: 'center' }}>
      <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 26, color: K.fg3 }}>@kidomido</span>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 26, color: K.fg3 }}>{n}/{total}</span>
        {n < total && <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 28, color: K.blue700, display: 'flex', alignItems: 'center', gap: 8 }}>Tour <Icon name="arrow-right" size={28} color={K.blue700} /></span>}
      </div>
    </div>
  );
}

// --- mock UI screens (decorative) ---
function MockDash() {
  const donut = `conic-gradient(${K.teal} 0 38%, ${K.coral} 38% 60%, ${K.yellow} 60% 78%, ${K.blue} 78% 100%)`;
  return (
    <div style={{ padding: 30 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 18 }}>
        {[['Modul','4/5',K.teal700],['Jam belajar','6,5',K.coral700],['Streak','12 hr',K.navy]].map(([l,v,c])=>(
          <div key={l} style={{ background:'#fff', borderRadius:16, padding:'18px 20px', boxShadow:'0 2px 8px rgba(26,39,68,.06)' }}>
            <div style={{ fontFamily:K.display, fontWeight:600, fontSize:17, color:K.fg3, textTransform:'uppercase' }}>{l}</div>
            <div style={{ fontFamily:K.display, fontWeight:700, fontSize:40, color:c, marginTop:6 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ background:'#fff', borderRadius:16, padding:24, boxShadow:'0 2px 8px rgba(26,39,68,.06)', display:'flex', gap:24, alignItems:'center' }}>
        <div style={{ width:140, height:140, borderRadius:'50%', background:donut, position:'relative', flex:'none' }}><div style={{ position:'absolute', inset:34, background:'#fff', borderRadius:'50%' }} /></div>
        <svg viewBox="0 0 320 130" style={{ flex:1, height:140 }}>
          <polyline fill="none" stroke={K.teal} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" points="10,100 60,74 110,84 160,46 210,56 270,24 312,36" />
          <polyline fill="none" stroke={K.coral} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" points="10,116 60,108 110,98 160,102 210,86 270,92 312,78" />
        </svg>
      </div>
    </div>
  );
}
function MockPlanner() {
  const rows = [['Selesaikan kuis Modul 3', false],['Coba 1 menu tekstur baru', true],['Catat respons si kecil', false],['Tonton video Feeding Rules', true]];
  return (
    <div style={{ padding: 30 }}>
      <div style={{ background:'#fff', borderRadius:16, padding:28, boxShadow:'0 2px 8px rgba(26,39,68,.06)' }}>
        <div style={{ fontFamily:K.display, fontWeight:600, fontSize:30, color:K.navy, marginBottom:22 }}>Prioritas Bunda</div>
        {rows.map(([t,done],i)=>(
          <div key={i} style={{ display:'flex', alignItems:'center', gap:18, padding:'16px 0' }}>
            <span style={{ width:40, height:40, borderRadius:11, flex:'none', display:'flex', alignItems:'center', justifyContent:'center', background:done?K.teal:'#fff', border:done?'none':`2px solid ${K.border}`, color:'#fff' }}>{done&&<Icon name="check" size={24} strokeWidth={3} />}</span>
            <span style={{ fontFamily:K.body, fontSize:30, color:done?K.fg3:K.navy, textDecoration:done?'line-through':'none' }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function MockGoals() {
  const goals = [['Kelas Anti-GTM',80,K.teal],['Food journal 30 hari',40,K.blue],['MPASI Pertama',33,K.coral]];
  return (
    <div style={{ padding: 30, display:'flex', flexDirection:'column', gap:18 }}>
      {goals.map(([n,p,c])=>(
        <div key={n} style={{ background:'#fff', borderRadius:16, padding:'22px 26px', boxShadow:'0 2px 8px rgba(26,39,68,.06)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:14 }}>
            <span style={{ fontFamily:K.display, fontWeight:600, fontSize:28, color:K.navy }}>{n}</span>
            <span style={{ fontFamily:K.display, fontWeight:700, fontSize:28, color:c }}>{p}%</span>
          </div>
          <div style={{ height:18, borderRadius:999, background:K.surfaceAlt, overflow:'hidden' }}><div style={{ width:p+'%', height:'100%', background:c, borderRadius:999 }} /></div>
        </div>
      ))}
    </div>
  );
}

const TOUR = [
  { tag: 'Dashboard', title: 'Semua progres, sekilas', body: 'Modul, jam belajar dan streak journal tercatat otomatis.', Mock: MockDash },
  { tag: 'Jadwal Harian', title: 'Rutinitas yang lebih tenang', body: 'Jadwal, prioritas dan catatan dalam satu tempat.', Mock: MockPlanner },
  { tag: 'Target Belajar', title: 'Lihat progresmu tumbuh', body: 'Bar progres visual bikin Bunda tetap semangat.', Mock: MockGoals },
];

function TourSlide({ index }) {
  const total = TOUR.length + 2;
  if (index === 0) {
    return (
      <div style={{ width: 1080, height: 1080, background: '#fff', position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 520, background: K.blue100 }} />
        <div style={{ position: 'absolute', top: 110, left: 80 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: '#fff', color: K.blue700, fontFamily: K.display, fontWeight: 600, fontSize: 28, padding: '12px 26px', borderRadius: 999, boxShadow:'0 4px 14px rgba(26,39,68,.1)' }}><Icon name="layout-dashboard" size={26} /> TUR PLATFORM</div>
        </div>
        <div style={{ position: 'absolute', top: 230, left: 80, right: 80 }}>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 88, color: K.navy, lineHeight: 1.02 }}>Intip ruang <span style={{ color: K.blue }}>belajar</span> Bunda</div>
        </div>
        <div style={{ position:'absolute', bottom:150, left:80, right:80, background:K.navy, borderRadius:32, padding:30, transform:'rotate(-2deg)' }}><MockDash /></div>
        <TourFooter n={1} total={total} />
      </div>
    );
  }
  if (index === total - 1) {
    return (
      <div style={{ width: 1080, height: 1080, background: K.blue, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
        <div style={{ position: 'absolute', top: 200, left: 80, right: 80, textAlign:'center' }}>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 100, color: '#fff', lineHeight: 1.02 }}>Siap mulai belajar?</div>
          <div style={{ fontFamily: K.body, fontSize: 42, color: 'rgba(255,255,255,.9)', marginTop: 28 }}>Akses seumur hidup · HP, tablet &amp; laptop</div>
        </div>
        <img src="../../assets/illustrations/illo-heart.svg" alt="" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 440, width: 300 }} />
        <div style={{ position:'absolute', bottom:200, left:0, right:0, textAlign:'center' }}><span style={{ background:'#fff', color:K.blue700, fontFamily:K.display, fontWeight:700, fontSize:40, padding:'24px 50px', borderRadius:999 }}>Ikut kelas — Rp149rb</span></div>
        <div style={{ position: 'absolute', bottom: 56, left: 80, fontFamily: K.display, fontWeight: 600, fontSize: 26, color: 'rgba(255,255,255,.85)' }}>@kidomido</div>
      </div>
    );
  }
  const t = TOUR[index - 1];
  const Mock = t.Mock;
  return (
    <div style={{ width: 1080, height: 1080, background: '#fff', position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <div style={{ position: 'absolute', top: 90, left: 80, right: 80 }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 28, letterSpacing: '.1em', textTransform: 'uppercase', color: K.blue }}>{String(index).padStart(2,'0')} · {t.tag}</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 72, color: K.navy, lineHeight: 1.05, marginTop: 12 }}>{t.title}</div>
        <div style={{ fontFamily: K.body, fontSize: 38, color: K.fg2, marginTop: 16 }}>{t.body}</div>
      </div>
      <div style={{ position: 'absolute', top: 400, left: 80, right: 80, bottom: 170, background: K.bg, borderRadius: 32, border: `1px solid ${K.border}`, overflow: 'hidden', boxShadow: '0 24px 50px rgba(26,39,68,.14)' }}>
        <div style={{ height: 56, background:'#fff', borderBottom:`1px solid ${K.border}`, display:'flex', alignItems:'center', gap:10, padding:'0 24px' }}>
          {[K.coral,K.yellow,K.teal].map((c,i)=><span key={i} style={{ width:16, height:16, borderRadius:999, background:c }} />)}
        </div>
        <Mock />
      </div>
      <TourFooter n={index + 1} total={total} />
    </div>
  );
}

Object.assign(window, { TourSlide, TOUR_COUNT: TOUR.length + 2 });
