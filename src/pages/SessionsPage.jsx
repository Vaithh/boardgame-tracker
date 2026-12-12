import { useState } from 'react';
import SessionFormModal from '../components/SessionFormModal';

function SessionsPage({ games, sessions, onAddSession, onUpdateSession, onDeleteSession }) {
  const [filterGameId, setFilterGameId] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);

  const getGameName = (gameId) => {
    const found = games.find((g) => g.id === gameId);
    return found ? found.nama_game : 'Game Tidak Diketahui';
  };

  const filteredSessions = sessions.filter((sesi) => {
    if (filterGameId === 'all') return true;
    return sesi.board_game_id === Number(filterGameId);
  });

  const handleOpenAdd = () => {
    setEditingSession(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sesi) => {
    setEditingSession(sesi);
    setIsModalOpen(true);
  };

  const handleSave = (sessionData) => {
    if (sessionData.id) {
      onUpdateSession(sessionData);
    } else {
      onAddSession(sessionData);
    }
  };

  const handleDelete = (sessionId) => {
    if (window.confirm('Yakin ingin menghapus riwayat sesi permainan ini?')) {
      onDeleteSession(sessionId);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Riwayat Sesi Permainan</h1>
          <p className="page-subtitle">Catat skor tiap pemain dan lihat pemenang secara otomatis</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          + Catat Sesi Baru
        </button>
      </div>

      {/* Filter Berdasarkan Judul Game */}
      <div className="filter-bar">
        <select
          className="select-control"
          value={filterGameId}
          onChange={(e) => setFilterGameId(e.target.value)}
        >
          <option value="all">Tampilkan Semua Board Game</option>
          {games.map((g) => (
            <option key={g.id} value={g.id}>
              Filter: {g.nama_game}
            </option>
          ))}
        </select>
      </div>

      {/* Daftar Riwayat Sesi */}
      {filteredSessions.length === 0 ? (
        <div className="empty-state">
          Belum ada catatan sesi permainan. Klik "+ Catat Sesi Baru" untuk memulai.
        </div>
      ) : (
        <div className="sessions-list">
          {filteredSessions.map((sesi) => (
            <div className="session-card" key={sesi.id}>
              <div className="session-header">
                <div>
                  <strong style={{ fontSize: '1.05rem' }}>{getGameName(sesi.board_game_id)}</strong>{' '}
                  <span className="page-subtitle">• {sesi.tanggal_main}</span>
                </div>
                <span className="badge badge-winner">🏆 Pemenang: {sesi.pemenang}</span>
              </div>

              <div className="session-players">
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

              {sesi.catatan_sesi && <p className="session-note">"{sesi.catatan_sesi}"</p>}

              <div className="game-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => handleOpenEdit(sesi)}>
                  Edit Skor
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(sesi.id)}>
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <SessionFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        games={games}
        editingSession={editingSession}
      />
    </div>
  );
}

export default SessionsPage;