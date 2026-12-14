interface StudyPlanRequest {
  goal: string;
  days: number;
}

export function createStudyPlan({
  goal,
  days,
}: StudyPlanRequest) {
  const topics = [
    "Arrays",
    "Hash Maps",
    "Two Pointers",
    "Sliding Window",
    "Binary Search",
    "Stacks",
    "Queues",
    "Linked Lists",
    "Trees",
    "BST",
    "Heaps",
    "Graphs",
    "Backtracking",
    "Dynamic Programming",
    "Greedy",
  ];

  const plan: Record<string, string> = {};

  for (let i = 0; i < days; i++) {
    plan[`Day ${i + 1}`] =
      topics[i % topics.length];
  }

  return {
    goal,
    duration: `${days} Days`,
    plan,
  };
}