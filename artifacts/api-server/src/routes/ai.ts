import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/ai/status", (_req, res) => {
  const configured = Boolean(
    process.env.GEMINI_API_KEY ||
      process.env.AI_API_KEY ||
      process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  );

  res.json({
    name: "LexAI Engine",
    provider: process.env.AI_PROVIDER || "gemini",
    model: process.env.AI_MODEL || "gemini-2.5-flash",
    configured,
  });
});

export default router;
