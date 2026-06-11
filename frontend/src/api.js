// api.js
const BASE_URL = 'http://localhost:8000';

/**
 * Sends nodes and edges to the backend to parse the pipeline and check for cycles.
 * @param {Array} nodes 
 * @param {Array} edges 
 * @returns {Promise<{num_nodes: number, num_edges: number, is_dag: boolean}>}
 */
export const parsePipeline = async (nodes, edges) => {
    const response = await fetch(`${BASE_URL}/pipelines/parse`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
};
