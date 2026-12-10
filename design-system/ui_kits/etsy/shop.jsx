/* global React, K, Icon, Confetti, ELockup, InstantBadge, Stars, MockDash, ASSET */
// Etsy shop branding + extras: cover banner, shop icon, sale-badge stickers,
// the thank-you / review-request insert delivered inside the download, and a
// "you may also like" cross-sell image.

// ── Shop cover banner · 1600×400 (Etsy 4:1) ───────────────────────────────
function ShopBanner() {
  return (
    <div style={{ width: 1600, height: 400, background: K.navy, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <Confetti items={[{ x: 120, y: 70, s: 26, r: 14, color: K.blue }, { x: 760, y: 40, s: 18, r: -10, color: K.coral, round: true }, { x: 1180, y: 300, s: 22, r: 12, color: K.yellow }]} />
      <div style={{ position: 'absolute', left: 80, top: '50%', transform: 'translateY(-50%)' }}>
        <ELockup dark scale={1.25} />
        <div style={{ fontFamily: K.body, fontSize: 27, color: 'rgba(255,255,255,.78)', marginTop: 26, maxWidth: 640, lineHeight: 1.4 }}>
          Kelas parenting untuk Bunda <span style={{ color: K.blue, fontWeight: 600 }}>belajar</span>, <span style={{ color: K.teal, fontWeight: 600 }}>praktik</span> &amp; <span style={{ color: K.coral, fontWeight: 600 }}>tumbuh bareng</span> si kecil.
        </div>
        <div style={{ marginTop: 24 }}><InstantBadge scale={0.9} light /></div>
      </div>
      <div style={{ position: 'absolute', right: 70, top: 40, transform: 'rotate(5deg)' }}><MockDash width={560} /></div>
      <img src={ASSET + 'illustrations/illo-heart.svg'} alt="" style={{ position: 'absolute', right: 30, bottom: 10, width: 200 }} />
    </div>
  );
}

// ── Shop icon · 500×500 ───────────────────────────────────────────────────
function ShopIcon() {
  return (
    <div style={{ width: 500, height: 500, background: K.navy, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: K.body }}>
      <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle,#FFFFFF,#F6F7F4 60%,rgba(246,247,244,0) 72%)' }} />
      <img src={ASSET + 'logo-mark.svg'} alt="" style={{ position: 'relative', width: 300, height: 300 }} />
    </div>
  );
}

// ── Sale-badge stickers · shown on a board ────────────────────────────────
function Scallop({ size, color }) {
  const teeth = 24, r = size / 2;
  const dots = Array.from({ length: teeth }).map((_, i) => {
    const a = (i / teeth) * Math.PI * 2;
    return <circle key={i} cx={r + Math.cos(a) * r} cy={r + Math.sin(a) * r} r={size * 0.055} fill={color} />;
  });
  return <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>{dots}</svg>;
}

function BadgeRosette({ big, small, color = K.coral }) {
  return (
    <div style={{ position: 'relative', width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Scallop size={300} color={color} />
      <div style={{ width: 256, height: 256, borderRadius: '50%', background: color, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 36px rgba(26,39,68,.18)', border: '4px dashed rgba(255,255,255,.55)' }}>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 96, lineHeight: .9 }}>{big}</div>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 30, letterSpacing: '.08em', marginTop: 4 }}>{small}</div>
      </div>
    </div>
  );
}

function BadgeRibbon({ text, sub, color = K.yellow700 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <Icon name="award" size={66} color={color} style={{ fill: 'none' }} />
      <div style={{ position: 'relative', background: color, color: '#fff', fontFamily: K.display, fontWeight: 700, fontSize: 46, letterSpacing: '.04em', padding: '20px 44px', borderRadius: 14, boxShadow: '0 12px 28px rgba(26,39,68,.16)' }}>
        {text}
      </div>
      <div style={{ fontFamily: K.body, fontWeight: 500, fontSize: 24, color: K.fg2 }}>{sub}</div>
    </div>
  );
}

function BadgeStarburst({ text, color = K.teal }) {
  return (
    <div style={{ position: 'relative', width: 280, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: color, clipPath: 'polygon(50% 0%, 61% 16%, 79% 9%, 79% 28%, 98% 27%, 87% 43%, 100% 57%, 82% 62%, 88% 81%, 69% 77%, 64% 96%, 50% 84%, 36% 96%, 31% 77%, 12% 81%, 18% 62%, 0% 57%, 13% 43%, 2% 27%, 21% 28%, 21% 9%, 39% 16%)' }} />
      <div style={{ position: 'relative', textAlign: 'center', color: '#fff', fontFamily: K.display, fontWeight: 700, fontSize: 42, lineHeight: 1, padding: 20 }} dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  );
}

function SaleBadges() {
  return (
    <div style={{ width: 1600, height: 540, background: K.bg, display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 40, fontFamily: K.body, padding: 60, boxSizing: 'border-box', backgroundImage: 'radial-gradient(rgba(26,39,68,.06) 2px, transparent 2px)', backgroundSize: '28px 28px' }}>
      <BadgeRosette big="50%" small="HEMAT" color={K.coral} />
      <BadgeStarburst text="KELAS<br/>BARU" color={K.teal} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'center' }}>
        <BadgeRibbon text="TERLARIS" sub="Favorit para Bunda" color={K.yellow700} />
        <div style={{ background: K.navy, color: '#fff', fontFamily: K.display, fontWeight: 600, fontSize: 30, padding: '18px 34px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 14 }}>
          <Icon name="play-circle" size={32} color="#fff" /> AKSES INSTAN
        </div>
      </div>
    </div>
  );
}

// ── Thank-you / review insert · 1240×1754 (A4 portrait, delivered in download)
function ThankYouCard() {
  const steps = [
    ['Buka riwayat pembelian', 'Masuk ke Akun → Pembelian &amp; ulasan.'],
    ['Cari pesanan ini', 'Cari nama Kidomido.'],
    ['Beri ulasan ★★★★★', 'Satu-dua kalimat sangat membantu Bunda lain.'],
  ];
  return (
    <div style={{ width: 1240, height: 1754, background: '#fff', position: 'relative', overflow: 'hidden', fontFamily: K.body, padding: 96, boxSizing: 'border-box' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 560, background: K.teal100 }} />
      <Confetti items={[{ x: 120, y: 110, s: 24, r: 14, color: K.blue }, { x: 1060, y: 90, s: 20, r: -10, color: K.coral, round: true }, { x: 1080, y: 430, s: 22, r: 12, color: K.yellow }]} />
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}><ELockup scale={1.1} /></div>
      <img src={ASSET + 'illustrations/illo-star.svg'} alt="" style={{ position: 'relative', display: 'block', width: 320, margin: '30px auto 10px' }} />
      <div style={{ position: 'relative', textAlign: 'center', marginTop: 6 }}>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 96, color: K.navy }}>Terima kasih, <span style={{ color: K.coral }}>Bun!</span></div>
        <div style={{ fontFamily: K.body, fontSize: 34, color: K.fg2, marginTop: 14, maxWidth: 880, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.45 }}>Akses kelas Bunda sudah aktif. Semoga jam makan si kecil jadi lebih tenang mulai minggu ini.</div>
      </div>
      <div style={{ position: 'relative', background: K.bg, borderRadius: 28, padding: '44px 56px', marginTop: 50 }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <Stars size={44} />
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 52, color: K.navy, marginTop: 14 }}>Suka kelasnya? Beri ulasan</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {steps.map(([t, d], i) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
              <span style={{ width: 72, height: 72, borderRadius: 999, background: K.teal, color: '#fff', fontFamily: K.display, fontWeight: 700, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{i + 1}</span>
              <div>
                <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 38, color: K.navy }} dangerouslySetInnerHTML={{ __html: t }} />
                <div style={{ fontFamily: K.body, fontSize: 27, color: K.fg2, marginTop: 2 }} dangerouslySetInnerHTML={{ __html: d }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, bottom: 80, textAlign: 'center' }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 32, color: K.navy }}>Butuh bantuan? Kirim pesan kapan saja — kami siap membantu.</div>
        <div style={{ fontFamily: K.body, fontSize: 26, color: K.fg3, marginTop: 10 }}>@kidomido · kidomido.id</div>
      </div>
    </div>
  );
}

// ── Cross-sell · "You may also like" · 2000×1500 ──────────────────────────
function CrossSell() {
  const items = [
    ['soup', 'MPASI Pertama', K.coral100, K.coral700, 'Rp129rb'],
    ['moon', 'Tidur Nyenyak', K.blue100, K.blue700, 'Rp99rb'],
    ['sprout', 'Tumbuh Kembang', K.teal100, K.teal700, 'Rp149rb'],
    ['puzzle', 'Main & Stimulasi', K.yellow100, K.yellow700, 'Rp99rb'],
  ];
  return (
    <div style={{ width: 2000, height: 1500, background: K.bg, position: 'relative', overflow: 'hidden', fontFamily: K.body, padding: 130, boxSizing: 'border-box' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 30, letterSpacing: '.14em', color: K.teal700, textTransform: 'uppercase' }}>Kelas lainnya</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 108, color: K.navy, lineHeight: 1.02, marginTop: 8 }}>Bunda mungkin <span style={{ color: K.teal }}>suka</span></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 34, marginTop: 80 }}>
        {items.map(([ic, t, tint, strong, price]) => (
          <div key={t} style={{ background: '#fff', borderRadius: 28, padding: 44, textAlign: 'center', boxShadow: '0 10px 30px rgba(26,39,68,.08)' }}>
            <div style={{ width: 150, height: 150, borderRadius: 30, background: tint, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 30px' }}>
              <Icon name={ic} size={76} color={strong} />
            </div>
            <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 38, color: K.navy }}>{t}</div>
            <div style={{ fontFamily: K.body, fontSize: 24, color: K.fg3, marginTop: 8 }}>Video + printable</div>
            <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 46, color: strong, marginTop: 18 }}>{price}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', fontFamily: K.display, fontWeight: 600, fontSize: 34, color: K.navy }}>Ambil paket hemat — kunjungi kidomido.id</div>
    </div>
  );
}

Object.assign(window, { ShopBanner, ShopIcon, SaleBadges, ThankYouCard, CrossSell });
