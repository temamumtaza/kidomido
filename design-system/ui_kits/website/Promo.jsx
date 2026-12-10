/* global React, K, Icon, Button, Confetti */
// Promo band — the "50% OFF, limited time" sales moment from the brand banner.

function Promo({ onBuy }) {
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 28px' }}>
      <div style={{ position: 'relative', overflow: 'hidden', background: K.navy, borderRadius: 28, padding: '46px 48px', display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'center' }}>
        <Confetti items={[
          { x: '4%', y: 26, s: 16, r: 14, color: K.blue },
          { x: '14%', y: 120, s: 12, r: -10, color: K.coral, round: true },
          { x: '40%', y: 18, s: 14, r: 20, color: K.yellow },
          { x: '56%', y: 150, s: 11, r: 0, color: K.teal, round: true },
        ]} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,87,87,.18)', color: K.coral, fontFamily: K.display, fontWeight: 600, fontSize: 13, padding: '7px 14px', borderRadius: 999, marginBottom: 16 }}>
            <Icon name="zap" size={15} /> Promo terbatas
          </div>
          <h2 style={{ fontFamily: K.display, fontWeight: 700, fontSize: 38, color: '#fff', margin: '0 0 10px', lineHeight: 1.1 }}>
            <span style={{ color: K.coral }}>Hemat 50%</span> semua kelas
          </h2>
          <p style={{ fontFamily: K.body, fontSize: 16, color: 'rgba(255,255,255,.8)', margin: 0, maxWidth: 420 }}>
            Paket lengkap 0–7 tahun — Anti-GTM, MPASI Pertama dan Tumbuh Kembang —
            setengah harga. Akses seumur hidup, belajar kapan saja.
          </p>
        </div>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 18 }}>
          <img src="../../assets/illustrations/illo-star.svg" alt="" style={{ width: 150, height: 'auto', flex: 'none' }} />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 46, color: '#fff' }}>Rp299rb</span>
              <span style={{ fontFamily: K.body, fontSize: 20, color: 'rgba(255,255,255,.45)', textDecoration: 'line-through' }}>Rp598rb</span>
            </div>
            <Button variant="promo" size="lg" icon="play-circle" onClick={onBuy}>Ambil promonya</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Promo });
