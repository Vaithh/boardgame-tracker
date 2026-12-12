function GameCard({ game, onEdit, onDelete }) {
  return (
    <div className="game-card">
      <div>
        <div className="game-card-header">
          <h3 className="game-title">{game.nama_game}</h3>
          <span className="badge badge-category">{game.kategori}</span>
        </div>
        <p className="game-meta">
          👥 {game.min_pemain} – {game.max_pemain} Pemain
        </p>

        {game.catatan_aturan && (
          <div className="game-rules" style={{ marginTop: '0.75rem' }}>
            <strong>House Rules:</strong> {game.catatan_aturan}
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