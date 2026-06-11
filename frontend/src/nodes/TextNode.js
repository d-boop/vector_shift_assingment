import React, { useMemo, useState } from 'react';
import { BaseNode } from './BaseNode';
import { NodeHandle } from './NodeHandle';
import { useNodeFields } from './useNodeFields';

const FIELDS_CONFIG = [
  {
    key: 'text',
    kind: 'text',
    label: 'Text',
    default: '{{input}}',
  }
];

export const TextNode = ({ id, data }) => {
  const { values, setFieldValue } = useNodeFields(id, data, FIELDS_CONFIG);
  const [isFocused, setIsFocused] = useState(false);
  
  const textValue = values.text || '';

  // 1. Dynamic dimensions based on input length
  const lines = textValue.split('\n');
  const maxLineLength = Math.max(...lines.map(line => line.length), 0);
  const nodeWidth = Math.max(220, Math.min(450, maxLineLength * 7.5 + 40));
  const nodeHeight = Math.max(90, Math.min(300, lines.length * 16 + 85));

  // 2. Parse JS variables surrounded by double curly brackets {{ variable }}
  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(textValue)) !== null) {
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    return matches;
  }, [textValue]);

  // Space target handles on left side dynamically
  const targetHandles = variables.map((varName, index) => {
    const N = variables.length;
    const topPercentage = ((index + 1) * 100) / (N + 1);
    return (
      <NodeHandle
        key={varName}
        nodeId={id}
        id={varName}
        handleType="target"
        position="left"
        style={{ top: `${topPercentage}%` }}
      />
    );
  });

  return (
    <BaseNode
      title="Text"
      width={nodeWidth}
      height={nodeHeight}
      handlesBefore={targetHandles}
    >
      <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%', userSelect: 'none' }}>
        <span style={{ fontSize: '11px', fontWeight: '600', color: '#9ca3af', letterSpacing: '0.3px' }}>
          Text
        </span>
        <textarea
          value={textValue}
          onChange={(e) => setFieldValue('text', e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={Math.max(2, lines.length)}
          style={{
            width: '100%',
            minHeight: '44px',
            padding: '8px 10px',
            fontSize: '12px',
            backgroundColor: '#111827',
            color: '#f3f4f6',
            border: isFocused ? '1px solid #f59e0b' : '1px solid #374151',
            borderRadius: '6px',
            outline: 'none',
            resize: 'none',
            boxShadow: isFocused ? '0 0 0 2.5px rgba(245, 158, 11, 0.25)' : 'none',
            transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
            fontFamily: 'inherit',
            lineHeight: '1.4'
          }}
        />
      </label>
      
      {/* Default source handle on right */}
      <NodeHandle
        nodeId={id}
        id="output"
        handleType="source"
        position="right"
      />
    </BaseNode>
  );
};
