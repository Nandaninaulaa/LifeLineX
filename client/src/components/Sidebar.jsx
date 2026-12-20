export default function Sidebar({ modules, active, onSelect, user, onSignOut }) {
  return (
    <aside className="sidebar">
      <div className="brand-row">
        <div className="logo small">SOS</div>
        <div>
          <b>Response Hub</b>
          <small>Operations platform</small>
        </div>
      </div>
      <div className="side-label">WORKSPACE</div>
      {modules.map((item) => (
        <button
          key={item.key}
          className={`nav-link ${active === item.key ? "active" : ""}`}
          onClick={() => onSelect(item.key)}
        >
          {item.label}
        </button>
      ))}
      <div className="side-bottom">
        <div className="user-chip">
          <span className="avatar">{user.name?.[0]?.toUpperCase() || "U"}</span>
          <div>
            <b>{user.name}</b>
            <small>{user.role}</small>
          </div>
        </div>
        <button className="logout" onClick={onSignOut}>
          Sign out
        </button>
      </div>
    </aside>
  );
}
