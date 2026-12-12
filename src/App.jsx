import { useState, useEffect } from 'react';
import {
  initStorage,
  getGames,
  saveGames,
  getSessions,
  saveSessions,
  resetToDefaultData,
  getTheme,
  saveTheme
} from './utils/storage';
import { determineWinners } from './utils/leaderboard';
import Navbar from './components/Navbar';
import DashboardPage from './pages/DashboardPage';
import CollectionPage from './pages/CollectionPage';
import SessionsPage from './pages/SessionsPage';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [games, setGames] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [theme, setTheme] = useState(() => getTheme());

  useEffect(() => {
    initStorage();
    setGames(getGames());
    setSessions(getSessions());
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // === CRUD KOLEKSI ===
  const handleAddGame = (newGameData) => {
    const newGame = { ...newGameData, id: Date.now() };
    const updated = [...games, newGame];
    setGames(updated);
    saveGames(updated);
  };

  const handleUpdateGame = (updatedGame) => {
    const updated = games.map((g) => (g.id === updatedGame.id ? updatedGame : g));
    setGames(updated);
    saveGames(updated);
  };

  const handleDeleteGame = (gameId) => {
    const updatedGames = games.filter((g) => g.id !== gameId);
    const updatedSessions = sessions.filter((s) => s.board_game_id !== gameId);

    setGames(updatedGames);
    saveGames(updatedGames);
    setSessions(updatedSessions);
    saveSessions(updatedSessions);
  };

  // === CRUD SESI PERMAINAN ===
  const buildSessionWithWinners = (sessionData, id) => {
    const winnersList =
      sessionData.mode_pemenang === 'manual' && Array.isArray(sessionData.pemenang_list)
        ? sessionData.pemenang_list
        : determineWinners(sessionData.daftar_pemain);

    return {
      ...sessionData,
      id,
      pemenang_list: winnersList,
      pemenang: winnersList.join(', ')
    };
  };

  const handleAddSession = (sessionData) => {
    const newSession = buildSessionWithWinners(sessionData, Date.now());
    const updated = [newSession, ...sessions];
    setSessions(updated);
    saveSessions(updated);
  };

  const handleUpdateSession = (updatedSessionData) => {
    const recalculated = buildSessionWithWinners(updatedSessionData, updatedSessionData.id);
    const updated = sessions.map((s) => (s.id === recalculated.id ? recalculated : s));
    setSessions(updated);
    saveSessions(updated);
  };

  const handleDeleteSession = (sessionId) => {
    const updated = sessions.filter((s) => s.id !== sessionId);
    setSessions(updated);
    saveSessions(updated);
  };

  // === RESET & IMPORT BACKUP ===
  const handleResetData = () => {
    if (window.confirm('Kembalikan data koleksi dan riwayat ke data contoh awal?')) {
      resetToDefaultData();
      setGames(getGames());
      setSessions(getSessions());
    }
  };

  const handleImportBackup = ({ games: importedGames, sessions: importedSessions }) => {
    setGames(importedGames);
    saveGames(importedGames);
    setSessions(importedSessions);
    saveSessions(importedSessions);
  };

  // Kumpulkan daftar nama pemain unik untuk saran otomatis (<datalist>)
  const knownPlayers = Array.from(
    new Set(
      sessions.flatMap((s) => s.daftar_pemain.map((p) => p.nama.trim())).filter(Boolean)
    )
  ).sort();

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetData={handleResetData}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <DashboardPage
            games={games}
            sessions={sessions}
            setActiveTab={setActiveTab}
            onImportBackup={handleImportBackup}
          />
        )}

        {activeTab === 'collection' && (
          <CollectionPage
            games={games}
            onAddGame={handleAddGame}
            onUpdateGame={handleUpdateGame}
            onDeleteGame={handleDeleteGame}
          />
        )}

        {activeTab === 'sessions' && (
          <SessionsPage
            games={games}
            sessions={sessions}
            knownPlayers={knownPlayers}
            onAddSession={handleAddSession}
            onUpdateSession={handleUpdateSession}
            onDeleteSession={handleDeleteSession}
          />
        )}
      </main>
    </div>
  );
}

export default App;