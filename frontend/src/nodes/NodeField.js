// NodeField.js

import { useState } from 'react';

export const NodeTextField = ({ label, value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%', userSelect: 'none' }}>
      <span style={{ fontSize: '11px', fontWeight: '600', color: '#9ca3af', letterSpacing: '0.3px' }}>
        {label}
      </span>
      <input 
        type="text" 
        value={value} 
        onChange={onChange} 
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          width: '100%',
          padding: '8px 12px',
          fontSize: '12px',
          backgroundColor: '#111827',
          color: '#f3f4f6',
          border: isFocused ? '1px solid #6366f1' : '1px solid #374151',
          borderRadius: '6px',
          outline: 'none',
          boxShadow: isFocused ? '0 0 0 2.5px rgba(99, 102, 241, 0.25)' : 'none',
          transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
          fontFamily: 'inherit'
        }}
      />
    </label>
  );
};

export const NodeSelectField = ({ label, value, options, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%', userSelect: 'none' }}>
      <span style={{ fontSize: '11px', fontWeight: '600', color: '#9ca3af', letterSpacing: '0.3px' }}>
        {label}
      </span>
      <select 
        value={value} 
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          width: '100%',
          padding: '8px 12px',
          fontSize: '12px',
          backgroundColor: '#111827',
          color: '#f3f4f6',
          border: isFocused ? '1px solid #6366f1' : '1px solid #374151',
          borderRadius: '6px',
          outline: 'none',
          boxShadow: isFocused ? '0 0 0 2.5px rgba(99, 102, 241, 0.25)' : 'none',
          transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          fontFamily: 'inherit'
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} style={{ backgroundColor: '#111827' }}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};
