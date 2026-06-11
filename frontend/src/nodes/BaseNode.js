// BaseNode.js

import React from 'react';

const THEMES = {
  Input: { border: '#6366f1', headerBg: 'rgba(99, 102, 241, 0.15)', text: '#818cf8', icon: '📥' },
  Output: { border: '#10b981', headerBg: 'rgba(16, 185, 129, 0.15)', text: '#34d399', icon: '📤' },
  LLM: { border: '#8b5cf6', headerBg: 'rgba(139, 92, 246, 0.15)', text: '#a78bfa', icon: '🤖' },
  Text: { border: '#f59e0b', headerBg: 'rgba(245, 158, 11, 0.15)', text: '#fbbf24', icon: '📝' }
};

export const BaseNode = ({ title, description, width, height, handlesBefore, children }) => {
  const theme = THEMES[title] || { border: '#4b5563', headerBg: 'rgba(75, 85, 99, 0.15)', text: '#9ca3af', icon: '⚙️' };

  return (
    <div style={{
      width: width || 220,
      minHeight: height || 90,
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      backdropFilter: 'blur(12px)',
      border: `1.5px solid ${theme.border}`,
      borderRadius: '12px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.4)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'visible',
      transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
      color: '#f3f4f6'
    }}>
      {/* Target handles positioned on left */}
      {handlesBefore}
      
      {/* Node Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 14px',
        background: theme.headerBg,
        borderBottom: `1px solid ${theme.border}`,
        borderTopLeftRadius: '10px',
        borderTopRightRadius: '10px',
        userSelect: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '14px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>{theme.icon}</span>
          <span style={{
            fontSize: '13px',
            fontWeight: '700',
            color: '#ffffff',
            letterSpacing: '0.2px'
          }}>
            {title}
          </span>
        </div>
        <span style={{
          fontSize: '9px',
          fontWeight: '700',
          color: theme.text,
          backgroundColor: 'rgba(0, 0, 0, 0.25)',
          padding: '2px 6px',
          borderRadius: '4px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          {title}
        </span>
      </div>

      {/* Node Content Body */}
      <div style={{
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        flexGrow: 1
      }}>
        {description && (
          <div style={{
            fontSize: '11px',
            color: '#9ca3af',
            lineHeight: '1.4'
          }}>
            {description}
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {children}
        </div>
      </div>
    </div>
  );
};
