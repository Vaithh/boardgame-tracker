const GAMES_KEY = 'bg_tracker_games';
const SESSIONS_KEY = 'bg_tracker_sessions';
const THEME_KEY = 'bg_tracker_theme';

const INITIAL_GAMES = [
  {
    id: 1,
    nama_game: 'Catan',
    kategori: 'Strategy',
    min_pemain: 3,
    max_pemain: 4,
    status_koleksi: 'Dimiliki',
    rating: 5,
    catatan_aturan: 'Robber tidak boleh memblokir pemain dengan poin di bawah 3 pada 2 ronde awal.'
  },
  {
    id: 2,
    nama_game: 'Uno Flip',
    kategori: 'Party Game',
    min_pemain: 2,
    max_pemain: 10,
    status_koleksi: 'Dimiliki',
    rating: 4,
    catatan_aturan: 'Kartu +2 dan +4 boleh ditumpuk ke pemain berikutnya.'
  },
  {
    id: 3,
    nama_game: 'Exploding Kittens',
    kategori: 'Card Game',
    min_pemain: 2,
    max_pemain: 5,
    status_koleksi: 'Dimiliki',
    rating: 4,
    catatan_aturan: 'Waktu berpikir maksimal 10 detik saat giliran mencuri kartu.'
  },
  {
    id: 4,
    nama_game: 'Ticket to Ride',
    kategori: 'Family',
    min_pemain: 2,
    max_pemain: 5,
    status_koleksi: 'Wishlist',
    rating: 5,
    catatan_aturan: 'Target koleksi berikutnya untuk sesi main bareng keluarga.'
  }
];

const INITIAL_SESSIONS = [
  {
    id: 101,
    board_game_id: 1,
    tanggal_main: '2026-12-05',
    daftar_pemain: [
      { nama: 'Andi', skor: 10 },
      { nama: 'Budi', skor: 8 },
      { nama: 'Citra', skor: 7 }
    ],
    mode_pemenang: 'otomatis',
    pemenang_list: ['Andi'],
    pemenang: 'Andi',
    catatan_sesi: 'Andi menang lewat kartu Longest Road di giliran terakhir.'
  },
  {
    id: 102,
    board_game_id: 2,
    tanggal_main: '2026-12-08',
    daftar_pemain: [
      { nama: 'Budi', skor: 120 },
      { nama: 'Andi', skor: 45 },
      { nama: 'Dina', skor: 80 }
    ],
    mode_pemenang: 'otomatis',
    pemenang_list: ['Budi'],
    pemenang: 'Budi',
    catatan_sesi: 'Sisi gelap kartu Flip bikin poin berbalik drastis.'
  },
  {
    id: 103,
    board_game_id: 1,
    tanggal_main: '2026-12-10',
    daftar_pemain: [
      { nama: 'Andi', skor: 10 },
      { nama: 'Dina', skor: 10 },
      { nama: 'Citra', skor: 6 }
    ],
    mode_pemenang: 'otomatis',
    pemenang_list: ['Andi', 'Dina'],
    pemenang: 'Andi, Dina',
    catatan_sesi: 'Skor seri 10 poin di ronde terakhir!'
  }
];

export const initStorage = () => {
  if (localStorage.getItem(GAMES_KEY) === null) {
    localStorage.setItem(GAMES_KEY, JSON.stringify(INITIAL_GAMES));
  }
  if (localStorage.getItem(SESSIONS_KEY) === null) {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(INITIAL_SESSIONS));
  }
};

export const getGames = () => {
  const data = localStorage.getItem(GAMES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveGames = (games) => {
  localStorage.setItem(GAMES_KEY, JSON.stringify(games));
};

export const getSessions = () => {
  const data = localStorage.getItem(SESSIONS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSessions = (sessions) => {
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
};

export const resetToDefaultData = () => {
  localStorage.setItem(GAMES_KEY, JSON.stringify(INITIAL_GAMES));
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(INITIAL_SESSIONS));
};

export const getTheme = () => {
  return localStorage.getItem(THEME_KEY) || 'dark';
};

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

export const exportBackupData = () => {
  const backupPayload = {
    app: 'BoardGame Tracker',
    exportedAt: new Date().toISOString(),
    games: getGames(),
    sessions: getSessions()
  };

  const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
    type: 'application/json'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().split('T')[0];

  link.href = url;
  link.download = `boardgame-tracker-backup-${today}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export const parseBackupFile = (rawJsonText) => {
  const parsed = JSON.parse(rawJsonText);
  if (!parsed || !Array.isArray(parsed.games) || !Array.isArray(parsed.sessions)) {
    throw new Error('Format file backup JSON tidak valid.');
  }
  return {
    games: parsed.games,
    sessions: parsed.sessions
  };
};