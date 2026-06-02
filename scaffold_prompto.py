from pathlib import Path

base = Path(r't:\Prompto')

paths = [
    'src/popup/components',
    'src/popup/hooks',
    'src/popup/pages',
    'src/content/platform-detectors',
    'src/content/injectors',
    'src/background',
    'src/api',
    'src/prompts',
    'src/services',
    'src/utils',
    'src/styles',
    'src/assets/images',
    'public/icons',
]
for p in paths:
    (base / p).mkdir(parents=True, exist_ok=True)

files = {
    'package.json': '''{
  "name": "prompto",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.1",
    "vite": "^5.4.0"
  }
}
''',
    'vite.config.js': '''import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: true,
  },
});
''',
    '.env': 'VITE_API_URL=https://api.example.com\n',
    '.gitignore': 'node_modules\ndist\n.DS_Store\n.env\n',
    'README.md': '# Prompto\n\nA browser extension scaffold for generating prompts and injecting content into supported platforms.\n\n## Setup\n\n1. npm install\n2. npm run dev\n\n## Structure\n\n- `public/`: extension assets\n- `src/`: source code\n- `manifest.json`: extension manifest\n',
    'src/popup/App.jsx': '''import PopupPage from './pages/PopupPage';

export default function App() {
  return <PopupPage />;
}
''',
    'src/popup/main.jsx': '''import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '../styles/globals.css';
import '../styles/popup.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
''',
    'src/popup/pages/PopupPage.jsx': '''import PromptInput from '../components/PromptInput';
import PlatformSelector from '../components/PlatformSelector';
import ToneSelector from '../components/ToneSelector';
import OutputCard from '../components/OutputCard';
import DiffView from '../components/DiffView';
import HistoryPanel from '../components/HistoryPanel';

export default function PopupPage() {
  return (
    <main className="popup-page">
      <section className="controls">
        <PlatformSelector />
        <ToneSelector />
        <PromptInput />
      </section>
      <section className="results">
        <OutputCard />
        <DiffView />
        <HistoryPanel />
      </section>
    </main>
  );
}
''',
    'src/popup/components/PromptInput.jsx': '''export default function PromptInput() {
  return (
    <div className="prompt-input">
      <label htmlFor="prompt">Prompt</label>
      <textarea id="prompt" rows="5" placeholder="Enter a prompt..."></textarea>
    </div>
  );
}
''',
    'src/popup/components/PlatformSelector.jsx': '''export default function PlatformSelector() {
  return (
    <div className="platform-selector">
      <label htmlFor="platform">Platform</label>
      <select id="platform">
        <option value="chatgpt">ChatGPT</option>
        <option value="claude">Claude</option>
        <option value="gemini">Gemini</option>
        <option value="midjourney">Midjourney</option>
      </select>
    </div>
  );
}
''',
    'src/popup/components/ToneSelector.jsx': '''export default function ToneSelector() {
  return (
    <div className="tone-selector">
      <label htmlFor="tone">Tone</label>
      <select id="tone">
        <option value="professional">Professional</option>
        <option value="casual">Casual</option>
        <option value="creative">Creative</option>
      </select>
    </div>
  );
}
''',
    'src/popup/components/OutputCard.jsx': '''export default function OutputCard() {
  return (
    <div className="output-card">
      <h2>Output</h2>
      <pre>Generated prompt output will appear here.</pre>
    </div>
  );
}
''',
    'src/popup/components/DiffView.jsx': '''export default function DiffView() {
  return (
    <div className="diff-view">
      <h2>Diff</h2>
      <pre>Prompt changes and comparison appear here.</pre>
    </div>
  );
}
''',
    'src/popup/components/HistoryPanel.jsx': '''export default function HistoryPanel() {
  return (
    <div className="history-panel">
      <h2>History</h2>
      <p>Recent prompts and responses will show here.</p>
    </div>
  );
}
''',
    'src/popup/hooks/usePromptRefiner.js': '''import { useState } from 'react';

export default function usePromptRefiner() {
  const [refined, setRefined] = useState('');

  function refine(prompt) {
    const result = prompt.trim();
    setRefined(result);
    return result;
  }

  return { refined, refine };
}
''',
    'src/popup/hooks/useHistory.js': '''import { useState } from 'react';

export default function useHistory() {
  const [history, setHistory] = useState([]);

  function addEntry(entry) {
    setHistory((current) => [entry, ...current]);
  }

  return { history, addEntry };
}
''',
    'src/content/content.js': '''export function initContent() {
  console.log('Content script initialized');
}
''',
    'src/content/inject.js': '''export function injectScript(script) {
  const element = document.createElement('script');
  element.textContent = script;
  document.documentElement.appendChild(element);
  element.remove();
}
''',
    'src/content/platform-detectors/chatgpt.js': '''export function detectChatGPT() {
  return !!document.querySelector('[data-testid="chatgpt"]');
}
''',
    'src/content/platform-detectors/claude.js': '''export function detectClaude() {
  return window.location.href.includes('claude');
}
''',
    'src/content/platform-detectors/gemini.js': '''export function detectGemini() {
  return window.location.href.includes('gemini');
}
''',
    'src/content/platform-detectors/midjourney.js': '''export function detectMidjourney() {
  return window.location.href.includes('midjourney');
}
''',
    'src/content/injectors/chatgpt.js': '''export function injectChatGPT() {
  console.log('Injecting ChatGPT helper');
}
''',
    'src/content/injectors/claude.js': '''export function injectClaude() {
  console.log('Injecting Claude helper');
}
''',
    'src/content/injectors/gemini.js': '''export function injectGemini() {
  console.log('Injecting Gemini helper');
}
''',
    'src/content/injectors/generic.js': '''export function injectGeneric() {
  console.log('Injecting generic helper');
}
''',
    'src/background/service-worker.js': '''self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', () => {
  clients.claim();
});

self.addEventListener('message', (event) => {
  console.log('Service worker message', event.data);
});
''',
    'src/api/client.js': '''export async function apiFetch(path, options = {}) {
  const url = `${import.meta.env.VITE_API_URL}/${path}`;
  const response = await fetch(url, options);
  return response.json();
}
''',
    'src/api/parser.js': '''export function parseApiResponse(response) {
  return response?.data ?? response;
}
''',
    'src/prompts/chatgpt.js': '''export const chatgptPrompt = 'Create a helpful ChatGPT prompt based on the user input.';
''',
    'src/prompts/claude.js': '''export const claudePrompt = 'Create a Claude-compatible prompt based on the user input.';
''',
    'src/prompts/gemini.js': '''export const geminiPrompt = 'Create a Gemini-compatible prompt based on the user input.';
''',
    'src/prompts/midjourney.js': '''export const midjourneyPrompt = 'Create a Midjourney prompt for image generation.';
''',
    'src/prompts/general.js': '''export const generalPrompt = 'Create a polished prompt for an AI assistant.';
''',
    'src/services/prompt-refiner.js': '''export function refinePrompt(prompt, tone) {
  return `${tone} version of: ${prompt}`;
}
''',
    'src/services/history-service.js': '''const storageKey = 'prompto-history';

export function saveHistory(entry) {
  const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
  items.unshift(entry);
  localStorage.setItem(storageKey, JSON.stringify(items));
}

export function loadHistory() {
  return JSON.parse(localStorage.getItem(storageKey) || '[]');
}
''',
    'src/services/platform-service.js': 'export const platforms = ["chatgpt", "claude", "gemini", "midjourney"];
',
    'src/utils/storage.js': '''export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function load(key) {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
}
''',
    'src/utils/diff.js': '''export function diffText(oldText, newText) {
  return newText.split('\n').filter((line) => !oldText.includes(line));
}
''',
    'src/utils/constants.js': '''export const STORAGE_KEYS = {
  HISTORY: 'prompto-history',
};
''',
    'src/utils/helpers.js': '''export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
''',
    'src/styles/globals.css': ''':root {
  font-family: Inter, system-ui, sans-serif;
  color: #111827;
  background: #f8fafc;
}
body {
  margin: 0;
}
''',
    'src/styles/popup.css': '''.popup-page {
  padding: 16px;
}
.controls,
.results {
  display: grid;
  gap: 12px;
}
.prompt-input textarea {
  width: 100%;
}
.output-card,
.diff-view,
.history-panel {
  background: white;
  border-radius: 10px;
  padding: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}
''',
    'src/assets/images/.gitkeep': ''
}

