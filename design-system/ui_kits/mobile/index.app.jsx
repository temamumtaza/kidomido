// Page script for index.html (compiled to index.app.js)
function App() {
  return (
    <div className="wrap">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', maxWidth: 1720, margin: '0 auto' }}>
        <div>
          <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 14, letterSpacing: '.14em', color: K.teal700 }}>UI KIT · MOBILE-FIRST PWA</div>
          <div style={{ fontFamily: K.display, fontWeight: 700, fontSize: 44, color: K.navy, lineHeight: 1.1, marginTop: 6 }}>Kidomido — aplikasi belajar Bunda</div>
        </div>
        <div style={{ fontFamily: K.body, fontSize: 15, color: K.fg2, maxWidth: 520, textAlign: 'right', lineHeight: 1.5 }}>Satu kelas = satu produk. Halaman detail kelas juga jadi pola landing page iklan Meta. Desain 390×844, aman untuk 360–430px.</div>
      </div>
      <div className="row">
        <Phone label="01 · Masuk (OTP WhatsApp)"><ScreenLogin /></Phone>
        <Phone label="02 · Beranda"><ScreenHome /></Phone>
        <Phone label="03 · Jelajah kelas"><ScreenExplore /></Phone>
        <Phone label="04 · Detail kelas"><ScreenDetail /></Phone>
      </div>
      <div className="row">
        <Phone label="05 · Checkout (bottom sheet)"><ScreenCheckout /></Phone>
        <Phone label="06 · Pemutar materi" statusDark><ScreenLesson /></Phone>
        <Phone label="07 · Kelasku (offline)"><ScreenMine /></Phone>
        <Phone label="08 · Jurnal (empty state)"><ScreenJournal /></Phone>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
