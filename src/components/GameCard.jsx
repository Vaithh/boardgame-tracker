function GameCard({ game, onEdit, onDelete }) {
  const status = game.status_koleksi || 'Dimiliki';
  const rating = Number(game.rating) || 5;

  return (
    <div className="game-card">
      <div>
        <div className="game-card-header">
          <h3 className="game-title">{game.nama_game}</h3>
          <div className="game-badges">
            <span
              className={`badge ${
                status === 'Wishlist' ? 'badge-wishlist' : 'badge-winner'
              }`}
            >
              {status === 'Wishlist' ? '🔖 Wishlist' : '✅ Dimiliki'}
            </span>
            <span className="badge badge-category">{game.kategori}</span>
          </div>
        </div>

        <p className="game-meta">
          👥 {game.min_pemain} – {game.max_pemain} Pemain
        </p>
        <p className="rating-stars">
          {'⭐'.repeat(rating)} ({rating}/5)
        </p>

        {game.catatan_aturan && (
          <div className="game-rules" style={{ marginTop: '0.75rem' }}>
            <strong>Catatan / Rules:</strong> {game.catatan_aturan}
          </div>
        )}
      </div>

      <div className="game-actions">
        <button className="btn btn-secondary btn-sm" onClick={() => onEdit(game)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(game.id)}>
          Hapus
        </button>
      </div>
    </div>
  );
}

export default GameCard;