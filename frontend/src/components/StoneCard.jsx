import React, { useState, useEffect } from 'react';
import { stoneAPI } from '../services/api';
import '../styles/StoneCard.css';

const StoneCard = ({ stone, onClick }) => {
  const [colors, setColors] = useState([]);

  useEffect(() => {
    // Parse color IDs if they exist
    if (stone.colors) {
      const colorIds = typeof stone.colors === 'string'
        ? stone.colors.split(/[\s,]+/).filter(Boolean)
        : stone.colors;
      setColors(colorIds);
    }
  }, [stone]);

  return (
    <div className="stone-card" onClick={onClick}>
      <div className="stone-card-header">
        <h3>{stone.english_name || 'Unknown'}</h3>
        <p className="stone-thai">{stone.thai_name}</p>
      </div>
      
      <div className="stone-card-body">
        {stone.hex_code && (
          <div className="stone-color-preview" style={{ backgroundColor: stone.hex_code }}></div>
        )}
        
        {colors.length > 0 && (
          <div className="stone-colors">
            <small>Colors: {colors.join(', ')}</small>
          </div>
        )}
        
        {stone.days && (
          <div className="stone-info">
            <small><strong>Days:</strong> {stone.days}</small>
          </div>
        )}
        
        {stone.months && (
          <div className="stone-info">
            <small><strong>Months:</strong> {stone.months}</small>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoneCard;
