import React, { useState, useEffect } from 'react';
import '../styles/StoneDetail.css';

const StoneDetail = ({ stone, onClose }) => {
  const [colorDetails, setColorDetails] = useState([]);
  const [dayDetails, setDayDetails] = useState([]);
  const [monthDetails, setMonthDetails] = useState([]);

  useEffect(() => {
    // Parse and display stone details
    if (stone.colors) {
      const colorIds = typeof stone.colors === 'string'
        ? stone.colors.split(/[\s,]+/).filter(Boolean)
        : stone.colors;
      setColorDetails(colorIds);
    }

    if (stone.days) {
      const dayIds = typeof stone.days === 'string'
        ? stone.days.split(/[\s,]+/).filter(Boolean)
        : stone.days;
      setDayDetails(dayIds);
    }

    if (stone.months) {
      const monthIds = typeof stone.months === 'string'
        ? stone.months.split(/[\s,]+/).filter(Boolean)
        : stone.months;
      setMonthDetails(monthIds);
    }
  }, [stone]);

  return (
    <div className="stone-detail-overlay" onClick={onClose}>
      <div className="stone-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="stone-detail-header">
          <h2>{stone.english_name}</h2>
          <p className="stone-detail-thai">{stone.thai_name}</p>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <div className="stone-detail-content">
          {stone.hex_code && (
            <div className="detail-color-preview" style={{ backgroundColor: stone.hex_code }}></div>
          )}

          <div className="detail-section">
            <h3>Basic Information</h3>
            <p><strong>ID:</strong> {stone.id}</p>
            {stone.type && <p><strong>Type:</strong> {stone.type}</p>}
            {stone.origin && <p><strong>Origin:</strong> {stone.origin}</p>}
          </div>

          {colorDetails.length > 0 && (
            <div className="detail-section">
              <h3>Colors</h3>
              <p>{colorDetails.join(', ')}</p>
            </div>
          )}

          {dayDetails.length > 0 && (
            <div className="detail-section">
              <h3>Lucky Days</h3>
              <p>{dayDetails.join(', ')}</p>
            </div>
          )}

          {monthDetails.length > 0 && (
            <div className="detail-section">
              <h3>Lucky Months</h3>
              <p>{monthDetails.join(', ')}</p>
            </div>
          )}

          {stone.tzodiacs && (
            <div className="detail-section">
              <h3>Thai Zodiacs</h3>
              <p>{stone.tzodiacs}</p>
            </div>
          )}

          {stone.goodAstrology && (
            <div className="detail-section">
              <h3>Good Astrology</h3>
              <p>{stone.goodAstrology}</p>
            </div>
          )}

          {stone.ezodiacs && (
            <div className="detail-section">
              <h3>Astrological Signs</h3>
              <p>{stone.ezodiacs}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoneDetail;
