// toolbar.js

import { DraggableNode } from './draggableNode';
import { NODE_REGISTRY } from './nodes';

export const PipelineToolbar = () => {
    return (
        <div style={{
            padding: '16px 24px',
            backgroundColor: '#111827',
            borderBottom: '1px solid #1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            zIndex: 5
        }}>
            <span style={{
                fontSize: '13px',
                fontWeight: '600',
                color: '#9ca3af',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                whiteSpace: 'nowrap'
            }}>
                Nodes
            </span>
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '12px',
                alignItems: 'center'
            }}>
                {Object.entries(NODE_REGISTRY).map(([type, config]) => (
                    <DraggableNode key={type} type={type} label={config.toolbarLabel} />
                ))}
            </div>
        </div>
    );
};
