import React, { useState, useEffect } from 'react';
import { stoneAPI } from '../services/api';
import StoneCard from './StoneCard';
import SearchBar from './SearchBar';
import '../styles/StoneList.css';

const StoneList = ({ onSelectStone }) => {
  const [stones, setStones] = useState([]);
  const [goodstones, setGoodstones] = useState([]);
  const [filteredStones, setFilteredStones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('goodstones');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadStones();
  }, []);

  const loadStones = async () => {
    try {
      setLoading(true);
      const [goodstonesRes, allStonesRes] = await Promise.all([
        stoneAPI.getGoodstones(),
        stoneAPI.getAllStones(),
      ]);

      setGoodstones(goodstonesRes.data.data || []);
      setStones(allStonesRes.data || []);
      setFilteredStones(goodstonesRes.data.data || []);
    } catch (err) {
      setError('Failed to load stones: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setFilteredStones(activeTab === 'goodstones' ? goodstones : stones);
      return;
    }

    try {
      const result = await stoneAPI.searchStones(query);
      setFilteredStones(result.data.data || []);
    } catch (err) {
      console.error('Search error:', err);
      setFilteredStones([]);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchQuery('');
    setFilteredStones(tab === 'goodstones' ? goodstones : stones);
  };

  if (loading) return <div className="stone-list-loading">Loading stones...</div>;
  if (error) return <div className="stone-list-error">{error}</div>;

  return (
    <div className="stone-list-container">
      <div className="stone-list-header">
        <h1>💎 Gemstone Collection</h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'goodstones' ? 'active' : ''}`}
          onClick={() => handleTabChange('goodstones')}
        >
          Good Stones ({goodstones.length})
        </button>
        <button
          className={`tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => handleTabChange('all')}
        >
          All Stones ({stones.length})
        </button>
      </div>

      <div className="stone-grid">
        {filteredStones.length > 0 ? (
          filteredStones.map((stone, idx) => (
            <StoneCard
              key={stone.id || idx}
              stone={stone}
              onClick={() => onSelectStone(stone)}
            />
          ))
        ) : (
          <div className="no-results">
            {searchQuery ? 'No stones found matching your search.' : 'No stones available.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoneList;
