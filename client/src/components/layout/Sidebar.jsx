import { NAV } from '../../data/seed.js';
import { ICONS } from '../../data/icons.jsx';

export default function Sidebar({ section, onNavigate, isOpen }) {
  return (
    <aside className={`sidebar${isOpen ? ' open' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">🏨</div>
        <div>
          <span className="brand-name">Aurum</span>
          <span className="brand-sub">Hotel Management</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={`nav-item${section === n.id ? ' active' : ''}`}
            onClick={() => onNavigate(n.id)}
          >
            {ICONS[n.id]}
            <span>{n.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="admin-badge">
          <div className="admin-avatar">A</div>
          <div>
            <div className="admin-name">Admin</div>
            <div className="admin-role">Manager</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
