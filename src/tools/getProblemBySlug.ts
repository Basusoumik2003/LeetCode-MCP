import { leetcode } from "../lib/leetcode.js";

export async function getProblemBySlug(slug: string) {
  const query = `
    query selectProblem($titleSlug: String!) {
      question(titleSlug: $titleSlug) {
        title
        titleSlug
        difficulty
        likes
        dislikes
        content
      }
    }
  `;

  const response = await leetcode.post(
    "",
    {
      query,
      variables: {
        titleSlug: slug,
      },
    }
  );

  return response.data.data.question;
}
