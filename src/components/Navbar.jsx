function Navbar({ activeTab, setActiveTab, onResetData }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🎲</span>
        <span>BoardGame Tracker</span>
      </div>

      <nav className="navbar-links">
        <button
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard & Leaderboard
        </button>
        <button
          className={`nav-btn ${activeTab === 'collection' ? 'active' : ''}`}
          onClick={() => setActiveTab('collection')}
        >
          Koleksi Game
        </button>
        <button
          className={`nav-btn ${activeTab === 'sessions' ? 'active' : ''}`}
          onClick={() => setActiveTab('sessions')}
        >
          Sesi Permainan
        </button>
      </nav>

      <button className="btn btn-secondary btn-sm" onClick={onResetData}>
        Reset Data Contoh
      </button>
    </header>
  );
}

export default Navbar;