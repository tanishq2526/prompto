// src/utils/storage.js
// Wrapper helpers around chrome.storage.sync so the rest of the app
// doesn't have to deal with callback/promise boilerplate.

const HISTORY_KEY = "promptHistory";
const API_KEY_KEY = "geminiKey";
const SETTINGS_KEY = "settings";
const MAX_HISTORY = 20;

// ── API Key ──────────────────────────────────────────────────────────────────

/** Save the user's Gemini API key */
export function saveApiKey(key) {
  return chrome.storage.sync.set({ [API_KEY_KEY]: key });
}

/** Get the stored Gemini API key (returns null if not set) */
export async function getApiKey() {
  const result = await chrome.storage.sync.get(API_KEY_KEY);
  return result[API_KEY_KEY] ?? null;
}

// ── History ───────────────────────────────────────────────────────────────────

/** Load the full prompt history array (up to MAX_HISTORY items) */
export async function getHistory() {
  const result = await chrome.storage.local.get(HISTORY_KEY);
  return result[HISTORY_KEY] ?? [];
}

/**
 * Save a new prompt pair to the front of history.
 * Trims to MAX_HISTORY items automatically.
 * @param {{ original: string, refined: string, platform: string, tone: string, timestamp: number }} entry
 */
export async function saveToHistory(entry) {
  const history = await getHistory();
  const newHistory = [entry, ...history].slice(0, MAX_HISTORY);
  try {
    await chrome.storage.local.set({ [HISTORY_KEY]: newHistory });
  } catch (error) {
    throw new Error("Failed to save history: Storage quota exceeded or unavailable.");
  }
}

/** Remove a specific history entry by its timestamp */
export async function removeFromHistory(timestamp) {
  const history = await getHistory();
  const filtered = history.filter((item) => item.timestamp !== timestamp);
  return chrome.storage.local.set({ [HISTORY_KEY]: filtered });
}

/** Wipe the entire prompt history */
export function clearHistory() {
  return chrome.storage.local.remove(HISTORY_KEY);
}

/** Migrate history from sync to local once */
export async function migrateHistoryIfNeeded() {
  const result = await chrome.storage.local.get("migrated_v2");
  if (!result.migrated_v2) {
    const syncResult = await chrome.storage.sync.get(HISTORY_KEY);
    if (syncResult[HISTORY_KEY]) {
      await chrome.storage.local.set({ [HISTORY_KEY]: syncResult[HISTORY_KEY] });
      await chrome.storage.sync.remove(HISTORY_KEY);
    }
    await chrome.storage.local.set({ migrated_v2: true });
  }
}

// ── Settings ──────────────────────────────────────────────────────────────────

/** Load user settings (default tone, default platform) */
export async function getSettings() {
  const result = await chrome.storage.sync.get(SETTINGS_KEY);
  return (
    result[SETTINGS_KEY] ?? {
      defaultTone: "creative",
      defaultPlatform: "general",
    }
  );
}

/** Save user settings */
export function saveSettings(settings) {
  return chrome.storage.sync.set({ [SETTINGS_KEY]: settings });
}

// ── Local Settings ────────────────────────────────────────────────────────────

const SETTINGS_LOCAL_KEY = "promptoSettings";

export async function getLocalSettings() {
  const result = await chrome.storage.local.get(SETTINGS_LOCAL_KEY);
  return result[SETTINGS_LOCAL_KEY] ?? {};
}

export function saveLocalSettings(settings) {
  return chrome.storage.local.set({ [SETTINGS_LOCAL_KEY]: settings });
}

