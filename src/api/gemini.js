// src/api/gemini.js
import { getSystemPrompt } from '../prompts/index.js'

const GEMINI_API_KEY = chrome.storage.sync.get('geminiKey')
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'

export async function refinePrompt({ rawPrompt, platform, tone }) {

    const systemPrompt = getSystemPrompt(platform, tone, rawPrompt)

    const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${GEMINI_API_KEY}`
        },
        body: JSON.stringify({
            model: 'gemini-2.5-flash',
            max_tokens: 800,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: rawPrompt }
            ]
        })
    })

    const data = await response.json()
    return data.choices[0].message.content.trim()
}