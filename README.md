# Prompto ✨

> Transform messy ideas into clear, platform-optimized AI prompts.

## Overview

**Prompto** is a Chrome Extension built to help users refine raw prompts before sending them to AI tools like ChatGPT, Claude, Gemini, and Midjourney.

Users can paste an unstructured idea, select a target platform and tone, and receive a cleaner, more effective prompt in seconds.

---

## Key Features

### Core Features
- ⚡ Prompt Refinement using Google Gemini
- 🎯 Platform-Specific Optimization
- 🎭 Tone Selection (Creative, Technical, Concise, Formal)
- 🔍 Automatic Platform Detection
- 📋 Prompt History
- 💉 Smart Prompt Injection
- 🔄 Original vs Refined Diff View

### Planned Features
- ⭐ Favorite Prompts
- 📦 Prompt Templates
- 📊 Clarity Score
- 🌍 Multi-language Support
- 👥 Team Workspace
- 🔑 Bring Your Own API Key

---

## User Flow

```text
Raw Prompt
    ↓
Select Platform + Tone
    ↓
Gemini Refines Prompt
    ↓
Review Output
    ↓
Copy / Inject Prompt
```

---

## Tech Stack

| Layer | Technology |
|---------|-----------|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Extension | Chrome Manifest V3 |
| AI Engine | Gemini 2.5 Flash |
| Storage | chrome.storage.sync |
| Future Auth | Supabase |
| Future Payments | Stripe |

---

## Architecture

```text
User Input
    ↓
Prompt Analyzer
    ↓
System Prompt Builder
    ↓
Gemini API
    ↓
Output Formatter
    ↓
History & Smart Inject
```

---

## Project Structure

```text
Prompto/
├── public/
├── src/
│   ├── popup/
│   ├── content/
│   ├── background/
│   ├── api/
│   ├── prompts/
│   ├── utils/
│   └── styles/
├── manifest.json
├── vite.config.js
└── package.json
```

---

## Supported Platforms

- ChatGPT
- Claude
- Gemini
- Midjourney
- General AI Mode

---

## Future Roadmap

### Phase 1
- Extension foundation
- UI development
- Storage integration

### Phase 2
- Gemini integration
- Platform detection
- Prompt history

### Phase 3
- Smart injection
- Diff view
- Chrome Web Store release

### Phase 4
- Templates
- Team collaboration
- Monetization

---

## GitHub Repository

Repository: https://github.com/tanishq2526/prompto.git

---

## Vision

Prompto aims to become a lightweight AI companion that improves prompt quality across major AI platforms while keeping the experience fast, minimal, and accessible.
