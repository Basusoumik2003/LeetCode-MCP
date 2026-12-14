const companyQuestions: Record<string, string[]> = {
  Amazon: [
    "Two Sum",
    "LRU Cache",
    "Merge Intervals",
    "Word Ladder",
    "Number of Islands"
  ],

  Google: [
    "Word Search",
    "Alien Dictionary",
    "Course Schedule",
    "Trapping Rain Water"
  ],

  Meta: [
    "Valid Palindrome",
    "Binary Tree Level Order Traversal",
    "Clone Graph"
  ]
};

export function getCompanyQuestions(
  company: string
) {
  return {
    company,
    questions:
      companyQuestions[company] ||
      ["No questions available"],
  };
}