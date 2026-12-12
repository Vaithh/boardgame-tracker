import { useState } from 'react';
import GameCard from '../components/GameCard';
import GameFormModal from '../components/GameFormModal';

function CollectionPage({ games, onAddGame, onUpdateGame, onDeleteGame }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [playerFilter, setPlayerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGame, setEditingGame] = useState(null);

  const filteredGames = games.filter((game) => {
    const matchesSearch =
      game.nama_game.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.kategori.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPlayerCount =
      playerFilter === 'all' ||
      (Number(playerFilter) >= game.min_pemain && Number(playerFilter) <= game.max_pemain);

    const gameStatus = game.status_koleksi || 'Dimiliki';
    const matchesStatus = statusFilter === 'all' || gameStatus === statusFilter;

    return matchesSearch && matchesPlayerCount && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingGame(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (game) => {
    setEditingGame(game);
    setIsModalOpen(true);
  };

  const handleSave = (gameData) => {
    if (gameData.id) {
      onUpdateGame(gameData);
    } else {
      onAddGame(gameData);
    }
  };

  const handleDelete = (gameId) => {
    if (window.confirm('Hapus board game ini beserta riwayat sesi terkait?')) {
      onDeleteGame(gameId);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Koleksi Board Game</h1>
          <p className="page-subtitle">
            Kelola rak koleksi, status wishlist, rating keseruan, dan aturan tambahan
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          + Tambah Board Game
        </button>
      </div>

      {/* Bar Pencarian, Filter Status & Filter Jumlah Pemain */}
      <div className="filter-bar">
        <input
          type="text"
          className="input-control"
          placeholder="Cari judul game atau kategori..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="select-control"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Semua Status</option>
          <option value="Dimiliki">✅ Dimiliki</option>
          <option value="Wishlist">🔖 Wishlist</option>
        </select>
        <select
          className="select-control"
          value={playerFilter}
          onChange={(e) => setPlayerFilter(e.target.value)}
        >
          <option value="all">Semua Jumlah Pemain</option>
          <option value="2">Cocok untuk 2 Pemain</option>
          <option value="3">Cocok untuk 3 Pemain</option>
          <option value="4">Cocok untuk 4 Pemain</option>
          <option value="5">Cocok untuk 5+ Pemain</option>
        </select>
      </div>

      {/* Daftar Kartu Koleksi */}
      {filteredGames.length === 0 ? (
        <div className="empty-state">
          Tidak ada koleksi board game yang sesuai. Klik "+ Tambah Board Game" untuk menambahkan.
        </div>
      ) : (
        <div className="games-grid">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <GameFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingGame={editingGame}
      />
    </div>
  );
}

export default CollectionPage;