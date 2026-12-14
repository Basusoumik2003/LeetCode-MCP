import { leetcode } from "../lib/leetcode.js";

export async function getUserStats(username: string) {
  const query = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      submitStats {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
  `;

  const response = await leetcode.post(
    "",
    {
      query,
      variables: { username }
    }
  );

  return response.data.data;
}
