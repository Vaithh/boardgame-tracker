export const determineWinners = (daftarPemain) => {
  if (!daftarPemain || daftarPemain.length === 0) return [];

  const validPlayers = daftarPemain.filter((p) => p.nama && p.nama.trim() !== '');
  if (validPlayers.length === 0) return [];

  const maxScore = Math.max(...validPlayers.map((p) => Number(p.skor)));

  const winners = [];
  const seenKeys = new Set();

  validPlayers.forEach((pemain) => {
    const namaBersih = pemain.nama.trim();
    const key = namaBersih.toLowerCase();
    if (Number(pemain.skor) === maxScore && !seenKeys.has(key)) {
      seenKeys.add(key);
      winners.push(namaBersih);
    }
  });

  return winners;
};

export const getSessionWinnersList = (sesi) => {
  if (Array.isArray(sesi.pemenang_list) && sesi.pemenang_list.length > 0) {
    return sesi.pemenang_list;
  }
  if (sesi.pemenang && sesi.pemenang !== '-') {
    return sesi.pemenang
      .split(',')
      .map((n) => n.trim())
      .filter(Boolean);
  }
  return [];
};

export const calculateLeaderboard = (sessions) => {
  const statsMap = {};

  sessions.forEach((sesi) => {
    const winnerKeys = new Set(
      getSessionWinnersList(sesi).map((nama) => nama.trim().toLowerCase())
    );

    sesi.daftar_pemain.forEach((pemain) => {
      const namaAsli = pemain.nama.trim();
      const key = namaAsli.toLowerCase();

      if (!key) return;

      if (!statsMap[key]) {
        statsMap[key] = {
          nama: namaAsli,
          totalMain: 0,
          totalMenang: 0,
          winRate: 0
        };
      }

      statsMap[key].totalMain += 1;

      if (winnerKeys.has(key)) {
        statsMap[key].totalMenang += 1;
      }
    });
  });

  return Object.values(statsMap)
    .map((player) => ({
      ...player,
      winRate:
        player.totalMain > 0
          ? Number(((player.totalMenang / player.totalMain) * 100).toFixed(1))
          : 0
    }))
    .sort((a, b) => {
      if (b.totalMenang !== a.totalMenang) {
        return b.totalMenang - a.totalMenang;
      }
      return b.winRate - a.winRate;
    });
};