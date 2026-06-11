from collections import deque
from typing import List
from schemas import Node, Edge

def check_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    # Extract all node IDs (from both the nodes list and any referenced in edges)
    node_ids = {node.id for node in nodes}
    for edge in edges:
        node_ids.add(edge.source)
        node_ids.add(edge.target)
        
    # Initialize adjacency list and in-degrees
    adj_list = {node_id: [] for node_id in node_ids}
    indegree = {node_id: 0 for node_id in node_ids}
    
    # Build graph
    for edge in edges:
        u = edge.source
        v = edge.target
        adj_list[u].append(v)
        indegree[v] += 1
        
    # Queue for nodes with in-degree 0
    queue = deque([node_id for node_id in node_ids if indegree[node_id] == 0])
    
    visited_count = 0
    total_nodes = len(node_ids)
    
    # Process the queue
    while queue:
        curr = queue.popleft()
        visited_count += 1
        
        for neighbor in adj_list[curr]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)
                
    # If visited count equals total nodes, no cycles exist
    return visited_count == total_nodes
