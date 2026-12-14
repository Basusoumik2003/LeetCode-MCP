const hints: Record<string, string> = {
  "Two Sum":
    "Try storing previously seen numbers in a HashMap for O(1) lookup.",

  "Valid Anagram":
    "Count character frequencies and compare them.",

  "Best Time to Buy and Sell Stock":
    "Track the minimum price seen so far while iterating.",

  "Contains Duplicate":
    "A Set can help detect duplicates efficiently."
};

export function generateHint(problem: string) {
  return {
    problem,
    hint:
      hints[problem] ||
      "Break the problem into smaller subproblems and look for patterns."
  };
}