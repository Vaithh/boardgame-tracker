const GAMES_KEY = 'bg_tracker_games';
const SESSIONS_KEY = 'bg_tracker_sessions';

const INITIAL_GAMES = [
  {
    id: 1,
    nama_game: 'Catan',
    kategori: 'Strategy',
    min_pemain: 3,
    max_pemain: 4,
    catatan_aturan: 'Robber tidak boleh memblokir pemain dengan poin di bawah 3 pada 2 ronde awal.'
  },
  {
    id: 2,
    nama_game: 'Uno Flip',
    kategori: 'Party Game',
    min_pemain: 2,
    max_pemain: 10,
    catatan_aturan: 'Kartu +2 dan +4 boleh ditumpuk ke pemain berikutnya.'
  },
  {
    id: 3,
    nama_game: 'Exploding Kittens',
    kategori: 'Card Game',
    min_pemain: 2,
    max_pemain: 5,
    catatan_aturan: 'Waktu berpikir maksimal 10 detik saat giliran mencuri kartu.'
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
    pemenang: 'Budi',
    catatan_sesi: 'Sisi gelap kartu Flip bikin poin berbalik drastis.'
  },
  {
    id: 103,
    board_game_id: 1,
    tanggal_main: '2026-12-10',
    daftar_pemain: [
      { nama: 'Andi', skor: 10 },
      { nama: 'Dina', skor: 9 },
      { nama: 'Citra', skor: 6 }
    ],
    pemenang: 'Andi',
    catatan_sesi: 'Pertandingan sengit rebutan pelabuhan kayu.'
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