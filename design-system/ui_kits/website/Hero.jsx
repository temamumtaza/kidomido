/* global React, K, Icon, Button, Confetti */
// Hero with the K mark on a soft halo, colored-verb headline, CTAs and trust row.

function Hero({ onBuy }) {
  return (
    <section style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '64px 28px 40px' }}>
      <Confetti items={[
        { x: 36, y: 30, s: 18, r: 14, color: K.blue },
        { x: 12, y: 150, s: 14, r: -8, color: K.coral },
        { x: 70, y: 260, s: 12, r: 20, color: K.yellow, round: true },
        { x: '52%', y: 18, s: 16, r: -12, color: K.teal },
        { x: '60%', y: 90, s: 11, r: 0, color: K.coral, round: true },
      ]} />
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 40, alignItems: 'center' }}>
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, background: K.teal100,
            color: K.teal700, fontFamily: K.display, fontWeight: 600, fontSize: 13,
            padding: '7px 14px', borderRadius: 999, marginBottom: 22,
          }}>
            <Icon name="sparkles" size={15} /> Kelas baru: Anti-GTM 2026
          </div>
          <h1 style={{
            fontFamily: K.display, fontWeight: 800, fontSize: 54, lineHeight: 1.05,
            letterSpacing: '-.02em', color: K.navy, margin: '0 0 18px',
          }}>
            Bantu Bunda{' '}
            <span style={{ color: K.blue }}>belajar</span>,{' '}
            <span style={{ color: K.teal }}>praktik</span>, dan{' '}
            <span style={{ color: K.coral }}>tumbuh bareng</span>.
          </h1>
          <p style={{ fontFamily: K.body, fontSize: 18, lineHeight: 1.55, color: K.fg2, margin: '0 0 28px', maxWidth: 480 }}>
            Video singkat, modul praktis dan food journal untuk anak usia 0–7 tahun. Berbasis
            panduan WHO &amp; IDAI, bisa ditonton kapan saja dari HP.
          </p>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary" size="lg" icon="play-circle" onClick={onBuy}>Ikut kelas — Rp149rb</Button>
            <Button variant="secondary" size="lg" icon="play">Tonton cuplikan</Button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 30 }}>
            <div style={{ display: 'flex' }}>
              {[K.teal, K.blue, K.coral, K.yellow].map((c, i) => (
                <div key={i} style={{
                  width: 34, height: 34, borderRadius: 999, background: c, border: '2.5px solid #F6F7F4',
                  marginLeft: i ? -10 : 0,
                }} />
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', gap: 2, color: K.yellow700 }}>
                {[0,1,2,3,4].map(i => <Icon key={i} name="star" size={15} color={K.yellow} />)}
              </div>
              <div style={{ fontFamily: K.body, fontSize: 13, color: K.fg2, marginTop: 2 }}>
                <b style={{ color: K.navy }}>4.9</b> dari 12.400+ Bunda
              </div>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', zIndex: 1, width: 360, height: 360, borderRadius: '50%', background: `radial-gradient(circle at 50% 42%, #FFFFFF 0%, #FFF8F2 55%, ${K.yellow100} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(26,39,68,.12)' }}>
            <img src="../../assets/logo-mark.svg" alt="Kidomido K mark" style={{ width: 250, height: 250 }} />
          </div>
          <div style={{
            position: 'absolute', zIndex: 2, bottom: 24, left: 4, background: '#fff',
            borderRadius: 14, boxShadow: '0 12px 30px rgba(26,39,68,.14)', padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap',
          }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: K.teal100, color: K.teal700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check-circle" size={18} />
            </div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 15, color: K.navy }}>Modul 3 selesai</div>
              <div style={{ fontFamily: K.body, fontSize: 11.5, color: K.fg3 }}>Progres kelas 60%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });
