// Page script for index.html (compiled to index.app.js)
const { useEffect } = React;

// Scales a native-sized post down to a display width.
function PostFrame({ w, h, dispW, label, dims, children }) {
  const k = dispW / w;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ width: dispW, height: h * k, borderRadius: 18, overflow: 'hidden', boxShadow: '0 18px 44px rgba(26,39,68,.14)', flex: 'none' }}>
        <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: 'top left' }}>{children}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 15, color: K.navy }}>{label}</span>
        <span style={{ fontFamily: K.body, fontSize: 12.5, color: K.fg3 }}>{dims}</span>
      </div>
    </div>
  );
}

const navBtn = { width: 44, height: 44, borderRadius: 12, border: `1px solid ${K.border}`, background: '#fff', color: K.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flex: 'none' };

// Reusable carousel viewer: big stage + arrows/dots + filmstrip thumbnails.
function CarouselViewer({ render, count, accent }) {
  const [slide, setSlide] = React.useState(0);
  const go = d => setSlide(s => (s + d + count) % count);
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [slide]);
  return (
    <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ width: 460, height: 460, borderRadius: 22, overflow: 'hidden', boxShadow: '0 22px 50px rgba(26,39,68,.16)' }}>
          <div style={{ width: 1080, height: 1080, transform: `scale(${460 / 1080})`, transformOrigin: 'top left' }}>
            {render(slide)}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={() => go(-1)} style={navBtn}><Icon name="chevron-left" size={22} /></button>
          <div style={{ display: 'flex', gap: 8, flex: 1, justifyContent: 'center' }}>
            {Array.from({ length: count }).map((_, i) => (
              <span key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 26 : 10, height: 10, borderRadius: 999, background: i === slide ? accent : K.border, cursor: 'pointer', transition: 'all .2s ease' }} />
            ))}
          </div>
          <button onClick={() => go(1)} style={navBtn}><Icon name="chevron-right" size={22} /></button>
        </div>
        <div style={{ fontFamily: K.body, fontSize: 13, color: K.fg3, textAlign: 'center' }}>Tap the dots or arrows — swipeable {count}-slide sequence</div>
      </div>
      <div style={{ flex: 1, minWidth: 320, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 156px)', gap: 14 }}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} onClick={() => setSlide(i)} style={{ cursor: 'pointer', width: 156, height: 156, borderRadius: 12, overflow: 'hidden', boxShadow: i === slide ? `0 0 0 3px ${accent}` : '0 4px 14px rgba(26,39,68,.1)' }}>
            <div style={{ width: 1080, height: 1080, transform: `scale(${156 / 1080})`, transformOrigin: 'top left' }}>
              {render(i)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div style={{ maxWidth: 1240, margin: '0 auto', padding: '40px 32px 64px' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
        <img src="../../assets/logo-mark.svg" alt="" style={{ width: 52, height: 52 }} />
        <div>
          <h1 style={{ fontFamily: K.display, fontWeight: 700, fontSize: 30, color: K.navy, margin: 0 }}>Social Media Post Kit</h1>
          <div style={{ fontFamily: K.body, fontSize: 15, color: K.fg2, marginTop: 2 }}>Ready-to-post templates for @kidomido — Instagram, TikTok &amp; YouTube.</div>
        </div>
      </header>

      <SectionLabel>Feed · 1080 × 1080</SectionLabel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 32, marginBottom: 48 }}>
        <PostFrame w={1080} h={1080} dispW={360} label="Promo / sale" dims="1080×1080"><PromoPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Motivational quote" dims="1080×1080"><QuotePost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Product feature" dims="1080×1080"><FeaturePost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Tips / carousel" dims="1080×1080"><TipPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Profile avatar" dims="1080×1080"><AvatarPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Event / workshop" dims="1080×1080"><AnnouncementPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Stat highlight" dims="1080×1080"><StatPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="This or that (poll)" dims="1080×1080"><ThisOrThatPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Customer review" dims="1080×1080"><ReviewPost /></PostFrame>
        <PostFrame w={1080} h={1080} dispW={360} label="Launch countdown" dims="1080×1080"><CountdownPost /></PostFrame>
      </div>

      <SectionLabel>Story · 1080 × 1920</SectionLabel>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 48 }}>
        <PostFrame w={1080} h={1920} dispW={300} label="Story / swipe-up" dims="1080×1920"><StoryPost /></PostFrame>
        <PostFrame w={1080} h={1920} dispW={300} label="Quote story" dims="1080×1920"><QuoteStory /></PostFrame>
        <PostFrame w={1080} h={1920} dispW={300} label="Poll sticker story" dims="1080×1920"><PollStory /></PostFrame>
      </div>

      <SectionLabel>More formats · Pinterest &amp; link cards</SectionLabel>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 8, alignItems: 'flex-start' }}>
        <PostFrame w={1000} h={1500} dispW={300} label="Pinterest pin" dims="1000×1500"><PinPost /></PostFrame>
        <PostFrame w={1200} h={630} dispW={460} label="Link / cover banner" dims="1200×630"><CoverBanner /></PostFrame>
      </div>

      <CarouselBlock
        title="Educational carousel"
        sub="Clean & friendly · how-to / value content"
        accent={K.teal}
        render={i => <EduSlide index={i} />}
        count={EDU_SLIDES.length}
      />
      <CarouselBlock
        title="Listicle carousel"
        sub="Bold dark editorial · “mealtime mistakes”"
        accent={K.coral}
        render={i => <MistakesSlide index={i} />}
        count={MIST_COUNT}
      />
      <CarouselBlock
        title="Testimonial carousel"
        sub="Warm & soft · social-proof / reviews"
        accent={K.yellow700}
        render={i => <WinsSlide index={i} />}
        count={WINS_COUNT}
      />
      <CarouselBlock
        title="Product-tour carousel"
        sub="Clean & techy · feature walkthrough"
        accent={K.blue}
        render={i => <TourSlide index={i} />}
        count={TOUR_COUNT}
      />
    </div>
  );
}

function CarouselBlock({ title, sub, accent, render, count }) {
  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, margin: '30px 0 18px' }}>
        <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 13, letterSpacing: '.12em', textTransform: 'uppercase', color: accent }}>{title}</span>
        <span style={{ fontFamily: K.body, fontSize: 13, color: K.fg3 }}>{sub} · 1080×1080 ×{count}</span>
      </div>
      <CarouselViewer render={render} count={count} accent={accent} />
    </div>
  );
}

function SectionLabel({ children }) {
  return <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 13, letterSpacing: '.12em', textTransform: 'uppercase', color: K.teal, margin: '28px 0 18px' }}>{children}</div>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
