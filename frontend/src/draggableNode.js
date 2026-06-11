// draggableNode.js

import { useState } from 'react';

const NODE_COLORS = {
  customInput: { border: '#6366f1', bg: 'rgba(99, 102, 241, 0.1)' },
  customOutput: { border: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
  llm: { border: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' },
  text: { border: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' }
};

export const DraggableNode = ({ type, label }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType };
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
    
    const theme = NODE_COLORS[type] || { border: '#9ca3af', bg: 'rgba(156, 163, 175, 0.1)' };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ 
          cursor: 'grab', 
          padding: '8px 16px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '8px',
          backgroundColor: '#1f2937',
          border: isHovered ? `1px solid ${theme.border}` : '1px solid #374151',
          boxShadow: isHovered 
            ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
            : '0 2px 4px rgba(0, 0, 0, 0.15)',
          transform: isHovered ? 'translateY(-1.5px)' : 'translateY(0)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          userSelect: 'none',
          gap: '8px',
          height: '38px'
        }} 
        draggable
      >
          {/* Subtle color dot indicator */}
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: theme.border,
            boxShadow: `0 0 6px ${theme.border}`
          }} />
          
          <span style={{ 
            color: '#f3f4f6', 
            fontSize: '13px', 
            fontWeight: '600',
            letterSpacing: '0.2px'
          }}>
            {label}
          </span>
      </div>
    );
  };