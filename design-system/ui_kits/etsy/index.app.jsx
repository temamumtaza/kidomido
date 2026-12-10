// Page script for index.html (compiled to index.app.js)
const { useEffect } = React;

function SectionLabel({ children, sub, accent = K.teal }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, margin: '44px 0 20px' }}>
      <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 14, letterSpacing: '.12em', textTransform: 'uppercase', color: accent }}>{children}</span>
      {sub && <span style={{ fontFamily: K.body, fontSize: 13.5, color: K.fg3 }}>{sub}</span>}
    </div>
  );
}

// Scale any native-sized canvas into a fixed display box.
function Frame({ w, h, dispW, label, dims, children, radius = 16 }) {
  const k = dispW / w;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ width: dispW, height: h * k, borderRadius: radius, overflow: 'hidden', boxShadow: '0 18px 44px rgba(26,39,68,.14)', flex: 'none', border: `1px solid ${K.border}` }}>
        <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: 'top left' }}>{children}</div>
      </div>
      {label && (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 15, color: K.navy }}>{label}</span>
          <span style={{ fontFamily: K.body, fontSize: 12.5, color: K.fg3 }}>{dims}</span>
        </div>
      )}
    </div>
  );
}

const navBtn = { width: 48, height: 48, borderRadius: 12, border: `1px solid ${K.border}`, background: '#fff', color: K.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flex: 'none' };

// 4:3 listing-gallery viewer — big stage, arrows/dots, numbered filmstrip.
function ListingViewer() {
  const count = window.LISTING_COUNT;
  const labels = window.LISTING_LABELS;
  const [slide, setSlide] = React.useState(0);
  const go = d => setSlide(s => (s + d + count) % count);
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [slide]);
  const stageW = 720, k = stageW / 2000;
  return (
    <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ width: stageW, height: 1500 * k, borderRadius: 20, overflow: 'hidden', boxShadow: '0 24px 56px rgba(26,39,68,.18)', border: `1px solid ${K.border}` }}>
          <div style={{ width: 2000, height: 1500, transform: `scale(${k})`, transformOrigin: 'top left' }}>
            <ListingSlide index={slide} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={() => go(-1)} style={navBtn}><Icon name="chevron-left" size={24} /></button>
          <div style={{ display: 'flex', gap: 8, flex: 1, justifyContent: 'center' }}>
            {Array.from({ length: count }).map((_, i) => (
              <span key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 28 : 10, height: 10, borderRadius: 999, background: i === slide ? K.teal : K.border, cursor: 'pointer', transition: 'all .2s ease' }} />
            ))}
          </div>
          <button onClick={() => go(1)} style={navBtn}><Icon name="chevron-right" size={24} /></button>
        </div>
        <div style={{ textAlign: 'center', fontFamily: K.display, fontWeight: 600, fontSize: 16, color: K.navy }}>
          {slide + 1} / {count} · {labels[slide]}
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 300, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 168px)', gap: 14, alignContent: 'flex-start' }}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} onClick={() => setSlide(i)} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ width: 168, height: 126, borderRadius: 10, overflow: 'hidden', boxShadow: i === slide ? `0 0 0 3px ${K.teal}` : '0 4px 14px rgba(26,39,68,.1)' }}>
              <div style={{ width: 2000, height: 1500, transform: `scale(${168 / 2000})`, transformOrigin: 'top left' }}>
                <ListingSlide index={i} />
              </div>
            </div>
            <span style={{ fontFamily: K.body, fontSize: 11.5, color: i === slide ? K.navy : K.fg3, fontWeight: i === slide ? 600 : 400 }}>{i + 1}. {labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 32px 80px' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6 }}>
        <img src="../../assets/logo-icon.png" alt="" style={{ width: 52, height: 52 }} />
        <div>
          <h1 style={{ fontFamily: K.display, fontWeight: 700, fontSize: 30, color: K.navy, margin: 0 }}>Etsy Marketing Kit</h1>
          <div style={{ fontFamily: K.body, fontSize: 15, color: K.fg2, marginTop: 2 }}>Everything you need to sell Kidomido classes &amp; printables on Etsy-style digital marketplaces — listing gallery, shop branding, sale badges &amp; review insert.</div>
        </div>
      </header>

      <SectionLabel sub="9 images · 2000×1500 (4:3) · swipe through like a buyer would">Listing gallery</SectionLabel>
      <ListingViewer />

      <SectionLabel accent={K.blue} sub="Cover banner &amp; shop icon for your storefront">Shop branding</SectionLabel>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <Frame w={1600} h={400} dispW={760} label="Shop cover banner" dims="1600×400" radius={14}><ShopBanner /></Frame>
        <Frame w={500} h={500} dispW={200} label="Shop icon" dims="500×500" radius={999}><ShopIcon /></Frame>
      </div>

      <SectionLabel accent={K.coral} sub="Drop onto thumbnails &amp; promo graphics — re-theme the colours per campaign">Sale badges &amp; stickers</SectionLabel>
      <Frame w={1600} h={540} dispW={900} label="Badge set" dims="rosette · starburst · ribbon · pill" radius={16}><SaleBadges /></Frame>

      <SectionLabel accent={K.yellow700} sub="Goes inside the download — turns buyers into 5-star reviews">Thank-you / review insert</SectionLabel>
      <Frame w={1240} h={1754} dispW={420} label="Thank-you card (A4)" dims="1240×1754 · printable PDF page" radius={14}><ThankYouCard /></Frame>

      <SectionLabel accent={K.teal} sub="Cross-sell the rest of the shop at the end of a listing">You may also like</SectionLabel>
      <Frame w={2000} h={1500} dispW={760} label="Cross-sell image" dims="2000×1500" radius={16}><CrossSell /></Frame>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
