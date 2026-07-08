// src/utils/detect-platform.js
// Maps known AI platform hostnames to our internal platform keys.
// Falls back to 'general' for any unknown site.

const PLATFORM_MAP = {
  "chat.openai.com": "chatgpt",
  "chatgpt.com": "chatgpt",
  "claude.ai": "claude",
  "www.midjourney.com": "midjourney",
  "midjourney.com": "midjourney",
  "gemini.google.com": "gemini",
  "bard.google.com": "gemini",
  "perplexity.ai": "general",
  "poe.com": "general",
  "you.com": "general",
  "copilot.microsoft.com": "general",
};

/**
 * detectPlatform — given a hostname string, returns the platform key.
 * @param {string} hostname - e.g. "claude.ai"
 * @returns {string} platform key — 'chatgpt' | 'claude' | 'midjourney' | 'gemini' | 'general'
 */
export function detectPlatform(hostname) {
  return PLATFORM_MAP[hostname] ?? "general";
}
