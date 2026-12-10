// Page script for index.html (compiled to index.app.js)
const { useState, useEffect } = React;

function Goals() {
  const goals = [
    { name: 'Kelas Anti-GTM', cur: 4, target: 5, unit: 'modul', c: K.teal },
    { name: 'Food journal 30 hari', cur: 12, target: 30, unit: 'hari', c: K.blue },
    { name: 'MPASI Pertama', cur: 2, target: 6, unit: 'modul', c: K.coral },
  ];
  return (
    <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: K.teal100, borderRadius: 16, padding: '14px 22px' }}>
        <img src="../../assets/illustrations/illo-heart.svg" alt="" style={{ width: 64, height: 'auto', flex: 'none' }} />
        <div>
          <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 16, color: K.navy }}>Bunda hebat!</div>
          <div style={{ fontFamily: K.body, fontSize: 13.5, color: K.fg2 }}>3 target aktif — sedikit progres tiap hari, lama-lama jadi bukit.</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
      {goals.map(g => {
        const pct = Math.round((g.cur / g.target) * 100);
        return (
          <div key={g.name} style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 2px 8px rgba(26,39,68,.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ width: 38, height: 38, borderRadius: 11, background: g.c + '22', color: g.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="target" size={19} /></span>
              <span style={{ fontFamily: K.display, fontWeight: 600, fontSize: 15, color: K.navy }}>{g.name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 10 }}>
              <span style={{ fontFamily: K.display, fontWeight: 700, fontSize: 24, color: K.navy }}>{g.cur}</span>
              <span style={{ fontFamily: K.body, fontSize: 13, color: K.fg3 }}>/ {g.target} {g.unit}</span>
            </div>
            <div style={{ height: 10, borderRadius: 999, background: K.surfaceAlt, overflow: 'hidden' }}>
              <div style={{ width: pct + '%', height: '100%', borderRadius: 999, background: g.c }} />
            </div>
            <div style={{ fontFamily: K.body, fontSize: 12.5, color: g.c, marginTop: 8, fontWeight: 500 }}>{pct}% tercapai — lanjut, Bun!</div>
          </div>
        );
      })}
      </div>
    </div>
  );
}

const TITLES = { dashboard: 'Dashboard Belajar', budget: 'Kelas Saya', planner: 'Jadwal Harian', goals: 'Target Belajar' };

function App() {
  const [view, setView] = useState('dashboard');
  const [month, setMonth] = useState('Desember');
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Tonton Modul 4: Feeding Rules', done: true, tag: 'Kelas', tagBg: K.blue100, tagFg: K.blue700 },
    { id: 2, label: 'Isi food journal makan siang', done: true, tag: 'Journal', tagBg: K.coral100, tagFg: K.coral700 },
    { id: 3, label: 'Siapkan menu MPASI besok', done: false, tag: 'Dapur', tagBg: K.teal100, tagFg: K.teal700 },
    { id: 4, label: 'Ikut live tanya jawab Jumat', done: false, tag: 'Live', tagBg: K.yellow100, tagFg: K.yellow700 },
  ]);
  const [priorities, setPriorities] = useState([
    { id: 1, label: 'Selesaikan kuis Modul 3', done: false },
    { id: 2, label: 'Coba 1 menu tekstur baru', done: true },
    { id: 3, label: 'Catat respons si kecil', done: false },
    { id: 4, label: 'Baca ringkasan Red Flags', done: false },
  ]);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const toggleTask = id => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const togglePriority = id => setPriorities(ps => ps.map(p => p.id === id ? { ...p, done: !p.done } : p));

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar view={view} setView={setView} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar title={TITLES[view]} month={month} setMonth={setMonth} />
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {(view === 'dashboard' || view === 'budget') && <Dashboard tasks={tasks} toggleTask={toggleTask} />}
          {view === 'planner' && <DailyPlanner priorities={priorities} togglePriority={togglePriority} />}
          {view === 'goals' && <Goals />}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
