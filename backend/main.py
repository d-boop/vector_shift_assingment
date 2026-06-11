from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from schemas import PipelineData
from utils import check_dag

app = FastAPI()

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, adjust if production security is needed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline_data: PipelineData):
    is_dag = check_dag(pipeline_data.nodes, pipeline_data.edges)
    
    return {
        'num_nodes': len(pipeline_data.nodes),
        'num_edges': len(pipeline_data.edges),
        'is_dag': is_dag
    }
