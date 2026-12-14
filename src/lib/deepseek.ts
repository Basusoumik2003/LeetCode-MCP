
import OpenAI from "openai";
import { requireEnv } from "../config/env.js";

export const deepseek = new OpenAI({
  apiKey: requireEnv("DEEPSEEK_API_KEY"),
  baseURL: "https://api.deepseek.com",
});
