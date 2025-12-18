'use client';

import React, { useState, useEffect, useRef } from 'react';

interface ScoreSliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  showInput?: boolean;
  label?: string;
}

export default function ScoreSlider({
  value,
  onChange,
  disabled = false,
  showInput = true,
  label
}: ScoreSliderProps) {
  const [localValue, setLocalValue] = useState<string>(value.toString());

  useEffect(() => {
    setLocalValue(value.toString());
  }, [value]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    onChange(val);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
  };

  const handleInputBlur = () => {
    let val = parseFloat(localValue);
    if (isNaN(val)) val = 0;
    if (val < 0) val = 0;
    if (val > 5) val = 5;
    // Round to 1 decimal
    val = Math.round(val * 10) / 10;
    setLocalValue(val.toString());
    onChange(val);
  };

  // Calculate color for the thumb/value based on score (Red -> Yellow -> Green)
  const getColor = (score: number) => {
    if (score < 2.5) return 'text-red-500';
    if (score < 4) return 'text-yellow-500';
    return 'text-green-500';
  };
  
  const getGradientPercentage = (score: number) => {
    return (score / 5) * 100;
  };

  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{label}</label>}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 h-6 flex items-center">
          {/* Custom Track Background */}
          <div className="absolute w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 opacity-80"
              style={{ width: '100%' }} // Gradient is always full, but we could mask it if we wanted dynamic fill from left. For now, full gradient bar is better for "scale" context.
            />
          </div>
          
          {/* Native Range Input (Invisible but interactive) */}
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={value}
            onChange={handleSliderChange}
            disabled={disabled}
            className="absolute w-full h-6 opacity-0 cursor-pointer z-10"
            aria-label="Score Slider"
          />

          {/* Custom Thumb (Visual Only) */}
          <div 
             className={`absolute h-6 w-6 rounded-full bg-white border-2 shadow-md flex items-center justify-center transition-transform duration-75 pointer-events-none z-0 ${disabled ? 'bg-gray-100' : 'border-blue-500'}`}
             style={{ 
               left: `calc(${getGradientPercentage(value)}% - 12px)`
             }}
          >
             <div className={`w-2 h-2 rounded-full ${value >= 4 ? 'bg-green-500' : value >= 2.5 ? 'bg-yellow-500' : 'bg-red-500'}`} />
          </div>
        </div>

        {/* Manual Input Override */}
        {showInput && (
          <div className="w-20">
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={localValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              disabled={disabled}
              className={`w-full px-2 py-1 text-right font-mono font-bold border rounded focus:ring-2 focus:ring-blue-500 outline-none ${getColor(value)} dark:bg-gray-800 dark:border-gray-600`}
            />
          </div>
        )}
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
        <span>0 (Poor)</span>
        <span>2.5 (Average)</span>
        <span>5 (Excellent)</span>
      </div>
    </div>
  );
}
