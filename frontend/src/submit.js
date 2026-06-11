// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { parsePipeline } from './api';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const [isHovered, setIsHovered] = useState(false);
    const [isActive, setIsActive] = useState(false);

    const handleSubmit = async () => {
        try {
            const data = await parsePipeline(nodes, edges);
            
            alert(
                `Pipeline Parsed Successfully!\n\n` +
                `• Number of Nodes: ${data.num_nodes}\n` +
                `• Number of Edges: ${data.num_edges}\n` +
                `• Is DAG: ${data.is_dag ? 'Yes (Acyclic)' : 'No (Contains Cycles)'}`
            );
        } catch (error) {
            console.error('Error parsing pipeline:', error);
            alert(`Failed to parse pipeline: ${error.message}`);
        }
    };

    const buttonStyle = {
        padding: '12px 28px',
        fontSize: '15px',
        fontWeight: '600',
        color: '#ffffff',
        background: isHovered 
            ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' 
            : 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        boxShadow: isHovered 
            ? '0 10px 15px -3px rgba(79, 70, 229, 0.4), 0 4px 6px -4px rgba(79, 70, 229, 0.4)' 
            : '0 4px 6px -1px rgba(79, 70, 229, 0.2), 0 2px 4px -2px rgba(79, 70, 229, 0.2)',
        transform: isActive ? 'scale(0.97)' : (isHovered ? 'translateY(-2px)' : 'translateY(0)'),
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        outline: 'none',
        letterSpacing: '0.5px'
    };

    return (
        <div style={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '0',
            background: 'transparent'
        }}>
            <button 
                type="button" 
                onClick={handleSubmit}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                    setIsHovered(false);
                    setIsActive(false);
                }}
                onMouseDown={() => setIsActive(true)}
                onMouseUp={() => setIsActive(false)}
                style={buttonStyle}
            >
                Submit Pipeline
            </button>
        </div>
    );
}
