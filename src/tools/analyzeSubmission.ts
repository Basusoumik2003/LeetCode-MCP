export function analyzeSubmission(
  problem: string,
  code: string
) {
  const feedback: string[] = [];

  let timeComplexity = "Unknown";
  let spaceComplexity = "Unknown";
  let score = 5;

  if (code.includes("Map") || code.includes("HashMap")) {
    feedback.push("Good use of HashMap.");
    timeComplexity = "O(n)";
    spaceComplexity = "O(n)";
    score += 2;
  }

  if (code.includes("for") && code.match(/for/g)?.length! >= 2) {
    feedback.push("Nested loops detected. May be O(n²).");
    timeComplexity = "O(n²)";
    score -= 1;
  }

  if (code.length < 50) {
    feedback.push("Solution appears incomplete.");
    score -= 2;
  }

  return {
    problem,
    timeComplexity,
    spaceComplexity,
    score,
    feedback,
  };
}