/* global React, K, Icon, COURSES, AGES, IL, rp, T, AppBar, IconBtn, BottomNav, Tabs, MButton, StickyCTA, SearchBar, Chip, Field, OTP, Toggle, Check, Badge, Progress, Ring, CourseCard, LessonRow, Toast, OfflineBanner, InstallCard, Skeleton, EmptyState, Sheet, ListItem */
// Eight reference screens for the Kidomido mobile PWA (390×844, iPhone 15 class).
const Scroll = ({ children, pad = 16, gap = 16, bg }) => (
  <div className="m-scroll" style={{ flex: 1, minHeight: 0, overflow: 'hidden', padding: `4px ${pad}px 16px`, display: 'flex', flexDirection: 'column', gap, background: bg }}>{children}</div>
);
const H = ({ children, more }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
    <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 18, color: K.navy }}>{children}</span>
    {more && <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 14, color: K.blue700 }}>{more}</span>}
  </div>
);
const C = id => COURSES.find(c => c.id === id);

function ScreenLogin() {
  return (
    <>
      <AppBar back title="" />
      <Scroll gap={18} pad={20}>
        <img src={IL + 'illo-heart.svg'} alt="" style={{ width: 132, height: 132, alignSelf: 'center', marginTop: 8 }} />
        <div>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 28, color: K.navy, lineHeight: 1.15 }}>Masuk ke <span style={{ color: K.teal }}>Kidomido</span></div>
          <div style={{ fontFamily: K.body, fontSize: 15, color: K.fg2, marginTop: 8, lineHeight: 1.5 }}>Kami kirim kode 6 digit ke WhatsApp Bunda. Tanpa password.</div>
        </div>
        <Field label="Nomor WhatsApp" prefix="+62" value="812 3456 7890" />
        <div>
          <span style={{ display: 'block', fontFamily: K.display, fontWeight: 600, fontSize: 14, color: K.navy, marginBottom: 6 }}>Kode verifikasi</span>
          <OTP />
          <div style={{ fontFamily: K.body, fontSize: 13, color: K.fg3, marginTop: 10 }}>Kirim ulang dalam <b style={{ color: K.navy }}>0:42</b></div>
        </div>
        <div style={{ flex: 1 }} />
        <MButton block>Masuk</MButton>
        <div style={{ textAlign: 'center', fontFamily: K.body, fontSize: 12, color: K.fg3, lineHeight: 1.5 }}>Dengan masuk, Bunda setuju dengan Syarat & Kebijakan Privasi.</div>
      </Scroll>
    </>
  );
}

function ScreenHome() {
  const g = C('gtm');
  return (
    <>
      <AppBar title="" actions={[{ name: 'search', label: 'Cari' }, { name: 'bell', label: 'Notifikasi', badge: true }]} />
      <Scroll>
        <div>
          <div style={{ fontFamily: K.body, fontSize: 14, color: K.fg2 }}>Selamat pagi,</div>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 26, color: K.navy, lineHeight: 1.15 }}>Bunda Rina</div>
        </div>
        <div style={{ background: '#fff', borderRadius: 20, padding: 14, boxShadow: '0 2px 8px rgba(26,39,68,.07)' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: 14, background: g.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><img src={IL + 'illo-bowl.svg'} alt="" style={{ width: 62 }} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 12, letterSpacing: '.1em', color: K.teal700 }}>LANJUTKAN BELAJAR</div>
              <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 16, color: K.navy, lineHeight: 1.2, marginTop: 2 }}>Modul 4 · Feeding Rules</div>
              <div style={{ fontFamily: K.body, fontSize: 12.5, color: K.fg3 }}>Kelas Anti-GTM · sisa 8 menit</div>
            </div>
            <Ring pct={72} size={52} c={K.teal} />
          </div>
          <MButton block size="md" icon="play" style={{ marginTop: 12 }}>Lanjut tonton</MButton>
        </div>
        <InstallCard />
        <H more="Lihat semua">Kelas sesuai usia si kecil</H>
        <div style={{ display: 'flex', gap: 8, margin: '-6px -16px 0', padding: '0 16px', overflow: 'hidden' }}>{AGES.map((a, i) => <Chip key={a} on={i === 2}>{a}</Chip>)}</div>
        <div style={{ display: 'flex', gap: 12, margin: '0 -16px', padding: '0 16px 4px', overflow: 'hidden' }}>
          <CourseCard c={C('sleep')} layout="tile" /><CourseCard c={C('emosi')} layout="tile" /><CourseCard c={C('fonik')} layout="tile" />
        </div>
      </Scroll>
      <BottomNav active={0} />
    </>
  );
}

