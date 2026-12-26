import OpenAI from "openai";

// Accept both the Gemini OpenAI-compatible endpoint and the OpenAI API.
// Gemini remains the preferred default because it has a free API tier.
const geminiApiKey =
  process.env.GEMINI_API_KEY ??
  process.env.AI_API_KEY ??
  process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
const openAiApiKey = process.env.OPENAI_API_KEY;
const apiKey = geminiApiKey ?? openAiApiKey;

const baseURL =
  process.env.AI_BASE_URL ??
  process.env.AI_INTEGRATIONS_OPENAI_BASE_URL ??
  (geminiApiKey
    ? "https://generativelanguage.googleapis.com/v1beta/openai/"
    : undefined);

if (!apiKey) {
  throw new Error(
    "Missing AI API key. Set GEMINI_API_KEY (recommended), AI_API_KEY, or OPENAI_API_KEY in the backend environment.",
  );
}

export const openai = new OpenAI({
  apiKey,
  ...(baseURL ? { baseURL } : {}),
});
