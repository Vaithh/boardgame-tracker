import { useState, useEffect } from 'react';
import { getSessionWinnersList } from '../utils/leaderboard';

function SessionFormModal({
  isOpen,
  onClose,
  onSave,
  games,
  editingSession,
  knownPlayers = []
}) {
  const today = new Date().toISOString().split('T')[0];

  const [boardGameId, setBoardGameId] = useState('');
  const [tanggalMain, setTanggalMain] = useState(today);
  const [daftarPemain, setDaftarPemain] = useState([
    { nama: '', skor: 0 },
    { nama: '', skor: 0 }
  ]);
  const [modePemenang, setModePemenang] = useState('otomatis');
  const [manualWinners, setManualWinners] = useState([]);
  const [catatanSesi, setCatatanSesi] = useState('');

  useEffect(() => {
    if (editingSession) {
      setBoardGameId(editingSession.board_game_id);
      setTanggalMain(editingSession.tanggal_main);
      setDaftarPemain(editingSession.daftar_pemain);
      setModePemenang(editingSession.mode_pemenang || 'otomatis');
      setManualWinners(getSessionWinnersList(editingSession));
      setCatatanSesi(editingSession.catatan_sesi || '');
    } else {
      setBoardGameId(games.length > 0 ? games[0].id : '');
      setTanggalMain(today);
      setDaftarPemain([
        { nama: '', skor: 0 },
        { nama: '', skor: 0 }
      ]);
      setModePemenang('otomatis');
      setManualWinners([]);
      setCatatanSesi('');
    }
  }, [editingSession, isOpen, games]);

  if (!isOpen) return null;

  const handlePlayerChange = (index, field, value) => {
    const updated = daftarPemain.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    setDaftarPemain(updated);
  };

  const handleAddPlayerRow = () => {
    setDaftarPemain([...daftarPemain, { nama: '', skor: 0 }]);
  };

  const handleRemovePlayerRow = (index) => {
    if (daftarPemain.length <= 2) return;
    setDaftarPemain(daftarPemain.filter((_, idx) => idx !== index));
  };

  const handleToggleManualWinner = (playerName) => {
    const trimmed = playerName.trim();
    const exists = manualWinners.some(
      (w) => w.trim().toLowerCase() === trimmed.toLowerCase()
    );

    if (exists) {
      setManualWinners(
        manualWinners.filter((w) => w.trim().toLowerCase() !== trimmed.toLowerCase())
      );
    } else {
      setManualWinners([...manualWinners, trimmed]);
    }
  };

  const filledPlayerNames = Array.from(
    new Set(daftarPemain.map((p) => p.nama.trim()).filter(Boolean))
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const validPlayers = daftarPemain
      .filter((p) => p.nama.trim() !== '')
      .map((p) => ({ nama: p.nama.trim(), skor: Number(p.skor) }));

    if (!boardGameId || validPlayers.length < 2) {
      alert('Pilih board game dan isi minimal 2 nama pemain.');
      return;
    }

    let selectedManualWinners = [];
    if (modePemenang === 'manual') {
      const validKeys = new Set(validPlayers.map((p) => p.nama.toLowerCase()));
      selectedManualWinners = manualWinners.filter((w) =>
        validKeys.has(w.trim().toLowerCase())
      );

      if (selectedManualWinners.length === 0) {
        alert('Pilih minimal 1 pemenang pada mode penentuan pemenang manual.');
        return;
      }
    }

    const payload = {
      ...(editingSession && { id: editingSession.id }),
      board_game_id: Number(boardGameId),
      tanggal_main: tanggalMain,
      daftar_pemain: validPlayers,
      mode_pemenang: modePemenang,
      ...(modePemenang === 'manual' && { pemenang_list: selectedManualWinners }),
      catatan_sesi: catatanSesi.trim()
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h3>{editingSession ? 'Edit Sesi Permainan' : 'Catat Sesi Permainan Baru'}</h3>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <datalist id="known-players-list">
            {knownPlayers.map((playerName) => (
              <option key={playerName} value={playerName} />
            ))}
          </datalist>

          <div className="form-row">
            <div className="form-group">
              <label>Pilih Board Game *</label>
              <select
                className="select-control"
                value={boardGameId}
                onChange={(e) => setBoardGameId(e.target.value)}
                required
              >
                {games.length === 0 && <option value="">Belum ada koleksi game</option>}
                {games.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nama_game}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Tanggal Main *</label>
              <input
                type="date"
                className="input-control"
                value={tanggalMain}
                onChange={(e) => setTanggalMain(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="section-header" style={{ marginBottom: '0.5rem' }}>
              <label style={{ marginBottom: 0 }}>Daftar Pemain & Skor *</label>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleAddPlayerRow}
              >
                + Tambah Pemain
              </button>
            </div>

            {daftarPemain.map((pemain, index) => (
              <div className="player-row-input" key={index}>
                <input
                  type="text"
                  list="known-players-list"
                  className="input-control"
                  placeholder={`Nama Pemain ${index + 1}`}
                  value={pemain.nama}
                  onChange={(e) => handlePlayerChange(index, 'nama', e.target.value)}
                  required
                />
                <input
                  type="number"
                  className="input-control"
                  placeholder="Skor"
                  value={pemain.skor}
                  onChange={(e) => handlePlayerChange(index, 'skor', e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemovePlayerRow(index)}
                  disabled={daftarPemain.length <= 2}
                  title="Hapus baris pemain"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="form-group">
            <label>Mode Penentuan Pemenang</label>
            <select
              className="select-control"
              value={modePemenang}
              onChange={(e) => setModePemenang(e.target.value)}
            >
              <option value="otomatis">🏆 Otomatis (Skor Tertinggi — dukung skor seri)</option>
              <option value="manual">✋ Pilih Pemenang Manual (Werewolf / Co-op)</option>
            </select>
          </div>

          {modePemenang === 'manual' && (
            <div className="form-group">
              <label>Centang Pemenang Sesi Ini *</label>
              {filledPlayerNames.length === 0 ? (
                <p className="stat-detail">Isi nama pemain di atas terlebih dahulu.</p>
              ) : (
                <div className="manual-winner-box">
                  {filledPlayerNames.map((name) => {
                    const isChecked = manualWinners.some(
                      (w) => w.trim().toLowerCase() === name.toLowerCase()
                    );
                    return (
                      <label key={name} className="winner-checkbox-label">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleManualWinner(name)}
                        />
                        <span>{name}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="form-group">
            <label>Catatan Momen Permainan (Opsional)</label>
            <textarea
              rows="2"
              className="textarea-control"
              placeholder="Contoh: Menang tipis di ronde terakhir..."
              value={catatanSesi}
              onChange={(e) => setCatatanSesi(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary" disabled={games.length === 0}>
              {editingSession ? 'Simpan Perubahan' : 'Simpan Sesi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SessionFormModal;