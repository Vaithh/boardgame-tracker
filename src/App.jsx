import { useState, useEffect } from 'react';
import {
  initStorage,
  getGames,
  saveGames,
  getSessions,
  saveSessions,
  resetToDefaultData
} from './utils/storage';
import { determineWinner, calculateLeaderboard } from './utils/leaderboard';
import Navbar from './components/Navbar';
import DashboardPage from './pages/DashboardPage';
import CollectionPage from './pages/CollectionPage';
import SessionsPage from './pages/SessionsPage';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [games, setGames] = useState([]);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    initStorage();
    setGames(getGames());
    setSessions(getSessions());
  }, []);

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
  const handleAddSession = (sessionData) => {
    const newSession = {
      ...sessionData,
      id: Date.now(),
      pemenang: determineWinner(sessionData.daftar_pemain)
    };
    const updated = [newSession, ...sessions];
    setSessions(updated);
    saveSessions(updated);
  };

  const handleUpdateSession = (updatedSessionData) => {
    const recalculated = {
      ...updatedSessionData,
      pemenang: determineWinner(updatedSessionData.daftar_pemain)
    };
    const updated = sessions.map((s) => (s.id === recalculated.id ? recalculated : s));
    setSessions(updated);
    saveSessions(updated);
  };

  const handleDeleteSession = (sessionId) => {
    const updated = sessions.filter((s) => s.id !== sessionId);
    setSessions(updated);
    saveSessions(updated);
  };

  // === RESET DATA CONTOH ===
  const handleResetData = () => {
    if (window.confirm('Kembalikan data koleksi dan riwayat ke data contoh awal?')) {
      resetToDefaultData();
      setGames(getGames());
      setSessions(getSessions());
    }
  };

  const leaderboard = calculateLeaderboard(sessions);

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetData={handleResetData}
      />

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <DashboardPage
            games={games}
            sessions={sessions}
            leaderboard={leaderboard}
            setActiveTab={setActiveTab}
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