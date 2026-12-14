import { z } from "zod";

export const codeReviewSchema = z.object({
  score: z.number().min(0).max(10),
  timeComplexity: z.string(),
  spaceComplexity: z.string(),
  strengths: z.array(z.string()),
  issues: z.array(z.string()),
  suggestions: z.array(z.string()),
  edgeCases: z.array(z.string()),
});

export type CodeReview = z.infer<typeof codeReviewSchema>;
