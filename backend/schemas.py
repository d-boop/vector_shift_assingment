from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class NodePosition(BaseModel):
    x: float
    y: float

class Node(BaseModel):
    id: str
    type: Optional[str] = None
    position: Optional[NodePosition] = None
    data: Optional[Dict[str, Any]] = None

class Edge(BaseModel):
    id: str
    source: str
    target: str
    type: Optional[str] = None

class PipelineData(BaseModel):
    nodes: List[Node]
    edges: List[Edge]
