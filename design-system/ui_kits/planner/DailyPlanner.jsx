/* global React, K, Icon */
// Daily routine view: child-day timeline, Bunda's priorities, notes.

function DailyPlanner({ priorities, togglePriority }) {
  const schedule = [
    ['07:00', 'Sarapan + catat journal', K.teal],
    ['09:00', 'Main sensorik', K.blue],
    ['12:00', 'Makan siang', K.yellow],
    ['13:00', 'Tidur siang — tonton modul', K.coral],
    ['16:00', 'Camilan & main di luar', K.blue],
    ['19:30', 'Rutinitas tidur', K.navy300],
  ];
  return (
    <div style={{ padding: '24px 28px', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16, alignItems: 'start' }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 2px 8px rgba(26,39,68,.06)' }}>
        <h3 style={{ fontFamily: K.display, fontWeight: 600, fontSize: 16, color: K.navy, margin: '0 0 16px' }}>Jadwal Hari Ini</h3>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {schedule.map(([time, label, c], i) => (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'stretch' }}>
              <div style={{ fontFamily: K.display, fontWeight: 600, fontSize: 12.5, color: K.fg3, width: 44, flex: 'none', paddingTop: 13 }}>{time}</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 'none' }}>
                <span style={{ width: 12, height: 12, borderRadius: 999, background: c, marginTop: 14, border: '2.5px solid #fff', boxShadow: `0 0 0 2px ${c}` }} />
                {i < schedule.length - 1 && <span style={{ width: 2, flex: 1, background: K.border }} />}
              </div>
              <div style={{ flex: 1, marginBottom: 8 }}>
                <div style={{ background: K.bg, borderRadius: 11, padding: '11px 14px', fontFamily: K.body, fontWeight: 500, fontSize: 14, color: K.navy }}>{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 2px 8px rgba(26,39,68,.06)' }}>
          <h3 style={{ fontFamily: K.display, fontWeight: 600, fontSize: 16, color: K.navy, margin: '0 0 14px' }}>Prioritas Bunda</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {priorities.map(p => (
              <label key={p.id} onClick={() => togglePriority(p.id)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 4px', cursor: 'pointer' }}>
                <span style={{ width: 22, height: 22, borderRadius: 7, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: p.done ? K.teal : '#fff', border: p.done ? 'none' : `1.5px solid ${K.border}`, color: '#fff' }}>{p.done && <Icon name="check" size={14} strokeWidth={3} />}</span>
                <span style={{ fontFamily: K.body, fontSize: 14.5, color: p.done ? K.fg3 : K.navy, textDecoration: p.done ? 'line-through' : 'none' }}>{p.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div style={{ background: K.yellow100, borderRadius: 16, padding: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Icon name="sticky-note" size={18} color={K.yellow700} />
            <h3 style={{ fontFamily: K.display, fontWeight: 600, fontSize: 16, color: K.navy, margin: 0 }}>Catatan</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
            <p style={{ fontFamily: K.body, fontSize: 14, lineHeight: 1.6, color: K.fg2, margin: 0, fontStyle: 'italic', flex: 1 }}>
              "Proses, bukan sulap." Rayakan kemajuan kecil si kecil hari ini.
            </p>
            <img src="../../assets/illustrations/illo-journal.svg" alt="" style={{ width: 86, height: 'auto', flex: 'none', marginBottom: -8 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DailyPlanner });
