// src/api/gemini.js
// Handles all communication with the Google Gemini API.
// Uses the OpenAI-compatible endpoint so switching providers later
// requires only changing ENDPOINT and model name.

import { getSystemPrompt } from "../prompts/index.js";
import { getApiKey, getLocalSettings } from "../utils/storage.js";
import { DEFAULT_MODEL } from "../config.js";

// The OpenAI-compatible Gemini endpoint
const ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

async function doFetch(apiKey, model, systemPrompt, rawPrompt) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 800,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: rawPrompt },
      ],
    }),
  });
  return response;
}

/**
 * refinePrompt — calls Gemini to transform a raw prompt into a refined one.
 *
 * @param {object} params
 * @param {string} params.rawPrompt  - the user's unrefined input
 * @param {string} params.platform   - 'chatgpt' | 'claude' | 'midjourney' | 'gemini' | 'general'
 * @param {string} params.tone       - 'creative' | 'technical' | 'concise' | 'formal'
 * @returns {Promise<{text: string, warning?: string}>}
 */
export async function refinePrompt({ rawPrompt, platform, tone }) {
  // 1. Get the user's stored API key
  const apiKey = await getApiKey();
  if (!apiKey) {
    throw new Error("NO_API_KEY");
  }

  // 1b. Get the selected model
  const settings = await getLocalSettings();
  const selectedModel = settings.model || DEFAULT_MODEL;

  // 2. Build the system prompt for this platform + tone combination
  const systemPrompt = getSystemPrompt(platform, tone, rawPrompt);

  // 3. Call the Gemini API
  let response = await doFetch(apiKey, selectedModel, systemPrompt, rawPrompt);
  let warning = undefined;

  // 4. Handle HTTP errors and retry
  if (!response.ok) {
    const isModelAccessError = response.status === 403 || response.status === 400 || response.status === 404;
    
    if (isModelAccessError && selectedModel !== DEFAULT_MODEL) {
      // Retry once with the default model
      response = await doFetch(apiKey, DEFAULT_MODEL, systemPrompt, rawPrompt);
      if (response.ok) {
        warning = `Your API key doesn't have access to ${selectedModel}. This request used ${DEFAULT_MODEL} instead — change it in Settings.`;
      }
    }
  }

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    if (response.status === 401) throw new Error("INVALID_API_KEY");
    if (response.status === 429) throw new Error("RATE_LIMIT");
    throw new Error(errData?.error?.message ?? `API_ERROR_${response.status}`);
  }

  // 5. Parse and return the refined prompt text
  const data = await response.json();
  const refined = data?.choices?.[0]?.message?.content?.trim();

  if (!refined) throw new Error("EMPTY_RESPONSE");
  return { text: refined, warning };
}
