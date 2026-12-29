import React, { useState, useEffect } from 'react';
import '../../css/PriceRangeSlider.css';

const PriceRangeSlider = ({ 
  min = 0, 
  max = 290,
  values = [0, 290],
  onChange
}) => {
  const [minValue, setMinValue] = useState(values[0]);
  const [maxValue, setMaxValue] = useState(values[1]);

  // Guarded useEffect to avoid unnecessary resets
  useEffect(() => {
    if (values[0] !== minValue || values[1] !== maxValue) {
      setMinValue(values[0]);
      setMaxValue(values[1]);
    }
  }, [values, minValue, maxValue]);

  const handleMinChange = (e) => {
    const newMin = Math.min(Number(e.target.value), maxValue - 1);
    if (newMin !== minValue) {
      setMinValue(newMin);
      onChange([newMin, maxValue]);
    }
  };

  const handleMaxChange = (e) => {
    const newMax = Math.max(Number(e.target.value), minValue + 1);
    if (newMax !== maxValue) {
      setMaxValue(newMax);
      onChange([minValue, newMax]);
    }
  };

  const formatValue = (value) => {
    if (value >= 100) {
      return `${(value / 100).toFixed(1)} Cr`;
    }
    return `${value} Lacs`;
  };

  const range = max - min || 1; // avoid division by zero
  const minPercent = ((minValue - min) / range) * 100;
  const maxPercent = ((maxValue - min) / range) * 100;


  return (
    <div className="toi-price-range">
      <div className="toi-price-header">
        <h4>Select Price Range</h4>
        <div className="toi-current-range">
          {formatValue(minValue)} - {formatValue(maxValue)}
        </div>
      </div>
      
      <div className="toi-slider-container">
        <div className="toi-slider-track">
          <div 
            className="toi-slider-range" 
            style={{
              left: `${minPercent}%`,
              width: `${Math.max(0, maxPercent - minPercent)}%`
            }}
          />
        </div>
        
        <input
          type="range"
          min={min}
          max={max}
          value={minValue}
          onChange={handleMinChange}
          className="toi-slider-thumb toi-thumb-left"
        />
        
        <input
          type="range"
          min={min}
          max={max}
          value={maxValue}
          onChange={handleMaxChange}
          className="toi-slider-thumb toi-thumb-right"
        />
        
        <div 
          className="toi-thumb-visible toi-left-thumb" 
          style={{ left: `${minPercent}%` }}
        >
          <div className="toi-thumb-tooltip">{formatValue(minValue)}</div>
        </div>
        
        <div 
          className="toi-thumb-visible toi-right-thumb" 
          style={{ left: `${maxPercent}%` }}
        >
          <div className="toi-thumb-tooltip">{formatValue(maxValue)}</div>
        </div>
      </div>
      
    
    </div>
  );
};

export default PriceRangeSlider;
