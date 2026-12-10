/* global React, K, Icon, Confetti, Lockup, Handle, DotGrid */
// Extra Kidomido social templates — more feed variations, story variations and
// two new aspect ratios (Pinterest pin + link/cover banner).
// Native pixel sizes; the gallery scales them down.

// =========================================================================
// FEED · 1080×1080
// =========================================================================

// --- Event / live workshop announcement (slate) ---------------------------
function AnnouncementPost() {
  return (
    <div style={{ width: 1080, height: 1080, background: K.blue, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <DotGrid color="rgba(255,255,255,.45)" x={780} y={760} cols={6} rows={6} gap={30} r={5} opacity={.5} />
      <div style={{ position: 'absolute', top: 70, left: 70 }}><Lockup dark scale={1.1} /></div>
      <div style={{ position: 'absolute', top: 250, left: 70, right: 70 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,.2)', color: '#fff', fontFamily: K.display, fontWeight: 600, fontSize: 28, padding: '12px 26px', borderRadius: 999, marginBottom: 28 }}>
          <span style={{ width: 16, height: 16, borderRadius: 999, background: K.coral, display: 'inline-block' }} /> LIVE GRATIS
        </div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 92, color: '#fff', lineHeight: 1.02 }}>Kenali GTM<br/>dalam 60 Menit</div>
      </div>
      <div style={{ position: 'absolute', top: 600, left: 70, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {[['calendar', 'Kamis, 10 Juli'], ['clock', '16.00 WIB · via Zoom'], ['gift', 'Gratis food journal untuk peserta']].map(([ic, t]) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(255,255,255,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={ic} size={34} color="#fff" /></span>
            <span style={{ fontFamily: K.display, fontWeight: 500, fontSize: 36, color: '#fff' }}>{t}</span>
          </div>
        ))}
      </div>
      <img src="../../assets/illustrations/illo-bowl.svg" alt="" style={{ position: 'absolute', right: 40, bottom: 150, width: 300 }} />
      <div style={{ position: 'absolute', bottom: 64, left: 70 }}><Handle dark /></div>
      <div style={{ position: 'absolute', bottom: 60, right: 70, background: '#fff', color: K.blue700, fontFamily: K.display, fontWeight: 600, fontSize: 30, padding: '18px 36px', borderRadius: 18 }}>Daftar gratis</div>
    </div>
  );
}

// --- Big statistic / data highlight (white) ------------------------------
function StatPost() {
  return (
    <div style={{ width: 1080, height: 1080, background: '#fff', position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <div style={{ position: 'absolute', width: 560, height: 560, borderRadius: '50%', background: K.teal100, left: -160, bottom: -160 }} />
      <div style={{ position: 'absolute', top: 70, left: 70 }}><Lockup scale={1.1} /></div>
      <div style={{ position: 'absolute', top: 260, left: 70, right: 70 }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 30, letterSpacing: '.12em', color: K.teal700, textTransform: 'uppercase' }}>Bunda tahu?</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 300, color: K.teal, lineHeight: .9, marginTop: 10 }}>60<span style={{ fontSize: 150 }}>%+</span></div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 58, color: K.navy, lineHeight: 1.12, marginTop: 10 }}>balita di Indonesia pernah mengalami masalah makan, termasuk GTM.</div>
        <div style={{ fontFamily: K.body, fontSize: 28, color: K.fg3, marginTop: 28 }}>Sumber: tulis referensi studi di sini</div>
      </div>
      <div style={{ position: 'absolute', bottom: 64, left: 70 }}><Handle /></div>
      <div style={{ position: 'absolute', bottom: 60, right: 70, display: 'flex', alignItems: 'center', gap: 14, background: K.navy, color: '#fff', fontFamily: K.display, fontWeight: 600, fontSize: 30, padding: '18px 34px', borderRadius: 18 }}>
        <Icon name="bookmark" size={30} color="#fff" /> Simpan
      </div>
    </div>
  );
}

