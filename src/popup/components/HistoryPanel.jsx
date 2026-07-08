import React from 'react';
import { X, Copy, Trash2 } from 'lucide-react';

const HistoryPanel = ({ history, onClose, onSelect, onDelete }) => {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      background: 'var(--bg)', zIndex: 90, display: 'flex', flexDirection: 'column'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', borderBottom: '1px solid var(--border)' }}>
        <h3 style={{ margin: 0, color: 'var(--accent)' }}>History</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer' }}>
          <X size={18} />
        </button>
      </div>
      
      <div style={{ padding: '16px', overflowY: 'auto', flex: 1 }}>
        {history.length === 0 ? (
          <p style={{ color: 'var(--text3)', textAlign: 'center', marginTop: '20px' }}>No refined prompts yet.</p>
        ) : (
          history.map((item) => (
            <div key={item.timestamp} style={{
              padding: '12px', marginBottom: '12px', background: 'var(--surface2)',
              borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', position: 'relative'
            }}>
              <div onClick={() => onSelect(item.refined)} style={{ cursor: 'pointer', flex: 1, paddingRight: '20px' }}>
                <p style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '4px' }}>Original: {item.original.substring(0, 50)}...</p>
                <p style={{ fontSize: '13px', color: 'var(--text)' }}>{item.refined.substring(0, 80)}...</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); onDelete(item.timestamp); }} style={{
                position: 'absolute', top: '8px', right: '8px',
                background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer'
              }}>
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
