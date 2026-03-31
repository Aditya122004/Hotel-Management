import { fmt } from '../utils/helpers.js';
import StatCard from '../components/ui/StatCard.jsx';
import Badge from '../components/ui/Badge.jsx';

function AvailabilityChart({ rooms }) {
  const total = rooms.length || 1;
  const rows = [
    { label: 'Available',   count: rooms.filter((r) => r.status === 'Available').length,   color: 'var(--green)' },
    { label: 'Occupied',    count: rooms.filter((r) => r.status === 'Occupied').length,    color: 'var(--blue)' },
    { label: 'Maintenance', count: rooms.filter((r) => r.status === 'Maintenance').length, color: 'var(--gold)' },
  ];

  return (
    <div className="avail-chart">
      {rows.map((r) => (
        <div key={r.label} className="avail-row">
          <span className="avail-label">{r.label}</span>
          <div className="avail-bar-wrap">
            <div
              className="avail-bar"
              style={{ width: `${(r.count / total) * 100}%`, background: r.color }}
            />
          </div>
          <span className="avail-count">{r.count}</span>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard({ rooms, guests, bookings, payments }) {
  const revenue        = payments.filter((p) => p.status === 'Paid').reduce((a, p) => a + p.amount, 0);
  const activeBookings = bookings.filter((b) => ['Confirmed', 'Checked-In'].includes(b.status));
  const date           = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const stats = [
    { label: 'Total Rooms',       value: rooms.length,          accent: '#c9a84c', icon: '🛏' },
    { label: 'Registered Guests', value: guests.length,         accent: '#4caf8a', icon: '🧑‍💼' },
    { label: 'Active Bookings',   value: activeBookings.length, accent: '#6a9bd8', icon: '📅' },
    { label: 'Total Revenue',     value: fmt(revenue),          accent: '#d47a6e', icon: '💰' },
  ];

  return (
    <div className="section">
      <div className="section-header">
        <h1 className="section-title">Overview</h1>
        <span className="section-date">{date}</span>
      </div>

      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="dash-grid">
        {/* Recent Bookings */}
        <div className="card">
          <div className="card-header">Recent Bookings</div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Room</th>
                <th>Check-In</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[...bookings].reverse().slice(0, 5).map((b) => {
                const guest = guests.find((g) => g.id === b.guestId);
                const room  = rooms.find((r) => r.id === b.roomId);
                return (
                  <tr key={b.id}>
                    <td style={{ fontWeight: 500 }}>{guest?.name || '—'}</td>
                    <td>{room ? `Room ${room.number}` : '—'}</td>
                    <td style={{ color: 'var(--text-dim)' }}>{b.checkIn}</td>
                    <td><Badge status={b.status} /></td>
                  </tr>
                );
              })}
              {!bookings.length && (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-dim)', padding: 20 }}>
                    No bookings yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Room Availability */}
        <div className="card">
          <div className="card-header">Room Availability</div>
          <AvailabilityChart rooms={rooms} />
        </div>
      </div>
    </div>
  );
}
