import dotenv from "dotenv";
import { resolve } from "node:path";
import { z } from "zod";

// Load the conventional root file first. The src/.env fallback preserves the
// layout used by the current project during local development.
dotenv.config({ quiet: true });
if (!process.env.OPENROUTER_API_KEY && !process.env.DEEPSEEK_API_KEY) {
  dotenv.config({ path: resolve(process.cwd(), "src", ".env"), quiet: true });
}

const envSchema = z.object({
  OPENROUTER_API_KEY: z.preprocess(
    (value) => value === "" ? undefined : value,
    z.string().min(1).optional()
  ),
  DEEPSEEK_API_KEY: z.preprocess(
    (value) => value === "" ? undefined : value,
    z.string().min(1).optional()
  ),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HTTP_TIMEOUT_MS: z.coerce.number().int().positive().default(15_000),
});

export const env = envSchema.parse(process.env);

export function requireEnv(name: "OPENROUTER_API_KEY" | "DEEPSEEK_API_KEY") {
  const value = env[name];
  if (!value) {
    throw new Error(`${name} is not configured. Add it to .env or src/.env.`);
  }
  return value;
}
