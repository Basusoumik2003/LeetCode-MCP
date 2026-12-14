import { leetcode } from "../lib/leetcode.js";

export async function getDailyProblem() {
  const query = `
  query questionOfToday {
    activeDailyCodingChallengeQuestion {
      question {
        title
        titleSlug
        difficulty
      }
    }
  }
  `;

  const response = await leetcode.post("", { query });

  return response.data.data.activeDailyCodingChallengeQuestion.question;
}
