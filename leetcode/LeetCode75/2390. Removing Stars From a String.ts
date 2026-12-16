// https://leetcode.com/problems/removing-stars-from-a-string/?envType=study-plan-v2&envId=leetcode-75
function removeStars(s: string): string {
  // The input will be generated such that the operation is always possible.
  // It can be shown that the resulting string will always be unique.
  const stack: string[] = [];
  for (const str of s) {
    if (str === '*') {
      stack.pop();
      continue;
    }
    stack.push(str);
  }
  return stack.join('');
}
