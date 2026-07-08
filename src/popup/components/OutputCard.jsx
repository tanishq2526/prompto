import React from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';

const ERROR_MAP = {
  NO_API_KEY: 'API key is missing. Please add it in Settings.',
  INVALID_API_KEY: 'API key is invalid. Please check your Settings.',
  RATE_LIMIT: 'Rate limit exceeded. Please try again later.',
  EMPTY_RESPONSE: 'Received an empty response from the AI.',
};

const OutputCard = ({ output, error, warning, isLoading, onCopy, copied }) => {
  if (!output && !isLoading && !error) return null;

  if (error) {
    const errorMsg = ERROR_MAP[error] || error;
    return (
      <div style={{
        marginTop: '16px',
        padding: '16px',
        background: 'var(--coral-dim)',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--coral)',
        boxShadow: 'var(--glow)',
        position: 'relative'
      }}>
        <h3 style={{ marginBottom: '12px', color: 'var(--coral)', fontSize: '12px' }}>Error</h3>
        <div style={{ color: 'var(--coral)', whiteSpace: 'pre-wrap', fontSize: '13px', lineHeight: '1.5' }}>
          {errorMsg}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      marginTop: '16px',
      padding: '16px',
      background: 'var(--surface2)',
      borderRadius: 'var(--radius)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--glow)',
      position: 'relative'
    }}>
      <h3 style={{ marginBottom: '12px', color: 'var(--accent2)', fontSize: '12px' }}>Refined Prompt</h3>

      {warning && (
        <div style={{
          marginBottom: '12px', padding: '12px', background: 'rgba(255, 170, 0, 0.1)',
          borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255, 170, 0, 0.5)',
          color: '#ffaa00', fontSize: '12px', lineHeight: '1.4'
        }}>
          ⚠️ {warning}
        </div>
      )}
      
      {isLoading ? (
        <div style={{ animation: 'pulse 1.5s infinite', color: 'var(--text3)' }}>
          Gemini is working its magic...
        </div>
      ) : (
        <div style={{ color: 'var(--text)', whiteSpace: 'pre-wrap', fontSize: '13px', lineHeight: '1.5' }}>
          {output}
        </div>
      )}

      {!isLoading && output && (
        <button 
          onClick={onCopy}
          style={{
            position: 'absolute', top: '12px', right: '12px',
            background: 'var(--surface3)', border: '1px solid var(--border2)',
            color: copied ? 'var(--green)' : 'var(--text2)', 
            padding: '6px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '4px', transition: '0.2s'
          }}
        >
          {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
          <span style={{ fontSize: '10px' }}>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      )}

      {!isLoading && output && (
        <div style={{ marginTop: '12px', fontSize: '10px', color: 'var(--text3)', lineHeight: '1.4' }}>
          Prompto uses AI and may occasionally change the meaning or intent of your prompt. Please review the improved version before using it.
        </div>
      )}
    </div>
  );
};

export default OutputCard;