function ScreenExplore() {
  return (
    <>
      <AppBar title="Jelajah kelas" large actions={[{ name: 'sliders-horizontal', label: 'Filter' }]} />
      <Scroll gap={12}>
        <SearchBar />
        <div style={{ display: 'flex', gap: 8, margin: '0 -16px', padding: '0 16px', overflow: 'hidden' }}>
          <Chip on>Semua</Chip><Chip icon="utensils">Makan</Chip><Chip icon="moon">Tidur</Chip><Chip icon="message-circle">Bicara</Chip><Chip icon="heart">Emosi</Chip>
        </div>
        <div style={{ fontFamily: K.body, fontSize: 13, color: K.fg3 }}>8 kelas · 6 tersedia, 2 segera hadir</div>
        {['gtm', 'sleep', 'monte', 'stim', 'potty', 'calis'].map(id => <CourseCard key={id} c={C(id)} owned={id === 'gtm'} />)}
      </Scroll>
      <BottomNav active={1} />
    </>
  );
}

function ScreenDetail({ dim }) {
  const c = C('sleep');
  const mods = [['Kenali pola tidur 0–3 tahun', '6 video'], ['Rutinitas sebelum tidur', '7 video'], ['Bangun malam & menyusui', '8 video']];
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 330, background: c.tint }} />
      <AppBar back title="" transparent actions={[{ name: 'share-2', label: 'Bagikan' }, { name: 'heart', label: 'Simpan' }]} />
      <Scroll gap={14}>
        <img src={IL + 'illo-moon.svg'} alt="" style={{ width: 190, height: 190, alignSelf: 'center', position: 'relative', marginTop: -6 }} />
        <div style={{ background: '#fff', borderRadius: 24, padding: 18, margin: '0 -16px', position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 6 }}><Badge tone="blue">Usia {c.age}</Badge><Badge tone="yellow">Hemat 50%</Badge></div>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 26, color: K.navy, lineHeight: 1.12 }}>Kelas {c.title}</div>
          <div style={{ fontFamily: K.body, fontSize: 14.5, color: K.fg2, lineHeight: 1.5 }}>Bantu si kecil <b style={{ color: K.blue700 }}>tidur nyenyak</b> dan bunda <b style={{ color: K.teal700 }}>ikut istirahat</b> — metode lembut, tanpa membiarkan menangis lama.</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[['star', c.rating, 'rating'], ['play-circle', c.vid, 'video'], ['users', c.buyers, 'bunda']].map(([ic, v, l]) => (
              <div key={l} style={{ flex: 1, background: K.surfaceAlt, borderRadius: 14, padding: '10px 8px', textAlign: 'center' }}>
                <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 17, color: K.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><Icon name={ic} size={15} color={K.blue} />{v}</div>
                <div style={{ fontFamily: K.body, fontSize: 11.5, color: K.fg3 }}>{l}</div>
              </div>
            ))}
          </div>
          <H>Isi kelas · {c.mod} modul</H>
          {mods.map(([t, d], i) => (
            <div key={t} style={{ minHeight: 48, display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid ' + K.border }}>
              <span style={{ fontFamily: K.display, fontWeight: 700, color: K.blue, width: 20 }}>{i + 1}</span>
              <span style={{ flex: 1, fontFamily: K.display, fontWeight: 600, fontSize: 14.5, color: K.navy }}>{t}</span>
              <span style={{ fontFamily: K.body, fontSize: 12, color: K.fg3 }}>{d}</span><Icon name="chevron-down" size={18} color={K.fg3} />
            </div>
          ))}
        </div>
      </Scroll>
      <StickyCTA price={c.price} was={c.was} note="Akses seumur hidup" />
      {dim && <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,26,48,.5)', zIndex: 30 }} />}
    </>
  );
}

