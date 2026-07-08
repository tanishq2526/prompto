// src/utils/diff.js
// Simple word-level diff algorithm.
// Returns an array of { text, type } objects where type is:
//   'equal'   — word unchanged
//   'added'   — word appears in refined but not original
//   'removed' — word appears in original but not refined

/**
 * computeDiff — compares two strings word by word.
 * Uses a basic LCS (Longest Common Subsequence) approach.
 * @param {string} original
 * @param {string} refined
 * @returns {{ text: string, type: 'equal'|'added'|'removed' }[]}
 */
export function computeDiff(original, refined) {
  // Split into word tokens preserving spaces
  const oldWords = original.trim().split(/(\s+)/);
  const newWords = refined.trim().split(/(\s+)/);

  // Build LCS matrix
  const m = oldWords.length;
  const n = newWords.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (oldWords[i - 1] === newWords[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Trace back to produce diff tokens
  const result = [];
  let i = m,
    j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && oldWords[i - 1] === newWords[j - 1]) {
      result.unshift({ text: oldWords[i - 1], type: "equal" });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      result.unshift({ text: newWords[j - 1], type: "added" });
      j--;
    } else {
      result.unshift({ text: oldWords[i - 1], type: "removed" });
      i--;
    }
  }

  return result;
}

/**
 * diffStats — returns summary counts from a diff result.
 * @param {ReturnType<typeof computeDiff>} diff
 * @returns {{ added: number, removed: number, unchanged: number, changePercent: number }}
 */
export function diffStats(diff) {
  const words = diff.filter((t) => !/^\s+$/.test(t.text)); // ignore whitespace tokens
  const added = words.filter((t) => t.type === "added").length;
  const removed = words.filter((t) => t.type === "removed").length;
  const unchanged = words.filter((t) => t.type === "equal").length;
  const total = unchanged + Math.max(added, removed);
  const changePercent =
    total > 0 ? Math.round(((added + removed) / (total * 2)) * 100) : 0;
  return { added, removed, unchanged, changePercent };
}
