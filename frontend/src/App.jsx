import { useState } from 'react';
import './styles/App.css';
import StoneList from './components/StoneList';
import StoneDetail from './components/StoneDetail';

function App() {
  const [selectedStone, setSelectedStone] = useState(null);
  const [apiStatus, setApiStatus] = useState('connected');

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-header-content">
          <h1>💎 Goodstone Collection</h1>
          <span className="app-status">
            {apiStatus === 'connected' ? '✓ API Connected' : '✗ API Error'}
          </span>
        </div>
      </header>

      <main>
        <StoneList onSelectStone={setSelectedStone} />
      </main>

      {selectedStone && (
        <StoneDetail stone={selectedStone} onClose={() => setSelectedStone(null)} />
      )}

      <footer className="app-footer">
        <p>💎 Goodstone Collection © 2025 | A comprehensive gemstone database</p>
      </footer>
    </div>
  );
}

export default App;
