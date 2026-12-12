import { useState, useEffect } from 'react';

function GameFormModal({ isOpen, onClose, onSave, editingGame }) {
  const [namaGame, setNamaGame] = useState('');
  const [kategori, setKategori] = useState('Strategy');
  const [statusKoleksi, setStatusKoleksi] = useState('Dimiliki');
  const [rating, setRating] = useState(5);
  const [minPemain, setMinPemain] = useState(2);
  const [maxPemain, setMaxPemain] = useState(4);
  const [catatanAturan, setCatatanAturan] = useState('');

  useEffect(() => {
    if (editingGame) {
      setNamaGame(editingGame.nama_game);
      setKategori(editingGame.kategori);
      setStatusKoleksi(editingGame.status_koleksi || 'Dimiliki');
      setRating(editingGame.rating || 5);
      setMinPemain(editingGame.min_pemain);
      setMaxPemain(editingGame.max_pemain);
      setCatatanAturan(editingGame.catatan_aturan || '');
    } else {
      setNamaGame('');
      setKategori('Strategy');
      setStatusKoleksi('Dimiliki');
      setRating(5);
      setMinPemain(2);
      setMaxPemain(4);
      setCatatanAturan('');
    }
  }, [editingGame, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!namaGame.trim()) return;

    const payload = {
      ...(editingGame && { id: editingGame.id }),
      nama_game: namaGame.trim(),
      kategori,
      status_koleksi: statusKoleksi,
      rating: Number(rating),
      min_pemain: Number(minPemain),
      max_pemain: Number(maxPemain),
      catatan_aturan: catatanAturan.trim()
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h3>{editingGame ? 'Edit Koleksi Board Game' : 'Tambah Board Game Baru'}</h3>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Judul Board Game *</label>
            <input
              type="text"
              className="input-control"
              placeholder="Contoh: Catan, Monopoly, Uno"
              value={namaGame}
              onChange={(e) => setNamaGame(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Kategori</label>
              <select
                className="select-control"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
              >
                <option value="Strategy">Strategy</option>
                <option value="Party Game">Party Game</option>
                <option value="Card Game">Card Game</option>
                <option value="Family">Family</option>
                <option value="Cooperative">Cooperative</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status Koleksi</label>
              <select
                className="select-control"
                value={statusKoleksi}
                onChange={(e) => setStatusKoleksi(e.target.value)}
              >
                <option value="Dimiliki">✅ Dimiliki</option>
                <option value="Wishlist">🔖 Wishlist</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Minimal Pemain</label>
              <input
                type="number"
                min="1"
                max="20"
                className="input-control"
                value={minPemain}
                onChange={(e) => setMinPemain(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Maksimal Pemain</label>
              <input
                type="number"
                min="1"
                max="50"
                className="input-control"
                value={maxPemain}
                onChange={(e) => setMaxPemain(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Rating Keseruan</label>
            <select
              className="select-control"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="5">⭐⭐⭐⭐⭐ (5/5 - Wajib Main)</option>
              <option value="4">⭐⭐⭐⭐ (4/5 - Seru)</option>
              <option value="3">⭐⭐⭐ (3/5 - Lumayan)</option>
              <option value="2">⭐⭐ (2/5 - Biasa Saja)</option>
              <option value="1">⭐ (1/5 - Kurang Cocok)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Catatan Aturan / Info Tambahan (Opsional)</label>
            <textarea
              rows="3"
              className="textarea-control"
              placeholder="Aturan khusus (house rules) atau catatan wishlist..."
              value={catatanAturan}
              onChange={(e) => setCatatanAturan(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              {editingGame ? 'Simpan Perubahan' : 'Tambah ke Koleksi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GameFormModal;