// --- "This or That" engagement post (off-white) --------------------------
function ThisOrThatPost() {
  const Side = ({ bg, icon, label }) => (
    <div style={{ flex: 1, background: bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
      <span style={{ width: 180, height: 180, borderRadius: 44, background: 'rgba(255,255,255,.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={96} color="#fff" strokeWidth={1.8} /></span>
      <span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 50, color: '#fff', textAlign: 'center', lineHeight: 1.1, padding: '0 40px' }}>{label}</span>
    </div>
  );
  return (
    <div style={{ width: 1080, height: 1080, background: K.bg, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <div style={{ position: 'absolute', top: 64, left: 0, right: 0, textAlign: 'center', zIndex: 3 }}>
        <div style={{ display: 'inline-flex' }}><Lockup scale={1} /></div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 62, color: K.navy, marginTop: 26 }}>Pilih yang mana?</div>
      </div>
      <div style={{ position: 'absolute', top: 280, left: 0, right: 0, bottom: 200, display: 'flex' }}>
        <Side bg={K.teal} icon="utensils" label="BLW / finger food" />
        <Side bg={K.coral} icon="soup" label="Disuapi bubur" />
      </div>
      <div style={{ position: 'absolute', top: '54%', left: '50%', transform: 'translate(-50%,-50%)', width: 150, height: 150, borderRadius: '50%', background: '#fff', boxShadow: '0 14px 34px rgba(26,39,68,.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: K.display, fontWeight: 700, fontSize: 56, color: K.navy, zIndex: 4 }}>VS</div>
      <div style={{ position: 'absolute', bottom: 70, left: 0, right: 0, textAlign: 'center', fontFamily: K.display, fontWeight: 600, fontSize: 40, color: K.navy }}>Tulis pilihan Bunda di komentar</div>
    </div>
  );
}

// --- Single testimonial / review card (warm yellow) ----------------------
function ReviewPost() {
  return (
    <div style={{ width: 1080, height: 1080, background: K.yellow100, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <DotGrid color={K.yellow700} x={70} y={120} cols={4} rows={4} gap={28} r={4} opacity={.3} />
      <div style={{ position: 'absolute', top: 70, left: 70 }}><Lockup scale={1.1} /></div>
      <div style={{ position: 'absolute', top: 250, left: 70, right: 70, background: '#fff', borderRadius: 36, padding: '60px 56px', boxShadow: '0 30px 60px rgba(26,39,68,.12)' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 26 }}>
          {[0, 1, 2, 3, 4].map(i => <Icon key={i} name="star" size={56} color={K.yellow700} strokeWidth={0} style={{ fill: K.yellow }} />)}
        </div>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 56, color: K.navy, lineHeight: 1.25 }}>“Akhirnya jam makan jadi <span style={{ color: K.teal }}>tenang</span>. Dua minggu ikut kelas, si kecil mulai mau coba menu baru.”</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 44 }}>
          <span style={{ width: 84, height: 84, borderRadius: 999, background: K.coral, color: '#fff', fontFamily: K.display, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>RA</span>
          <div>
            <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 36, color: K.navy }}>Rani A.</div>
            <div style={{ fontFamily: K.body, fontSize: 28, color: K.fg3 }}>Peserta kelas · Jakarta</div>
          </div>
        </div>
      </div>
      <img src="../../assets/illustrations/illo-heart.svg" alt="" style={{ position: 'absolute', right: 60, bottom: 70, width: 220 }} />
      <div style={{ position: 'absolute', bottom: 86, left: 70 }}><Handle /></div>
    </div>
  );
}

// --- Launch countdown (navy) ---------------------------------------------
function CountdownPost() {
  const boxes = [['03', 'hari'], ['12', 'jam'], ['45', 'menit']];
  return (
    <div style={{ width: 1080, height: 1080, background: K.navy, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <Confetti items={[
        { x: 110, y: 140, s: 28, r: 14, color: K.blue }, { x: 940, y: 120, s: 24, r: -10, color: K.coral },
        { x: 120, y: 760, s: 22, r: 18, color: K.yellow, round: true }, { x: 950, y: 720, s: 26, r: 12, color: K.teal },
      ]} />
      <div style={{ position: 'absolute', top: 70, left: 70 }}><Lockup dark scale={1.1} /></div>
      <div style={{ position: 'absolute', top: 270, left: 70, right: 70, textAlign: 'center' }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 32, letterSpacing: '.14em', color: K.yellow, textTransform: 'uppercase' }}>Sebentar lagi, Bun</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 108, color: '#fff', lineHeight: 1.0, marginTop: 18 }}>Kelas MPASI<br/>dibuka dalam</div>
      </div>
      <div style={{ position: 'absolute', top: 620, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 28 }}>
        {boxes.map(([num, unit]) => (
          <div key={unit} style={{ width: 220, height: 220, borderRadius: 32, background: 'rgba(255,255,255,.08)', border: '2px solid rgba(255,255,255,.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 110, color: K.teal, lineHeight: 1 }}>{num}</span>
            <span style={{ fontFamily: K.display, fontWeight: 500, fontSize: 32, color: 'rgba(255,255,255,.7)', letterSpacing: '.08em', textTransform: 'uppercase' }}>{unit}</span>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 64, left: 70 }}><Handle dark /></div>
      <div style={{ position: 'absolute', bottom: 60, right: 70, background: K.coral, color: '#fff', fontFamily: K.display, fontWeight: 600, fontSize: 30, padding: '18px 36px', borderRadius: 18 }}>Ingatkan saya</div>
    </div>
  );
}

// =========================================================================
// STORY · 1080×1920
// =========================================================================

// --- Quote story (off-white) ---------------------------------------------
function QuoteStory() {
  return (
    <div style={{ width: 1080, height: 1920, background: K.bg, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <div style={{ position: 'absolute', width: 640, height: 640, borderRadius: '50%', background: 'radial-gradient(circle,#D5F1E8,rgba(213,241,232,0) 70%)', left: -160, top: 120 }} />
      <div style={{ position: 'absolute', width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle,#FFF0BF,rgba(255,240,191,0) 70%)', right: -140, bottom: 360 }} />
      <DotGrid color={K.blue} x={760} y={220} cols={5} rows={6} gap={28} r={5} opacity={.3} />
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center' }}><div style={{ display: 'inline-flex' }}><Lockup scale={1.2} /></div></div>
      <div style={{ position: 'absolute', top: 560, left: 90, right: 90, textAlign: 'center' }}>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 200, color: K.teal, lineHeight: .5, height: 110 }}>“</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 100, color: K.navy, lineHeight: 1.14 }}>Langkah kecil setiap hari, <span style={{ color: K.teal }}>lebih kuat</span> dari rencana besar.</div>
      </div>
      <img src="../../assets/illustrations/illo-sprout.svg" alt="" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 320, width: 400 }} />
      <div style={{ position: 'absolute', bottom: 180, left: 0, right: 0, textAlign: 'center', fontFamily: K.display, fontWeight: 600, fontSize: 40, color: K.fg2 }}>Ketuk untuk lanjut →</div>
      <div style={{ position: 'absolute', bottom: 80, left: 0, right: 0, textAlign: 'center' }}><div style={{ display: 'inline-flex' }}><Handle /></div></div>
    </div>
  );
}

// --- Poll / question sticker story (navy) ---------------------------------
function PollStory() {
  return (
    <div style={{ width: 1080, height: 1920, background: K.navy, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <Confetti items={[
        { x: 130, y: 360, s: 34, r: 14, color: K.blue }, { x: 880, y: 300, s: 26, r: -10, color: K.coral },
        { x: 150, y: 1380, s: 24, r: 18, color: K.yellow, round: true }, { x: 900, y: 1320, s: 30, r: 10, color: K.teal },
      ]} />
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center' }}><div style={{ display: 'inline-flex' }}><Lockup dark scale={1.2} /></div></div>
      <div style={{ position: 'absolute', top: 420, left: 90, right: 90, textAlign: 'center' }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 38, letterSpacing: '.12em', color: K.yellow, textTransform: 'uppercase' }}>Polling singkat</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 104, color: '#fff', lineHeight: 1.06, marginTop: 22 }}>Si kecil paling susah makan saat…?</div>
      </div>
      {/* poll sticker */}
      <div style={{ position: 'absolute', top: 880, left: 90, right: 90, background: '#fff', borderRadius: 40, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.3)' }}>
        {[['Makan malam', K.teal, '64%'], ['Sarapan', K.coral, '36%']].map(([label, c, pct], i) => (
          <div key={label} style={{ position: 'relative', padding: '46px 50px', borderTop: i ? `2px solid ${K.border}` : 'none' }}>
            <div style={{ position: 'absolute', inset: 0, width: pct, background: i ? K.coral100 : K.teal100 }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 54, color: K.navy }}>{label}</span>
              <span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 54, color: c }}>{pct}</span>
            </div>
          </div>
        ))}
      </div>
      <img src="../../assets/illustrations/illo-journal.svg" alt="" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 250, width: 340 }} />
      <div style={{ position: 'absolute', bottom: 80, left: 0, right: 0, textAlign: 'center' }}><div style={{ display: 'inline-flex' }}><Handle dark /></div></div>
    </div>
  );
}