function ScreenCheckout() {
  const pays = [['qr-code', 'QRIS', 'Semua e-wallet & m-banking', true], ['wallet', 'GoPay / OVO / DANA', null], ['landmark', 'Transfer Virtual Account', 'BCA, Mandiri, BRI, BNI']];
  return (
    <>
      <ScreenDetail dim />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 35 }}>
        <Sheet title="Pembayaran">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', background: K.blue100, borderRadius: 16, padding: 10 }}>
            <img src={IL + 'illo-moon.svg'} alt="" style={{ width: 52 }} />
            <div style={{ flex: 1 }}><div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 15, color: K.navy }}>Kelas Sleep Training</div><div style={{ fontFamily: K.body, fontSize: 12, color: K.fg2 }}>6 modul · akses seumur hidup</div></div>
          </div>
          <div style={{ display: 'grid', gap: 8, margin: '14px 0' }}>
            {pays.map(([ic, t, s, on]) => (
              <div key={t} style={{ minHeight: 56, borderRadius: 14, border: '1.5px solid ' + (on ? K.teal : K.border), background: on ? '#F3FCF8' : '#fff', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px' }}>
                <Icon name={ic} size={20} color={K.navy} />
                <span style={{ flex: 1 }}><span style={{ display: 'block', fontFamily: K.display, fontWeight: 600, fontSize: 14.5, color: K.navy }}>{t}</span>{s && <span style={{ display: 'block', fontFamily: K.body, fontSize: 11.5, color: K.fg3 }}>{s}</span>}</span>
                <span style={{ width: 22, height: 22, borderRadius: 11, border: on ? '7px solid ' + K.teal : '2px solid #C9CDD6', boxSizing: 'border-box' }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: K.body, fontSize: 14, color: K.fg2, marginBottom: 4 }}><span>Harga kelas</span><span style={{ textDecoration: 'line-through' }}>{rp(298)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: K.body, fontSize: 14, color: K.teal700, marginBottom: 10 }}><span>Diskon peluncuran</span><span>−{rp(149)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}><span style={{ fontFamily: K.display, fontWeight: 600, color: K.navy }}>Total</span><span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 24, color: K.navy }}>Rp149.000</span></div>
          <MButton block icon="lock">Bayar Rp149.000</MButton>
        </Sheet>
      </div>
    </>
  );
}

function ScreenLesson() {
  return (
    <>
      <div style={{ background: K.navy, margin: '-47px 0 0', paddingTop: 47 }}>
        <AppBar back title="Kelas Anti-GTM" transparent onDark actions={[{ name: 'more-vertical', label: 'Lainnya' }]} />
        <div style={{ height: 212, background: '#0F1A30', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={IL + 'illo-bowl.svg'} alt="" style={{ width: 150, opacity: .9 }} />
          <span style={{ position: 'absolute', width: 64, height: 64, borderRadius: 32, background: 'rgba(255,255,255,.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: K.teal }}><Icon name="pause" size={28} /></span>
          <div style={{ position: 'absolute', left: 14, right: 14, bottom: 12, display: 'flex', alignItems: 'center', gap: 10, fontFamily: K.body, fontSize: 12, color: '#fff' }}>
            <span>04:12</span><div style={{ flex: 1 }}><Progress pct={46} c={K.yellow} h={5} /></div><span>09:05</span><Icon name="maximize" size={16} />
          </div>
        </div>
      </div>
      <Scroll gap={12}>
        <div style={{ marginTop: 8 }}>
          <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 12, letterSpacing: '.1em', color: K.teal700 }}>MODUL 4 · VIDEO 3 DARI 9</div>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 21, color: K.navy, lineHeight: 1.2, marginTop: 2 }}>Aturan makan 30 menit</div>
        </div>
        <Tabs items={['Materi', 'Catatan', 'Unduhan']} />
        <LessonRow n={1} title="Kenapa si kecil menolak makan" dur="6 mnt" state="done" />
        <LessonRow n={2} title="Jadwal makan & camilan" dur="8 mnt" state="done" />
        <LessonRow n={3} title="Aturan makan 30 menit" dur="9 mnt" state="play" />
        <LessonRow n={4} title="Porsi kecil, boleh tambah" dur="7 mnt" state="open" />
        <LessonRow n={5} title="Kuis: cek pemahaman Bunda" dur="5 soal" state="lock" />
      </Scroll>
      <div style={{ flex: 'none', padding: '10px 16px 34px', background: '#fff', borderTop: '1px solid ' + K.border, display: 'flex', gap: 10 }}>
        <MButton variant="secondary" size="lg" icon="notebook-pen" style={{ padding: '0 16px' }}>Catat</MButton>
        <MButton block icon="check">Tandai selesai</MButton>
      </div>
    </>
  );
}

