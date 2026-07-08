// Prompto Service Worker (Background Script)
// NOTE: This file currently serves as a placeholder for future features such as:
// - Cross-tab communication with the content script ("read inputs from active page")
// - Background API processing for larger tasks
// - Scheduled tasks or alarms

import { getLocalSettings, saveLocalSettings } from '../utils/storage.js';
import { DEFAULT_MODEL } from '../config.js';

// Set up basic installation lifecycle handler
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    // Initialize default local settings on first install
    const settings = await getLocalSettings();
    if (!settings.model) {
      await saveLocalSettings({ ...settings, model: DEFAULT_MODEL });
      console.log('Prompto installed: Default settings initialized.');
    }
  } else if (details.reason === 'update') {
    console.log(`Prompto updated to version ${chrome.runtime.getManifest().version}`);
  }
});