for relative, content in files.items():
    target = base / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists():
        continue
    if isinstance(content, bytes):
        target.write_bytes(content)
    else:
        target.write_text(content, encoding='utf-8')

icons = {
    'public/icons/icon16.png': b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x10\x00\x00\x00\x10\x08\x06\x00\x00\x00\x1f\x15\xc4\x89\x00\x00\x00\x0cIDAT\x08\xd7c\xf8\xff\xff?\x03\x35\x00\x04\xfe\x02\xfeC\x82\x99\x02\x00\x00\x00\x00IEND\xaeB`\x82',
    'public/icons/icon48.png': b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x30\x00\x00\x00\x30\x08\x06\x00\x00\x00s\xf7\x8f\x01\x00\x00\x00\x0cIDAT\x08\xd7c\xf8\xff\xff?\x03\x35\x00\x06\xfe\x02\xfeB\x80\x9b\x9d\x00\x00\x00\x00IEND\xaeB`\x82',
    'public/icons/icon128.png': b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x80\x00\x00\x00\x80\x08\x06\x00\x00\x00\xca;\xaa\xae\x00\x00\x00\x0cIDAT\x08\xd7c\xf8\xff\xff?\x03\x35\x00\x06\xfe\x02\xfeB\x80\x9b\x9d\x00\x00\x00\x00IEND\xaeB`\x82',
}
for relative, content in icons.items():
    target = base / relative
    if target.exists():
        continue
    target.write_bytes(content)

print('Scaffold completed.')