function ScreenMine() {
  const mine = [['gtm', 72], ['sleep', 18]];
  return (
    <>
      <OfflineBanner />
      <AppBar title="Kelasku" large actions={[{ name: 'download', label: 'Unduhan' }]} />
      <Scroll gap={12}>
        <Tabs items={['Sedang belajar', 'Selesai']} />
        {mine.map(([id, p]) => { const c = C(id); return (
          <div key={id} style={{ background: '#fff', borderRadius: 18, padding: 14, boxShadow: '0 2px 8px rgba(26,39,68,.07)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: 14, background: c.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><img src={IL + 'illo-' + c.illo + '.svg'} alt="" style={{ width: 58 }} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 15.5, color: K.navy }}>Kelas {c.title}</div>
                <div style={{ fontFamily: K.body, fontSize: 12.5, color: K.fg3, display: 'flex', alignItems: 'center', gap: 5 }}><Icon name="check-circle-2" size={13} color={K.teal} /> {id === 'gtm' ? '3 video tersimpan offline' : 'Perlu internet'}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}><div style={{ flex: 1 }}><Progress pct={p} c={c.c} /></div><span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 13, color: K.navy }}>{p}%</span></div>
          </div>
        ); })}
        <div style={{ background: K.teal100, borderRadius: 18, padding: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
          <img src={IL + 'illo-star.svg'} alt="" style={{ width: 58 }} />
          <div style={{ flex: 1 }}><div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 15, color: K.navy }}>Streak 12 hari!</div><div style={{ fontFamily: K.body, fontSize: 12.5, color: K.fg2 }}>Sedikit tiap hari, lama-lama jadi bukit.</div></div>
        </div>
        <H more="Jelajah">Mungkin Bunda suka</H>
        <CourseCard c={C('emosi')} />
      </Scroll>
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 104, zIndex: 25 }}><Toast text="Modul 3 tersimpan untuk ditonton offline" action="Lihat" /></div>
      <BottomNav active={2} />
    </>
  );
}

function ScreenJournal() {
  return (
    <>
      <AppBar title="Jurnal makan" large actions={[{ name: 'calendar-days', label: 'Kalender' }]} />
      <Scroll gap={14}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d, i) => (
            <div key={d} style={{ flex: 1, height: 64, borderRadius: 14, background: i === 3 ? K.navy : '#fff', color: i === 3 ? '#fff' : K.navy, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, boxShadow: '0 1px 4px rgba(26,39,68,.06)' }}>
              <span style={{ fontFamily: K.body, fontSize: 11, opacity: .7 }}>{d}</span><span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 17 }}>{8 + i}</span>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: i < 3 ? K.teal : i === 3 ? K.yellow : 'transparent' }} />
            </div>
          ))}
        </div>
        <div style={{ background: '#fff', borderRadius: 20, padding: '20px 12px' }}>
          <EmptyState illo="journal" title="Belum ada catatan hari ini" text="Catat menu, porsi, dan suasana makan — 1 menit saja, Bun." cta="Catat makan siang" />
        </div>
        <H>Pengingat</H>
        <div style={{ background: '#fff', borderRadius: 18, padding: '4px 14px' }}>
          <ListItem icon="sunrise" tint={K.yellow100} c="#9A7406" title="Sarapan" sub="07.00" right={<Toggle on />} />
          <ListItem icon="sun" tint={K.teal100} c={K.teal700} title="Makan siang" sub="12.00" right={<Toggle on />} />
          <ListItem icon="moon" tint={K.blue100} c={K.blue700} title="Makan malam" sub="18.00" right={<Toggle />} />
        </div>
      </Scroll>
      <BottomNav active={3} />
    </>
  );
}

Object.assign(window, { ScreenLogin, ScreenHome, ScreenExplore, ScreenDetail, ScreenCheckout, ScreenLesson, ScreenMine, ScreenJournal });
