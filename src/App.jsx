import React, { useState } from 'react';
import Scanner from './components/Scanner';
import ResultCard from './components/ResultCard';
import FixGuide from './components/FixGuide';

function App() {
  const [phase, setPhase] = useState('input'); // input, scanning, result
  const [username, setUsername] = useState('');
  const [score, setScore] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const startScan = () => {
    if (!username) return;
    setPhase('scanning');
    setIsUnlocked(false); // Reset unlock state on new scan
  };

  const handleScanComplete = () => {
    // Generate a random score between 30 and 95
    // Weighted towards high risk for monetization ;)
    const randomScore = Math.floor(Math.random() * 65) + 30;
    setScore(randomScore);
    setPhase('result');
  };

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  return (
    <div className="app-container" style={{ position: 'relative', zIndex: 1 }}>
      <div className="scan-line"></div>

      {phase === 'input' && (
        <div style={{ textAlign: 'center', zIndex: 2 }}>
          <h1 className="glitch-text" style={{ marginBottom: '0.5rem' }}>SHADOWBAN</h1>
          <h1 className="glitch-text" style={{ marginTop: 0, fontSize: '4rem' }}>CHECKER</h1>

          <p style={{ color: '#00ff41', marginBottom: '3rem', letterSpacing: '1px' }}>
            DETECT ALGORITHMIC SUPPRESSION ON YOUR ACCOUNT
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <input
              type="text"
              placeholder="@USERNAME"
              className="cyber-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <select className="cyber-input" style={{ width: '335px' }}>
              <option>INSTAGRAM</option>
              <option>TIKTOK</option>
              <option>TWITTER / X</option>
            </select>

            <button
              className="cyber-button"
              onClick={startScan}
              disabled={!username}
              style={{ width: '335px' }}
            >
              INITIATE SCAN
            </button>
          </div>

          <div style={{ marginTop: '4rem', color: '#666', fontSize: '0.8rem' }}>
            SYSTEM STATUS: <span style={{ color: '#00ff41' }}>ONLINE</span> | NODES: <span style={{ color: '#00ff41' }}>4,291</span>
          </div>
        </div>
      )}

      {phase === 'scanning' && (
        <Scanner onComplete={handleScanComplete} />
      )}

      {phase === 'result' && !isUnlocked && (
        <ResultCard score={score} username={username} onUnlock={handleUnlock} />
      )}

      {phase === 'result' && isUnlocked && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <div style={{ color: '#00ff41', marginBottom: '1rem', fontSize: '1.2rem' }}>
            PAYMENT VERIFIED. PROTOCOL UNLOCKED.
          </div>
          <FixGuide />
          <button
            className="cyber-button"
            onClick={() => setPhase('input')}
            style={{ marginTop: '2rem' }}
          >
            NEW SCAN
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
