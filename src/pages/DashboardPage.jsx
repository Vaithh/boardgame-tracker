import LeaderboardTable from '../components/LeaderboardTable';

function DashboardPage({ games, sessions, leaderboard, setActiveTab }) {
  const topPlayer = leaderboard.length > 0 ? leaderboard[0] : null;
  const recentSessions = sessions.slice(0, 3);

  const getGameName = (gameId) => {
    const found = games.find((g) => g.id === gameId);
    return found ? found.nama_game : 'Game Dihapus';
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard & Leaderboard</h1>
          <p className="page-subtitle">Ringkasan koleksi board game dan statistik kemenangan pemain</p>
        </div>
        <button className="btn btn-primary" onClick={() => setActiveTab('sessions')}>
          + Catat Sesi Main
        </button>
      </div>

      {/* 3 Kartu Statistik Utama */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Koleksi Game</div>
          <div className="stat-value">{games.length}</div>
          <div className="stat-detail">Judul tersimpan di rak</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Sesi Dimainkan</div>
          <div className="stat-value">{sessions.length}</div>
          <div className="stat-detail">Riwayat pertandingan tercatat</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Top Player Saat Ini</div>
          <div className="stat-value">{topPlayer ? topPlayer.nama : '-'}</div>
          <div className="stat-detail">
            {topPlayer
              ? `${topPlayer.totalMenang}x Menang (${topPlayer.winRate}% Win Rate)`
              : 'Belum ada data kemenangan'}
          </div>
        </div>
      </div>

      {/* Tabel Leaderboard */}
      <div className="section-card">
        <div className="section-header">
          <h3>🏆 Klasemen Peringkat Pemain</h3>
        </div>
        <LeaderboardTable leaderboard={leaderboard} />
      </div>

      {/* Sesi Permainan Terbaru */}
      <div className="section-card">
        <div className="section-header">
          <h3>🕒 Pertandingan Terbaru</h3>
          <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('sessions')}>
            Lihat Semua
          </button>
        </div>

        {recentSessions.length === 0 ? (
          <div className="empty-state">Belum ada sesi permainan yang dicatat.</div>
        ) : (
          <div className="sessions-list">
            {recentSessions.map((sesi) => (
              <div className="session-card" key={sesi.id}>
                <div className="session-header">
                  <div>
                    <strong>{getGameName(sesi.board_game_id)}</strong>{' '}
                    <span className="page-subtitle">• {sesi.tanggal_main}</span>
                  </div>
                  <span className="badge badge-winner">🏆 Pemenang: {sesi.pemenang}</span>
                </div>

                <div className="session-players" style={{ marginBottom: 0 }}>
                  {sesi.daftar_pemain.map((p, idx) => (
                    <span
                      key={idx}
                      className={`player-chip ${
                        p.nama.trim().toLowerCase() === sesi.pemenang.trim().toLowerCase()
                          ? 'winner'
                          : ''
                      }`}
                    >
                      {p.nama}: <strong>{p.skor}</strong>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;