// =========================================================================
// PINTEREST PIN · 1000×1500 (2:3)
// =========================================================================
function PinPost() {
  const tips = ['Duduk bareng di meja makan', 'Porsi kecil, boleh tambah', 'Kenalkan 1 menu baru', 'Akhiri tanpa drama'];
  return (
    <div style={{ width: 1000, height: 1500, background: K.bg, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 620, background: K.navy, borderRadius: '0 0 64px 64px' }} />
      <DotGrid color="rgba(255,255,255,.4)" x={720} y={90} cols={5} rows={5} gap={28} r={5} opacity={.4} />
      <div style={{ position: 'absolute', top: 60, left: 64 }}><Lockup dark scale={1} /></div>
      <div style={{ position: 'absolute', top: 220, left: 64, right: 64 }}>
        <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 26, letterSpacing: '.14em', color: K.yellow, textTransform: 'uppercase' }}>Simpan dulu, Bun</div>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 92, color: '#fff', lineHeight: 1.04, marginTop: 16 }}>4 kebiasaan makan yang tenang</div>
      </div>
      <div style={{ position: 'absolute', top: 700, left: 64, right: 64, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {tips.map((t, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, background: '#fff', borderRadius: 24, padding: '26px 30px', boxShadow: '0 8px 22px rgba(26,39,68,.08)' }}>
            <span style={{ width: 64, height: 64, borderRadius: 999, background: [K.teal, K.blue, K.coral, K.yellow700][i], color: '#fff', fontFamily: K.display, fontWeight: 700, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{i + 1}</span>
            <span style={{ fontFamily: K.display, fontWeight: 500, fontSize: 40, color: K.navy }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 60, left: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Handle />
        <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 30, color: K.teal700 }}>kidomido.id</span>
      </div>
    </div>
  );
}

// =========================================================================
// LINK / COVER BANNER · 1200×630 (1.91:1)
// =========================================================================
function CoverBanner() {
  return (
    <div style={{ width: 1200, height: 630, background: K.teal, position: 'relative', overflow: 'hidden', fontFamily: K.body }}>
      <DotGrid color="rgba(255,255,255,.45)" x={60} y={420} cols={6} rows={4} gap={28} r={5} opacity={.4} />
      <div style={{ position: 'absolute', width: 520, height: 520, borderRadius: '50%', background: 'rgba(255,255,255,.08)', right: -120, top: -120 }} />
      <div style={{ position: 'absolute', top: 70, left: 80 }}><Lockup dark scale={1.05} /></div>
      <div style={{ position: 'absolute', top: 220, left: 80, right: 440 }}>
        <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 76, color: '#fff', lineHeight: 1.04 }}>Kelas parenting yang bikin tenang.</div>
        <div style={{ fontFamily: K.body, fontSize: 30, color: 'rgba(255,255,255,.85)', marginTop: 22, lineHeight: 1.4 }}>Video singkat &amp; modul praktis untuk Bunda dengan anak 0–7 tahun.</div>
      </div>
      <div style={{ position: 'absolute', bottom: 70, left: 80, background: '#fff', color: K.teal700, fontFamily: K.display, fontWeight: 600, fontSize: 28, padding: '16px 34px', borderRadius: 16 }}>kidomido.id</div>
      <img src="../../assets/illustrations/illo-star.svg" alt="" style={{ position: 'absolute', right: 70, bottom: 110, width: 340 }} />
    </div>
  );
}

Object.assign(window, { AnnouncementPost, StatPost, ThisOrThatPost, ReviewPost, CountdownPost, QuoteStory, PollStory, PinPost, CoverBanner });
