function Navbar({ activeTab, setActiveTab, onResetData, theme, onToggleTheme }) {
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

      <div className="navbar-actions">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onToggleTheme}
          title="Ganti tema gelap / terang"
        >
          {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        <button type="button" className="btn btn-secondary btn-sm" onClick={onResetData}>
          Reset Data Contoh
        </button>
      </div>
    </header>
  );
}

export default Navbar;