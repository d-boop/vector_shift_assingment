// NodeHandle.js

import React from 'react';
import { Handle, Position } from 'reactflow';

const POSITION_MAP = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

export const NodeHandle = ({ nodeId, id, handleType, position, style }) => {
  const defaultHandleStyle = {
    width: '12px',
    height: '12px',
    backgroundColor: '#6366f1',
    border: '2.5px solid #111827',
    boxShadow: '0 0 6px #6366f1, 0 0 12px rgba(99, 102, 241, 0.4)',
    transition: 'transform 0.1s ease, background-color 0.1s ease',
    zIndex: 20
  };

  return (
    <Handle
      type={handleType}
      position={POSITION_MAP[position]}
      id={`${nodeId}-${id}`}
      style={{
        ...defaultHandleStyle,
        ...style
      }}
    />
  );
};
