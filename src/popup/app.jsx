import React, { useState, useEffect } from 'react';
import Settings from './components/Settings.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import OutputCard from './components/OutputCard.jsx';
import DiffView from './components/DiffView.jsx';
import { Settings as SettingsIcon, History, Sparkles } from 'lucide-react';
import { getApiKey, saveApiKey, getHistory, saveToHistory, removeFromHistory, migrateHistoryIfNeeded } from '../utils/storage.js';
import { refinePrompt } from '../api/gemini.js';
import { detectPlatform } from '../utils/detect-platform.js';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [history, setHistory] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    migrateHistoryIfNeeded().then(() => {
      Promise.all([getApiKey(), getHistory()]).then(([key, hist]) => {
        setApiKey(key || '');
        setHistory(hist);
        setIsLoaded(true);
      });
    });
  }, []);
  
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [warning, setWarning] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const [tone, setTone] = useState('auto');

  // Auto-detect AI platform logic
  const [platform, setPlatform] = useState('auto');
  useEffect(() => {
    if (typeof chrome === 'undefined' || !chrome.tabs) return;

    const checkTab = (tab) => {
      if (tab && tab.url) {
        try {
          const hostname = new URL(tab.url).hostname;
          let detected = detectPlatform(hostname);
          if (detected === 'general') detected = 'auto';
          setPlatform(detected);
        } catch (e) {
          // ignore invalid urls
        }
      }
    };

    const updateFromActiveTab = () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        checkTab(tabs[0]);
      });
    };

    updateFromActiveTab();

    const onActivated = (activeInfo) => {
      chrome.tabs.get(activeInfo.tabId, (tab) => checkTab(tab));
    };
    
    const onUpdated = (tabId, changeInfo, tab) => {
      if (tab.active && changeInfo.url) {
        checkTab(tab);
      }
    };

    chrome.tabs.onActivated.addListener(onActivated);
    chrome.tabs.onUpdated.addListener(onUpdated);

    return () => {
      chrome.tabs.onActivated.removeListener(onActivated);
      chrome.tabs.onUpdated.removeListener(onUpdated);
    };
  }, []);

  const handleRefine = async () => {
    if (!input.trim()) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    setIsLoading(true);
    setCopied(false);
    setError(null);
    setWarning(null);
    try {
      const { text: result, warning: apiWarning } = await refinePrompt({ rawPrompt: input, platform, tone });
      setOutput(result);
      if (apiWarning) setWarning(apiWarning);
      const entry = { original: input, refined: result, platform, tone, timestamp: Date.now() };
      await saveToHistory(entry);
      const newHistory = await getHistory();
      setHistory(newHistory);
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isLoaded) return null;

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxHeight: '600px', background: 'var(--bg)', color: 'var(--text)' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%' }}></div>
          <h1 style={{ color: '#fff', margin: 0, fontSize: '18px', fontWeight: 'bold', fontFamily: 'var(--display)' }}>Prompto</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'var(--surface)', borderRadius: '20px', border: '1px solid var(--border)' }}>
          <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '50%' }}></div>
          <span style={{ fontSize: '12px', color: 'var(--text)', textTransform: 'capitalize' }}>{platform === 'auto' ? 'Auto' : platform}</span>
        </div>
      </header>
      
      {/* Main Content */}
      <main style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        
        {/* PLATFORM LABEL */}
        <div style={{ fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px', color: 'var(--text2)', marginBottom: '12px', textTransform: 'uppercase' }}>PLATFORM</div>
        
        {/* Platform Chips */}
        <div className="no-scrollbar" style={{ display: 'flex', gap: '8px', marginBottom: '8px', overflowX: 'auto', overflowY: 'hidden', paddingBottom: '24px', paddingTop: '4px' }}>
          {['auto', 'chatgpt', 'claude', 'midjourney', 'gemini'].map(p => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '24px',
                border: '1px solid',
                borderColor: platform === p ? 'var(--accent)' : 'transparent',
                background: platform === p ? 'var(--surface3)' : 'var(--surface2)',
                color: platform === p ? '#fff' : 'var(--text2)',
                fontSize: '13px',
                fontWeight: '600',
                textTransform: 'capitalize',
                cursor: 'pointer',
                transition: 'all 0.2s',
                flexShrink: 0
              }}
            >
              <div style={{ width: '6px', height: '6px', background: platform === p ? 'var(--accent)' : 'var(--text3)', borderRadius: '50%' }}></div>
              {p}
            </button>
          ))}
        </div>

        {/* TONE LABEL */}
        <div style={{ fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px', color: 'var(--text2)', marginBottom: '12px', textTransform: 'uppercase' }}>TONE</div>
        
        {/* Tone Cards */}
        <div className="no-scrollbar" style={{ display: 'flex', gap: '10px', marginBottom: '8px', overflowX: 'auto', overflowY: 'hidden', paddingBottom: '24px', paddingTop: '4px' }}>
          {[
            { id: 'auto', label: 'Auto', icon: '✨' },
            { id: 'creative', label: 'Creative', icon: '✦' },
            { id: 'technical', label: 'Technical', icon: '⟨/⟩' },
            { id: 'concise', label: 'Concise', icon: '—' },
            { id: 'formal', label: 'Formal', icon: '◻' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTone(t.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '24px',
                border: '1px solid',
                borderColor: tone === t.id ? 'var(--accent-pink)' : 'transparent',
                background: tone === t.id ? 'rgba(227, 78, 121, 0.1)' : 'var(--surface2)',
                color: tone === t.id ? 'var(--accent-pink)' : 'var(--text2)',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
                flexShrink: 0
              }}
            >
              <span style={{ fontSize: '13px', opacity: tone === t.id ? 1 : 0.5 }}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Textarea container */}
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Drop your messy prompt here..."
            style={{
              width: '100%', minHeight: '140px', padding: '16px',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '16px', color: 'var(--text)',
              fontSize: '13px', resize: 'vertical', outline: 'none',
              fontFamily: 'var(--mono)',
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)'
            }}
          />
          <div style={{ position: 'absolute', bottom: '16px', left: '16px', color: 'var(--text3)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            ⌘↵ to refine
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleRefine}
          disabled={isLoading || !input.trim()}
          style={{
            width: '100%', padding: '14px', 
            background: 'var(--surface2)',
            color: 'var(--text2)', 
            border: '1px solid var(--border2)', 
            borderRadius: '16px',
            fontWeight: '600', display: 'flex', justifyContent: 'center', 
            alignItems: 'center', gap: '8px', 
            cursor: (isLoading || !input.trim()) ? 'not-allowed' : 'pointer',
            opacity: (isLoading || !input.trim()) ? 0.5 : 1,
            transition: 'all 0.3s ease'
          }}
        >
          <span style={{ color: 'var(--text)' }}>✦</span> {isLoading ? 'Refining...' : 'Refine Prompt'}
        </button>

        <OutputCard output={output} error={error} warning={warning} isLoading={isLoading} onCopy={handleCopy} copied={copied} />
        {!error && output && !isLoading && (
          <DiffView original={input} refined={output} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '12px 0', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <button style={{ background: 'none', border: 'none', color: 'var(--accent2)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
          <Sparkles size={18} />
          <span style={{ fontSize: '10px', fontWeight: 'bold' }}>Refine</span>
        </button>
        <button onClick={() => setShowHistory(true)} style={{ background: 'none', border: 'none', color: 'var(--text3)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
          <History size={18} />
          <span style={{ fontSize: '10px' }}>History</span>
        </button>
        <button onClick={() => setShowSettings(true)} style={{ background: 'none', border: 'none', color: 'var(--text3)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
          <SettingsIcon size={18} />
          <span style={{ fontSize: '10px' }}>Settings</span>
        </button>
      </nav>

      {/* Modals */}
      {showSettings && (
        <Settings 
          apiKey={apiKey} 
          onSave={async (key) => {
            await saveApiKey(key);
            setApiKey(key);
          }} 
          onClose={() => setShowSettings(false)} 
        />
      )}
      {showHistory && (
        <HistoryPanel 
          history={history} 
          onSelect={(txt) => { setOutput(txt); setShowHistory(false); }}
          onDelete={async (timestamp) => {
            await removeFromHistory(timestamp);
            const newHistory = await getHistory();
            setHistory(newHistory);
          }}
          onClose={() => setShowHistory(false)} 
        />
      )}
    </div>
  );
}

export default App;
