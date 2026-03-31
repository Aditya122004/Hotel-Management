export default function Topbar({ title, search, onSearch, onMenuToggle }) {
  return (
    <header className="topbar">
      <button className="menu-toggle" onClick={onMenuToggle}>☰</button>
      <div className="topbar-title">{title}</div>
      <div className="topbar-right">
        <div className="search-box">
          <svg
            width="13" height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-dim)"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            placeholder="Search…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
}
