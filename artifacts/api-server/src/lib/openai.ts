import OpenAI from "openai";

// Provider-neutral client. Gemini's OpenAI-compatible endpoint is the default;
// AI_BASE_URL can point to another OpenAI-compatible service when needed.
const apiKey =
  process.env.GEMINI_API_KEY ??
  process.env.AI_API_KEY ??
  process.env.AI_INTEGRATIONS_OPENAI_API_KEY;

const baseURL =
  process.env.AI_BASE_URL ??
  process.env.AI_INTEGRATIONS_OPENAI_BASE_URL ??
  "https://generativelanguage.googleapis.com/v1beta/openai/";

if (!apiKey) {
  throw new Error(
    "Missing AI API key. Set GEMINI_API_KEY (recommended) or AI_API_KEY in the backend environment.",
  );
}

export const openai = new OpenAI({
  apiKey,
  baseURL,
});
