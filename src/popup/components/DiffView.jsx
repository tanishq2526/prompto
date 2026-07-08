import React from 'react';
import { computeDiff, diffStats } from '../../utils/diff.js';

const DiffView = ({ original, refined }) => {
  if (!original || !refined) return null;
  const diff = computeDiff(original, refined);
  const stats = diffStats(diff);

  return (
    <div className="diff-view" style={{ marginTop: '16px', marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h3 style={{ margin: 0, color: 'var(--accent)', fontSize: '12px' }}>Changes</h3>
        <span style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'var(--mono)' }}>
          {stats.changePercent}% changed
        </span>
      </div>
      <div style={{
        padding: '12px',
        background: 'var(--surface3)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border2)',
        whiteSpace: 'pre-wrap',
        fontFamily: 'var(--mono)',
        fontSize: '12px',
        lineHeight: '1.5',
        overflowWrap: 'break-word'
      }}>
        {diff.map((token, index) => {
          let color = 'var(--text)';
          if (token.type === 'added') color = 'var(--green)';
          else if (token.type === 'removed') color = 'var(--coral)';
          
          return (
            <span key={index} style={{ color, textDecoration: token.type === 'removed' ? 'line-through' : 'none' }}>
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default DiffView;
