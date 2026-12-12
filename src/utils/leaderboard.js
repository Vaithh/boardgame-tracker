export const determineWinner = (daftarPemain) => {
  if (!daftarPemain || daftarPemain.length === 0) return '-';

  let pemenang = daftarPemain[0].nama.trim();
  let skorTertinggi = Number(daftarPemain[0].skor);

  daftarPemain.forEach((pemain) => {
    const skorSekarang = Number(pemain.skor);
    if (skorSekarang > skorTertinggi) {
      skorTertinggi = skorSekarang;
      pemenang = pemain.nama.trim();
    }
  });

  return pemenang;
};

export const calculateLeaderboard = (sessions) => {
  const statsMap = {};

  sessions.forEach((sesi) => {
    const pemenangKey = sesi.pemenang.trim().toLowerCase();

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

      if (key === pemenangKey) {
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