// Page script for components.html (compiled to components.app.js)
const Box = ({ lab, children, spec, stage = true, style }) => (
  <div className="box" style={style}>
    <div className="lab">{lab}</div>
    {stage ? <div className="stage">{children}</div> : children}
    {spec && <div className="spec" dangerouslySetInnerHTML={{ __html: spec }} />}
  </div>
);
const Mini = ({ children, bg = K.bg }) => (
  <div style={{ width: 236, height: 300, borderRadius: 30, border: '7px solid #0F1A30', background: bg, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column', flex: 'none' }}>{children}</div>
);
const Verdict = ({ ok, children }) => (
  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginTop: 12, fontFamily: K.body, fontSize: 13, lineHeight: 1.45, color: K.navy }}>
    <span style={{ flex: 'none', width: 22, height: 22, borderRadius: 11, background: ok ? K.teal100 : '#FDE8E7', color: ok ? K.teal700 : '#B82C24', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ok ? 'check' : 'x'} size={14} strokeWidth={3} /></span>
    <span>{children}</span>
  </div>
);
const Pair = ({ title, doV, doT, dontV, dontT }) => (
  <div className="box">
    <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 17, color: K.navy, marginBottom: 14 }}>{title}</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <div><div style={{ border: '2px solid ' + K.teal, borderRadius: 18, padding: 12, display: 'flex', justifyContent: 'center', background: '#F3FCF8' }}>{doV}</div><Verdict ok>{doT}</Verdict></div>
      <div><div style={{ border: '2px solid #D93B3B', borderRadius: 18, padding: 12, display: 'flex', justifyContent: 'center', background: '#FFF6F5' }}>{dontV}</div><Verdict>{dontT}</Verdict></div>
    </div>
  </div>
);
const bar = (w, h = 8, c = '#E7E5DD', r = 4) => <div style={{ width: w, height: h, borderRadius: r, background: c, flex: 'none' }} />;
const sg = COURSES.find(c => c.id === 'sleep');

