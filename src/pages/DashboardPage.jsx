import { useState, useRef } from 'react';
import LeaderboardTable from '../components/LeaderboardTable';
import { calculateLeaderboard, getSessionWinnersList } from '../utils/leaderboard';
import { exportBackupData, parseBackupFile } from '../utils/storage';

function DashboardPage({ games, sessions, setActiveTab, onImportBackup }) {
  const [selectedGameFilter, setSelectedGameFilter] = useState('all');
  const fileInputRef = useRef(null);

  const filteredSessions =
    selectedGameFilter === 'all'
      ? sessions
      : sessions.filter((s) => s.board_game_id === Number(selectedGameFilter));

  const displayedLeaderboard = calculateLeaderboard(filteredSessions);
  const topPlayer = displayedLeaderboard.length > 0 ? displayedLeaderboard[0] : null;
  const recentSessions = sessions.slice(0, 3);

  const ownedCount = games.filter((g) => (g.status_koleksi || 'Dimiliki') === 'Dimiliki').length;
  const wishlistCount = games.filter((g) => g.status_koleksi === 'Wishlist').length;

  const getGameName = (gameId) => {
    const found = games.find((g) => g.id === gameId);
    return found ? found.nama_game : 'Game Dihapus';
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = parseBackupFile(event.target.result);
        onImportBackup(parsed);
        alert('Data backup JSON berhasil dipulihkan!');
      } catch (err) {
        alert(`Gagal mengimpor file: ${err.message}`);
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard & Leaderboard</h1>
          <p className="page-subtitle">Ringkasan koleksi board game dan statistik kemenangan pemain</p>
        </div>

        <div className="header-actions">
          <button className="btn btn-secondary btn-sm" onClick={exportBackupData}>
            📤 Export JSON
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            📥 Import JSON
          </button>
          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <button className="btn btn-primary" onClick={() => setActiveTab('sessions')}>
            + Catat Sesi Main
          </button>
        </div>
      </div>

      {/* 3 Kartu Statistik Utama */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Koleksi Game</div>
          <div className="stat-value">{games.length}</div>
          <div className="stat-detail">
            {ownedCount} Dimiliki • {wishlistCount} Wishlist
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Sesi Dimainkan</div>
          <div className="stat-value">{sessions.length}</div>
          <div className="stat-detail">Riwayat pertandingan tercatat</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            {selectedGameFilter === 'all'
              ? 'Top Player Keseluruhan'
              : `Top Player (${getGameName(Number(selectedGameFilter))})`}
          </div>
          <div className="stat-value">{topPlayer ? topPlayer.nama : '-'}</div>
          <div className="stat-detail">
            {topPlayer
              ? `${topPlayer.totalMenang}x Menang (${topPlayer.winRate}% Win Rate)`
              : 'Belum ada data kemenangan'}
          </div>
        </div>
      </div>

      {/* Tabel Leaderboard dengan Filter Per Game */}
      <div className="section-card">
        <div className="section-header" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
          <h3>🏆 Klasemen Peringkat Pemain</h3>
          <select
            className="select-control"
            style={{ width: 'auto', minWidth: '200px' }}
            value={selectedGameFilter}
            onChange={(e) => setSelectedGameFilter(e.target.value)}
          >
            <option value="all">Semua Board Game</option>
            {games.map((g) => (
              <option key={g.id} value={g.id}>
                Khusus: {g.nama_game}
              </option>
            ))}
          </select>
        </div>
        <LeaderboardTable leaderboard={displayedLeaderboard} />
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
            {recentSessions.map((sesi) => {
              const winners = getSessionWinnersList(sesi);
              const winnerKeys = new Set(winners.map((w) => w.trim().toLowerCase()));

              return (
                <div className="session-card" key={sesi.id}>
                  <div className="session-header">
                    <div>
                      <strong>{getGameName(sesi.board_game_id)}</strong>{' '}
                      <span className="page-subtitle">• {sesi.tanggal_main}</span>
                    </div>
                    <span className="badge badge-winner">
                      🏆 {winners.length > 1 ? 'Pemenang Seri' : 'Pemenang'}:{' '}
                      {winners.join(', ') || '-'}
                    </span>
                  </div>

                  <div className="session-players" style={{ marginBottom: 0 }}>
                    {sesi.daftar_pemain.map((p, idx) => (
                      <span
                        key={idx}
                        className={`player-chip ${
                          winnerKeys.has(p.nama.trim().toLowerCase()) ? 'winner' : ''
                        }`}
                      >
                        {p.nama}: <strong>{p.skor}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;