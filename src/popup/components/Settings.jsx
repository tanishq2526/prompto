import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { getLocalSettings, saveLocalSettings } from '../../utils/storage.js';
import { DEFAULT_MODEL } from '../../config.js';

const Settings = ({ apiKey, onSave, onClose }) => {
  const [keyInput, setKeyInput] = useState(apiKey || '');
  const [model, setModel] = useState(DEFAULT_MODEL);

  useEffect(() => {
    getLocalSettings().then(settings => {
      if (settings.model) setModel(settings.model);
    });
  }, []);

  const handleSave = async () => {
    const currentSettings = await getLocalSettings();
    await saveLocalSettings({ ...currentSettings, model });
    onSave(keyInput);
    onClose();
  };

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(8, 8, 16, 0.8)', backdropFilter: 'blur(4px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100
    }}>
      <div style={{
        background: 'var(--surface)', padding: '24px', borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)', width: '80%', maxWidth: '320px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h3 style={{ margin: 0, color: 'var(--text)' }}>Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>
        
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', color: 'var(--text2)', marginBottom: '8px' }}>
            Gemini Free API Key
          </label>
          <input 
            type="password" 
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="AIzaSy..."
            style={{
              width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)',
              background: 'var(--surface2)', border: '1px solid var(--border)',
              color: 'var(--text)', outline: 'none'
            }}
          />
          <p style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '8px', lineHeight: '1.4' }}>
            Your API key is stored locally in your browser's extension storage and is never sent anywhere except directly to Google's Gemini API. It is not encrypted at rest — avoid using this extension on a shared or public computer.
          </p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', color: 'var(--text2)', marginBottom: '8px' }}>
            Gemini Model
          </label>
          <select 
            value={model}
            onChange={(e) => setModel(e.target.value)}
            style={{
              width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)',
              background: 'var(--surface2)', border: '1px solid var(--border)',
              color: 'var(--text)', outline: 'none'
            }}
          >
            <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
            <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
          </select>
        </div>

        <button 
          onClick={handleSave}
          style={{
            width: '100%', padding: '10px', background: 'var(--accent)',
            color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)',
            cursor: 'pointer', fontWeight: 'bold'
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default Settings;