function DoDont() {
  const tinyIcons = ['home','search','heart','share-2','bell','user','settings'];
  return (
    <div className="grid g2">
      <Pair title="Target sentuh"
        doV={<Mini><div style={{ padding: '22px 10px', display: 'flex', justifyContent: 'space-between' }}><IconBtn name="chevron-left" bg={K.surfaceAlt} /><div style={{ display: 'flex', gap: 4 }}><IconBtn name="share-2" bg={K.surfaceAlt} /><IconBtn name="heart" bg={K.surfaceAlt} /></div></div><div style={{ padding: '0 14px', display: 'grid', gap: 10 }}>{bar('80%', 14, K.navy)}{bar('100%')}{bar('70%')}</div></Mini>}
        doT={<>Semua tombol minimal <b>44×44px</b> (ideal 48) dengan jarak ≥ 8px. Ikon 22px di tengah area sentuh.</>}
        dontV={<Mini><div style={{ padding: '24px 10px', display: 'flex', gap: 2, justifyContent: 'center' }}>{tinyIcons.map(n => <span key={n} style={{ width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', color: K.navy }}><Icon name={n} size={15} /></span>)}</div><div style={{ padding: '0 14px', display: 'grid', gap: 10 }}>{bar('80%', 14, K.navy)}{bar('100%')}{bar('70%')}</div></Mini>}
        dontT={<>Ikon kecil 26px berdempetan — jempol Bunda (sambil gendong) pasti salah pencet.</>} />
      <Pair title="Satu aksi utama, di zona jempol"
        doV={<Mini><div style={{ flex: 1, background: sg.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src={IL + 'illo-moon.svg'} style={{ width: 110 }} /></div><div style={{ padding: 12, display: 'grid', gap: 8 }}>{bar('70%', 12, K.navy)}{bar('100%')}</div><div style={{ background: '#fff', padding: '10px 10px 14px', display: 'flex', gap: 8, alignItems: 'center', borderTop: '1px solid ' + K.border }}><b style={{ fontFamily: K.display, color: K.navy }}>Rp149rb</b><MButton block size="md">Beli kelas</MButton></div></Mini>}
        doT={<>Sticky CTA di bawah: harga + <b>satu</b> tombol teal. Pola yang sama dipakai untuk landing page iklan Meta.</>}
        dontV={<Mini><div style={{ padding: 10, display: 'flex', gap: 6 }}><MButton size="sm" style={{ flex: 1, padding: 0 }}>Beli</MButton><MButton size="sm" variant="promo" style={{ flex: 1, padding: 0 }}>Promo!</MButton><MButton size="sm" variant="navy" style={{ flex: 1, padding: 0 }}>Daftar</MButton></div><div style={{ flex: 1, background: sg.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src={IL + 'illo-moon.svg'} style={{ width: 110 }} /></div><div style={{ padding: 12, display: 'grid', gap: 8 }}>{bar('70%', 12, K.navy)}{bar('100%')}</div></Mini>}
        dontT={<>Tiga CTA bersaing di atas layar, jauh dari jempol. Bunda bingung harus tekan yang mana.</>} />
      <Pair title="Navigasi bawah"
        doV={<Mini><div style={{ flex: 1 }} /><div style={{ transform: 'scale(.569)', transformOrigin: "bottom left", width: 390, marginBottom: -38, zoom: 1 }}><BottomNav active={0} /></div></Mini>}
        doT={<>Maksimal <b>5 tab</b>, selalu ikon + label, tab aktif ditandai pill teal. Tinggi 64px + safe area.</>}
        dontV={<Mini><div style={{ flex: 1 }} /><div style={{ display: 'flex', justifyContent: 'space-around', padding: '10px 4px 16px', background: '#fff', borderTop: '1px solid ' + K.border }}>{['home','compass','play-circle','notebook-pen','users','gift','user-round'].map((n, i) => <span key={n} style={{ color: i === 0 ? K.coral : K.fg3 }}><Icon name={n} size={18} /></span>)}</div></Mini>}
        dontT={<>7 ikon tanpa label dan warna aktif merah (warna promo). Navigasi jadi teka-teki.</>} />
      <Pair title="Form & input"
        doV={<Mini><div style={{ padding: 14, display: 'grid', gap: 12, transform: 'scale(.82)', transformOrigin: 'top left', width: 270 }}><Field label="Nomor WhatsApp" prefix="+62" value="812 3456 7890" /><Field label="Nama si kecil" placeholder="Contoh: Kenzo" state="error" help="Nama belum diisi" /><MButton block size="md">Lanjut</MButton></div></Mini>}
        doT={<>Label di atas field, teks input <b>16px</b> (mencegah auto-zoom iOS), keyboard sesuai tipe (<span className="tok">inputmode="tel"</span>), error di bawah field.</>}
        dontV={<Mini><div style={{ padding: 14, display: 'grid', gap: 8 }}>{['No. HP','Nama anak','Email','Password'].map(p => <div key={p} style={{ height: 30, borderRadius: 4, border: '1px solid #C9CDD6', fontFamily: K.body, fontSize: 11, color: '#B0B5C0', display: 'flex', alignItems: 'center', padding: '0 8px', background: '#fff' }}>{p}</div>)}<div style={{ fontFamily: K.body, fontSize: 10, color: '#D93B3B' }}>Terjadi kesalahan pada formulir.</div></div></Mini>}
        dontT={<>Placeholder jadi label, field 30px, font 11px, error umum di bawah form. Minta password padahal OTP cukup.</>} />
      <Pair title="Pilihan & konfirmasi"
        doV={<Mini><div style={{ flex: 1, background: 'rgba(15,26,48,.45)' }} /><div style={{ background: '#fff', borderRadius: '18px 18px 0 0', padding: '8px 12px 14px' }}><div style={{ width: 32, height: 4, borderRadius: 2, background: '#D5D8E0', margin: '0 auto 10px' }} /><div style={{ fontFamily: K.display, fontWeight: 600, color: K.navy, marginBottom: 8 }}>Pembayaran</div>{['QRIS','E-wallet','Virtual Account'].map((t, i) => <div key={t} style={{ height: 34, borderRadius: 10, border: '1.5px solid ' + (i ? K.border : K.teal), marginBottom: 6, fontFamily: K.display, fontWeight: 600, fontSize: 12, color: K.navy, display: 'flex', alignItems: 'center', padding: '0 10px' }}>{t}</div>)}<MButton block size="sm">Bayar</MButton></div></Mini>}
        doT={<>Bottom sheet dengan handle untuk pilihan & checkout — dekat jempol, bisa ditutup dengan swipe.</>}
        dontV={<Mini><div style={{ flex: 1, background: 'rgba(15,26,48,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 180, background: '#fff', borderRadius: 6, padding: 10, position: 'relative' }}><span style={{ position: 'absolute', top: 4, right: 6, fontSize: 10, color: K.fg3 }}>×</span><div style={{ fontFamily: K.body, fontSize: 10, color: K.navy, marginBottom: 6 }}>Pilih metode pembayaran:</div><select style={{ width: '100%', fontSize: 10 }}><option>-- pilih --</option></select><div style={{ display: 'flex', gap: 4, marginTop: 8 }}><button style={{ fontSize: 9, flex: 1 }}>Batal</button><button style={{ fontSize: 9, flex: 1 }}>OK</button></div></div></div></Mini>}
        dontT={<>Modal kecil di tengah dengan dropdown & tombol "×" mungil. Susah dijangkau dan gampang salah tutup.</>} />
      <Pair title="Offline & loading"
        doV={<Mini><div style={{ transform: 'scale(.62)', transformOrigin: 'top left', width: 380 }}><OfflineBanner /><div style={{ padding: 14, display: 'grid', gap: 10 }}><Skeleton /><Skeleton /><CourseCard c={COURSES[0]} owned /></div></div></Mini>}
        doT={<>Banner kuning lembut saat offline, konten yang sudah diunduh tetap jalan, skeleton saat memuat.</>}
        dontV={<Mini><div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#fff' }}><Icon name="frown" size={34} color="#B0B5C0" /><div style={{ fontFamily: 'monospace', fontSize: 10, color: '#8A91A3', textAlign: 'center' }}>ERR_INTERNET_DISCONNECTED<br/>Unable to load page</div><div style={{ width: 22, height: 22, border: '3px solid #ddd', borderTopColor: '#999', borderRadius: 11 }} /></div></Mini>}
        dontT={<>Layar error browser / spinner tanpa akhir. Bunda mengira kelasnya hilang.</>} />
      <Pair title="Ajakan pasang aplikasi (PWA)"
        doV={<Mini><div style={{ padding: 12, display: 'grid', gap: 10 }}>{bar('60%', 12, K.navy)}<div style={{ transform: 'scale(.62)', transformOrigin: 'top left', width: 340, height: 60 }}><InstallCard /></div>{bar('100%', 54, '#fff', 12)}{bar('100%', 54, '#fff', 12)}</div></Mini>}
        doT={<>Tawarkan pemasangan <b>setelah</b> Bunda menyelesaikan video pertama, sebagai kartu yang bisa ditutup — sekali per 14 hari.</>}
        dontV={<Mini><div style={{ flex: 1, background: 'rgba(15,26,48,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}><div style={{ background: '#fff', borderRadius: 14, padding: 14, textAlign: 'center' }}><div style={{ fontFamily: K.display, fontWeight: 700, color: K.navy, fontSize: 14 }}>INSTALL APP SEKARANG!!</div><div style={{ fontFamily: K.body, fontSize: 10, color: K.fg2, margin: '6px 0 10px' }}>Wajib install untuk lanjut</div><MButton size="sm" variant="promo" block>Install</MButton></div></div></Mini>}
        dontT={<>Pop-up pemasangan menutup layar saat kunjungan pertama, apalagi dari iklan. Bounce rate naik.</>} />
      <Pair title="Teks & ilustrasi"
        doV={<Mini><div style={{ padding: 16 }}><img src={IL + 'illo-cloud.svg'} style={{ width: 96, display: 'block', margin: '6px auto 8px' }} /><div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 19, color: K.navy, lineHeight: 1.15 }}>Tenang dulu, <span style={{ color: K.teal }}>baru bicara</span></div><div style={{ fontFamily: K.body, fontSize: 12.5, color: K.fg2, marginTop: 6, lineHeight: 1.5 }}>5 modul untuk menghadapi tantrum dengan lembut.</div></div></Mini>}
        doT={<>Ilustrasi di atas, judul ≥ 22px, body 14–15px dengan line-height 1.5. Satu kata kunci berwarna.</>}
        dontV={<Mini bg={K.coral}><div style={{ padding: 12, position: 'relative', flex: 1 }}><img src={IL + 'illo-cloud.svg'} style={{ width: 200, position: 'absolute', left: 10, top: 40, opacity: .9 }} /><div style={{ position: 'relative', fontFamily: K.body, fontSize: 10, color: '#fff', lineHeight: 1.3 }}>ANAK TANTRUM?? JANGAN PANIK BUNDA!!! Ikuti kelas kami sekarang juga sebelum terlambat, karena tantrum yang tidak ditangani bisa berbahaya bagi perkembangan anak.</div></div></Mini>}
        dontT={<>Teks kecil di atas ilustrasi, huruf kapital semua & nada menakut-nakuti. Melanggar voice Kidomido.</>} />
    </div>
  );
}

function App() {
  return (
    <div className="wrap">
      <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 14, letterSpacing: '.14em', color: K.teal700 }}>UI KIT · MOBILE-FIRST PWA</div>
      <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 44, color: K.navy, lineHeight: 1.1, margin: '6px 0 10px' }}>Komponen mobile</div>
      <p className="lead">Semua komponen dirancang untuk layar 360–430px dan dipakai satu tangan. Token mobile: <span className="tok">--tap-min 44px</span> <span className="tok">--tap-comfort 48px</span> <span className="tok">--m-gutter 16px</span> <span className="tok">--appbar-h 56px</span> <span className="tok">--navbar-h 64px</span> <span className="tok">env(safe-area-inset-bottom)</span>.</p>

      <div className="h2">Navigasi</div>
      <div className="grid g3">
        <Box lab="App bar" spec="Tinggi <b>56px</b>. Beranda: K mark + aksi. Halaman dalam: tombol kembali kiri, maks. 2 aksi kanan. Judul besar 22px untuk halaman tab.">
          <div style={{ display: 'grid', gap: 8 }}>
            <div style={{ background: K.bg, borderRadius: 12 }}><AppBar title="" actions={[{ name: 'search' }, { name: 'bell', badge: true }]} /></div>
            <div style={{ background: '#fff', borderRadius: 12 }}><AppBar back title="Kelas Sleep Training" actions={[{ name: 'share-2' }]} /></div>
            <div style={{ background: K.navy, borderRadius: 12 }}><AppBar back onDark transparent title="Modul 4" actions={[{ name: 'more-vertical' }]} /></div>
          </div>
        </Box>
        <Box lab="Bottom navigation" spec="5 tab tetap: <b>Beranda, Jelajah, Kelasku, Jurnal, Profil</b>. Ikon + label 11.5px, aktif = pill teal-100. Tinggi 64px + safe area bawah.">
          <div style={{ borderRadius: 14, overflow: 'hidden', marginTop: 70 }}><BottomNav active={2} /></div>
        </Box>
        <Box lab="Tabs / segmented" spec="Untuk 2–3 tampilan setara dalam satu halaman. Tinggi 48px. Lebih dari 3? Pakai chip yang bisa di-scroll.">
          <div style={{ display: 'grid', gap: 12 }}><Tabs items={['Materi', 'Catatan', 'Unduhan']} /><Tabs items={['Sedang belajar', 'Selesai']} active={1} /></div>
        </Box>
      </div>

      <div className="h2">Aksi</div>
      <div className="grid g3">
        <Box lab="Tombol — ukuran" spec="<b>lg 52px</b> untuk CTA utama & full-width, <b>md 44px</b> di kartu, <b>sm 36px</b> hanya untuk aksi sekunder dalam baris (area sentuh tetap ≥ 44px).">
          <div style={{ display: 'grid', gap: 10 }}><MButton block>Mulai belajar</MButton><div style={{ display: 'flex', gap: 10 }}><MButton size="md" icon="play">Lanjut tonton</MButton><MButton size="sm" variant="secondary">Silabus</MButton></div></div>
        </Box>
        <Box lab="Tombol — varian" spec="Satu <b>primary teal</b> per layar. Merah hanya untuk promo. Secondary = outline slate. Disabled tanpa bayangan.">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}><MButton size="md">Primary</MButton><MButton size="md" variant="promo">Hemat 50%</MButton><MButton size="md" variant="secondary">Secondary</MButton><MButton size="md" variant="navy">Navy</MButton><MButton size="md" variant="ghost">Nanti saja</MButton><MButton size="md" variant="disabled">Disabled</MButton></div>
        </Box>
        <Box lab="Sticky CTA (beli kelas)" spec="Selalu di bawah halaman detail kelas & landing iklan: harga coret, harga, catatan kecil, satu tombol. Padding bawah = 12px + safe area.">
          <div style={{ borderRadius: 14, overflow: 'hidden', marginTop: 20 }}><StickyCTA price={149} was={298} note="Akses seumur hidup" /></div>
        </Box>
      </div>

      <div className="h2">Input</div>
      <div className="grid g4">
        <Box lab="Field — state" spec="Tinggi 52px, teks <b>16px</b>. Focus = border teal + ring 4px. Error = crimson + pesan di bawah.">
          <div style={{ display: 'grid', gap: 12 }}><Field label="Nama Bunda" placeholder="Contoh: Rina" /><Field label="Nomor WhatsApp" prefix="+62" value="812 34" state="focus" /><Field label="Usia si kecil" value="" placeholder="Pilih usia" state="error" help="Usia wajib diisi" icon="baby" /></div>
        </Box>
        <Box lab="OTP & pencarian" spec="Login via OTP WhatsApp 6 digit — tanpa password. Kotak 56px, <span class='tok'>autocomplete=&quot;one-time-code&quot;</span>.">
          <div style={{ display: 'grid', gap: 14 }}><OTP /><SearchBar /></div>
        </Box>
        <Box lab="Chip filter" spec="Tinggi 36px (area sentuh 44px). Satu baris, bisa di-scroll horizontal. Aktif = navy.">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{AGES.map((a, i) => <Chip key={a} on={i === 1}>{a}</Chip>)}<Chip icon="moon">Tidur</Chip><Chip icon="utensils">Makan</Chip></div>
        </Box>
        <Box lab="Toggle & checkbox" spec="Toggle untuk setelan yang langsung berlaku (pengingat). Checkbox untuk daftar tugas. Seluruh baris bisa diketuk.">
          <div style={{ display: 'grid', gap: 4 }}>
            <ListItem title="Pengingat belajar" sub="Setiap hari 20.00" right={<Toggle on />} />
            <ListItem title="Notifikasi promo" right={<Toggle />} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44 }}><Check on /><span style={{ fontFamily: K.body, fontSize: 14, color: K.navy }}>Tonton modul 4</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44 }}><Check /><span style={{ fontFamily: K.body, fontSize: 14, color: K.navy }}>Isi jurnal makan</span></div>
          </div>
        </Box>
      </div>

      <div className="h2">Konten</div>
      <div className="grid g3">
        <Box lab="Kartu kelas — baris" spec="Untuk daftar katalog. Ilustrasi kelas di kotak tint, badge usia, rating · modul · harga. Kelas belum rilis: badge <b>Segera hadir</b> + tombol lonceng.">
          <div style={{ display: 'grid', gap: 10 }}><CourseCard c={COURSES[1]} /><CourseCard c={COURSES[0]} owned /><CourseCard c={COURSES[6]} /></div>
        </Box>
        <Box lab="Kartu kelas — tile" spec="Untuk carousel horizontal di Beranda. Lebar 168px, 2,2 kartu terlihat agar Bunda tahu bisa di-scroll.">
          <div style={{ display: 'flex', gap: 12, overflow: 'hidden' }}><CourseCard c={COURSES[2]} layout="tile" /><CourseCard c={COURSES[3]} layout="tile" /></div>
        </Box>
        <Box lab="Baris materi — state" spec="<b>Selesai</b> teal · <b>sedang ditonton</b> kuning + latar tint · <b>terbuka</b> + tombol unduh · <b>terkunci</b> abu-abu.">
          <div style={{ display: 'grid' }}><LessonRow n={1} title="Kenali pola tidur" dur="6 mnt" state="done" /><LessonRow n={2} title="Rutinitas sebelum tidur" dur="9 mnt" state="play" /><LessonRow n={3} title="Bangun malam" dur="7 mnt" state="open" /><LessonRow n={4} title="Kuis akhir" dur="5 soal" state="lock" /></div>
        </Box>
        <Box lab="Badge" spec="Tinggi 24px, Fredoka 12px. Slate = usia/info, kuning = promo/segera, teal = status positif, merah = peringatan.">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}><Badge tone="blue">Usia 0–3 thn</Badge><Badge tone="yellow">Hemat 50%</Badge><Badge tone="yellow">Segera hadir</Badge><Badge>Dimiliki</Badge><Badge tone="coral">Baru</Badge><Badge tone="navy">6–24 bln</Badge><Badge tone="red">Red flag</Badge></div>
        </Box>
        <Box lab="Progres" spec="Bar 8px untuk kelas, ring untuk ringkasan. Warna mengikuti warna kelas.">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Ring pct={72} c={K.coral} /><Ring pct={18} c={K.blue} /><div style={{ flex: 1, display: 'grid', gap: 10 }}><Progress pct={72} c={K.coral} /><Progress pct={18} c={K.blue} /><Progress pct={100} /></div></div>
        </Box>
        <Box lab="List item" spec="Minimal 56px. Chip ikon 40px dengan tint, judul + sub, chevron atau kontrol di kanan.">
          <div><ListItem icon="download" tint={K.blue100} c={K.blue700} title="Unduhan" sub="3 video · 412 MB" /><ListItem icon="receipt" tint={K.coral100} c={K.coral700} title="Riwayat pembelian" /><ListItem icon="life-buoy" tint={K.teal100} c={K.teal700} title="Bantuan via WhatsApp" /></div>
        </Box>
      </div>

      <div className="h2">Umpan balik & PWA</div>
      <div className="grid g3">
        <Box lab="Toast / snackbar" spec="Muncul di atas bottom nav, hilang 4 detik. Maksimal 1 aksi. Merah hanya untuk kegagalan.">
          <div style={{ display: 'grid', gap: 10 }}><Toast /><Toast text="Pembayaran gagal, coba lagi" icon="alert-circle" tone="red" action="Ulangi" /></div>
        </Box>
        <Box lab="Offline banner" spec="Muncul di bawah status bar saat <span class='tok'>navigator.onLine</span> false. Video yang diunduh tetap bisa diputar (service worker cache).">
          <div style={{ borderRadius: 12, overflow: 'hidden' }}><OfflineBanner /></div>
        </Box>
        <Box lab="Install prompt" spec="Kartu navy di Beranda, muncul setelah video pertama selesai (event <span class='tok'>beforeinstallprompt</span>). iOS: tampilkan panduan Share → Add to Home Screen.">
          <InstallCard />
        </Box>
        <Box lab="Skeleton" spec="Bentuk sama dengan konten akhir. Jangan spinner untuk daftar.">
          <div style={{ display: 'grid', gap: 10 }}><Skeleton /><Skeleton /></div>
        </Box>
        <Box lab="Empty state" spec="Ilustrasi spot + judul + 1 kalimat + 1 CTA. Nada menyemangati, bukan menyalahkan.">
          <EmptyState illo="sprout" title="Belum ada kelas" text="Mulai dari kelas yang paling dibutuhkan si kecil sekarang." cta="Jelajah kelas" />
        </Box>
        <Box lab="Bottom sheet" spec="Untuk pilihan, filter & checkout. Sudut atas 24px, handle 40×5, tombol tutup 44px. Latar diredupkan navy 50%.">
          <div style={{ background: 'rgba(15,26,48,.45)', borderRadius: 14, paddingTop: 30, overflow: 'hidden' }}><Sheet title="Urutkan"><ListItem title="Paling populer" right={<Check on />} /><ListItem title="Harga terendah" right={<Check />} /></Sheet></div>
        </Box>
      </div>

      <div className="h2">Do &amp; Don't — mobile</div>
      <p className="lead">Delapan aturan yang paling sering dilanggar di layar HP. Kiri = benar, kanan = salah.</p>
      <DoDont />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
