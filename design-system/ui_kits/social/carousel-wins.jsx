/* global React, K, Icon, Confetti */
// CAROUSEL PACK B — "Real wins" testimonials.
// Style: warm & soft. Off-white with yellow blobs, rounded quote cards,
// 5-star ratings, colorful avatar initials. Friendly, social-proof vibe.

function Stars() {
  return <div style={{ display: 'flex', gap: 6 }}>{[0,1,2,3,4].map(i => <Icon key={i} name="star" size={34} color={K.yellow} />)}</div>;
}
function WinFooter({ n, total, dark }) {
  return (
    <div style={{ position: 'absolute', bottom: 56, left: 80, right: 80, display: 'flex', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <img src="../../assets/logo-mark.svg" alt="" style={{ height: 44, width: 44 }} />
        <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 26, color: dark ? 'rgba(255,255,255,.85)' : K.fg2 }}>@kidomido</span>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 26, color: dark ? 'rgba(255,255,255,.6)' : K.fg3 }}>{n}/{total}</span>
        {n < total && <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 28, color: dark ? '#fff' : K.navy, display: 'flex', alignItems: 'center', gap: 8 }}>Lanjut <Icon name="arrow-right" size={28} color={dark ? '#fff' : K.navy} /></span>}
      </div>
    </div>
  );
}

const WINS = [
  { quote: 'Sekarang jam makan nggak lagi drama. Si kecil mulai mau coba sayur!', name: 'Maya R.', role: 'Bunda dari Kenzo, 2 thn', c: K.teal },
  { quote: 'Food journal-nya bikin aku paham pola makan anak. Dokter juga terbantu.', name: 'Dewi K.', role: 'Bunda dari Alya, 14 bln', c: K.blue },
  { quote: 'Videonya singkat, bisa ditonton pas anak tidur siang. Pas banget buat ibu kerja.', name: 'Putri S.', role: 'Bunda dari Raka, 4 thn', c: K.coral },
];

function WinsSlide({ index }) {
  const total = WINS.length + 2;
  if (index === 0) {
    return (
      <div style={{ width: 1080, height: 1080, background: K.bg, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
        <div style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)', right: -180, top: -160 }} />
        <Confetti items={[{ x: 100, y: 360, s: 26, r: 14, color: K.blue }, { x: 150, y: 720, s: 20, r: -8, color: K.coral, round: true }]} />
        <div style={{ position: 'absolute', top: 110, left: 80 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: K.coral100, color: K.coral700, fontFamily: K.display, fontWeight: 600, fontSize: 28, padding: '12px 26px', borderRadius: 999 }}>
            <Icon name="heart" size={26} /> DIPERCAYA 12.400+ BUNDA
          </div>
        </div>
        <div style={{ position: 'absolute', top: 320, left: 80, right: 120 }}>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 116, color: K.navy, lineHeight: 1 }}>Cerita nyata, <span style={{ color: K.teal }}>hasil nyata</span></div>
          <div style={{ fontFamily: K.body, fontSize: 42, color: K.fg2, marginTop: 30 }}>Geser untuk kenalan dengan mereka →</div>
        </div>
        <img src="../../assets/illustrations/illo-star.svg" alt="" style={{ position: 'absolute', right: 60, bottom: 150, width: 310 }} />
        <WinFooter n={1} total={total} />
      </div>
    );
  }
  if (index === total - 1) {
    return (
      <div style={{ width: 1080, height: 1080, background: K.navy, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
        <div style={{ position: 'absolute', top: 200, left: 80, right: 80, textAlign: 'center' }}>
          <Stars />
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}><div style={{ transform: 'scale(1.4)', display: 'inline-block' }}><Stars /></div></div>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 92, color: '#fff', lineHeight: 1.05, marginTop: 50 }}>Giliran Bunda berikutnya.</div>
          <div style={{ fontFamily: K.body, fontSize: 42, color: 'rgba(255,255,255,.8)', marginTop: 26 }}>Ikut kelasnya — cek link di bio.</div>
        </div>
        <img src="../../assets/illustrations/illo-heart.svg" alt="" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 200, width: 300 }} />
        <WinFooter n={total} total={total} dark />
      </div>
    );
  }
  const w = WINS[index - 1];
  return (
    <div style={{ width: 1080, height: 1080, background: K.bg, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,#E8EBF2,rgba(232,235,242,0) 70%)', left: -160, bottom: -140 }} />
      <div style={{ position: 'absolute', top: 150, left: 80, right: 80, background: '#fff', borderRadius: 44, padding: 64, boxShadow: '0 30px 70px rgba(26,39,68,.12)' }}>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 150, color: w.c, lineHeight: .5, height: 80 }}>“</div>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 60, color: K.navy, lineHeight: 1.25 }}>{w.quote}</div>
        <div style={{ marginTop: 50 }}><Stars /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 44 }}>
          <span style={{ width: 92, height: 92, borderRadius: 999, background: w.c, color: '#fff', fontFamily: K.display, fontWeight: 700, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{w.name[0]}</span>
          <div>
            <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 40, color: K.navy }}>{w.name}</div>
            <div style={{ fontFamily: K.body, fontSize: 32, color: K.fg3 }}>{w.role}</div>
          </div>
        </div>
      </div>
      <WinFooter n={index + 1} total={total} />
    </div>
  );
}

Object.assign(window, { WinsSlide, WINS_COUNT: WINS.length + 2 });
