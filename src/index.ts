import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";


import { getDailyProblem } from "./tools/dailyProblem.js";
import { getUserStats } from "./tools/userStats.js";
import { analyzeSubmission } from "./tools/analyzeSubmission.js";
import { generateHint } from "./tools/generateHint.js";
import { getProblemBySlug } from "./tools/getProblemBySlug.js";
import { createStudyPlan } from "./tools/createStudyPlan.js";
import { getCompanyQuestions } from "./tools/getCompanyQuestions.js";
import { getWeakTopics } from "./tools/getWeakTopics.js";
import { aiCodeReview } from "./tools/aiCodeReview.js";


const server = new McpServer({
  name: "leetcode-mcp",
  version: "1.0.0",
});

server.tool(
  "get_daily_problem",
  "Get today's LeetCode daily challenge",
  {},
  async () => {
    const problem = await getDailyProblem();

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(problem, null, 2),
        },
      ],
    };
  }
);

//Tool 2

server.tool(
  "get_user_stats",
  "Get LeetCode user statistics",
  {
    username: z.string(),
  },
  async ({ username }) => {
    const stats = await getUserStats(username);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(stats, null, 2),
        },
      ],
    };
  }
);

//Tool 3

server.tool(
  "generate_hint",
  "Generate hint for a LeetCode problem",
  {
    problem: z.string(),
  },
  async ({ problem }) => {
    const hint = generateHint(problem);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(hint, null, 2),
        },
      ],
    };
  }
);

//Tool 4

server.tool(
  "analyze_submission",
  "Analyze a coding submission",
  {
    problem: z.string(),
    code: z.string(),
  },
  async ({ problem, code }) => {
    const result = analyzeSubmission(problem, code);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  }
);

// Tool 5

server.tool(
  "get_problem_by_slug",
  "Get a LeetCode problem by slug",
  {
    slug: z.string(),
  },
  async ({ slug }) => {
    const problem = await getProblemBySlug(slug);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(problem, null, 2),
        },
      ],
    };
  }
);

// Tool 6

server.tool(
  "create_study_plan",
  "Generate a LeetCode study plan",
  {
    goal: z.string(),
    days: z.number(),
  },
  async ({ goal, days }) => {
    const studyPlan = createStudyPlan({
      goal,
      days,
    });

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            studyPlan,
            null,
            2
          ),
        },
      ],
    };
  }
);

// Tool 7
server.tool(
  "get_company_questions",
  "Get frequently asked LeetCode questions by company",
  {
    company: z.string(),
  },
  async ({ company }) => {
    const result =
      getCompanyQuestions(company);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            result,
            null,
            2
          ),
        },
      ],
    };
  }
);


// Tool 8
server.tool(
  "get_weak_topics",
  "Identify weak LeetCode topics",
  {
    username: z.string(),
  },
  async ({ username }) => {
    const result = getWeakTopics(username);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  }
);


server.tool(
  "ai_code_review",
  "Review a LeetCode solution",
  {
    problem: z.string(),
    code: z.string(),
  },
  async ({ problem, code }) => {
    const result = await aiCodeReview(problem, code);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            result,
            null,
            2
          ),
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();

await server.connect(transport);

console.error("LeetCode MCP Server Started");
