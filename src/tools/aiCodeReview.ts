// import { deepseek } from "../lib/deepseek.js";

// export async function aiCodeReview(
//   problem: string,
//   code: string
// ) {
//   const prompt = `
// Review this LeetCode solution.

// Problem:
// ${problem}

// Code:
// ${code}

// Return ONLY valid JSON:

// {
//   "score": number,
//   "timeComplexity": "",
//   "spaceComplexity": "",
//   "strengths": [],
//   "issues": [],
//   "suggestions": [],
//   "edgeCases": []
// }
// `;

//   const response =
//     await deepseek.chat.completions.create({
//       model: "deepseek-chat",
//       messages: [
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//       temperature: 0.2,
//     });

//   return JSON.parse(
//     response.choices[0].message.content!
//   );
// }



import { openrouter } from "../lib/openrouter.js";
import { codeReviewSchema } from "../ai/schemas/codeReview.js";

export async function aiCodeReview(
  problem: string,
  code: string
) {
  const response =
    await openrouter.chat.completions.create({
      model: "openrouter/free",

      messages: [
        {
          role: "user",
          content: `
Review this LeetCode solution.

Problem:
${problem}

Code:
${code}

Return ONLY valid JSON:
{
  "score": number,
  "timeComplexity": "",
  "spaceComplexity": "",
  "strengths": [],
  "issues": [],
  "suggestions": [],
  "edgeCases": []
}
          `,
        },
      ],

      temperature: 0.2,
    });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("The AI provider returned an empty code review.");
  }

  // Models occasionally wrap JSON in a markdown fence despite the prompt.
  const json = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/)?.[1] ?? content;
  const parsed: unknown = JSON.parse(json);
  return codeReviewSchema.parse(parsed);
}
