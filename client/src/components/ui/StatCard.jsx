export default function StatCard({ label, value, accent, icon }) {
  return (
    <div className="stat-card" style={{ '--accent': accent }}>
      <div className="stat-icon" style={{ fontSize: 22 }}>{icon}</div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
