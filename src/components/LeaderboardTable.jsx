function LeaderboardTable({ leaderboard }) {
  if (leaderboard.length === 0) {
    return (
      <div className="empty-state">
        Belum ada data pertandingan. Catat sesi permainan terlebih dahulu untuk melihat peringkat.
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Peringkat</th>
            <th>Nama Pemain</th>
            <th>Total Main</th>
            <th>Total Menang</th>
            <th>Win Rate</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map((player, index) => {
            const rankClass =
              index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : '';

            return (
              <tr key={player.nama}>
                <td>
                  <span className={`rank-badge ${rankClass}`}>{index + 1}</span>
                </td>
                <td>
                  <strong>{player.nama}</strong>
                </td>
                <td>{player.totalMain}x</td>
                <td>{player.totalMenang}x</td>
                <td>
                  <span className="badge badge-winner">{player.winRate}%</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LeaderboardTable;