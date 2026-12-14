import OpenAI from "openai";
import { requireEnv } from "../config/env.js";

export const openrouter = new OpenAI({
  apiKey: requireEnv("OPENROUTER_API_KEY"),
  baseURL: "https://openrouter.ai/api/v1",
});
