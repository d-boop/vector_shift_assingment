import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      width: '100vw',
      backgroundColor: '#0b0f19',
      color: '#f3f4f6'
    }}>
      {/* Header */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        height: '70px',
        backgroundColor: '#111827',
        borderBottom: '1px solid #1f2937',
        zIndex: 10,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            fontSize: '22px',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.5px'
          }}>
            VectorShift
          </span>
          <span style={{
            fontSize: '12px',
            fontWeight: '600',
            color: '#9ca3af',
            backgroundColor: '#1f2937',
            padding: '3px 8px',
            borderRadius: '6px',
            border: '1px solid #374151',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Builder
          </span>
        </div>
        <SubmitButton />
      </header>

      {/* Main Workspace */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <PipelineToolbar />
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
