// https://leetcode.com/problems/determine-if-two-strings-are-close/?envType=study-plan-v2&envId=leetcode-75
function closeStrings(word1: string, word2: string): boolean {
  if (word1.length !== word2.length) return false;
  const map1 = createMap(word1);
  const map2 = createMap(word2);

  if (map1.size !== map2.size) return false;
  for (const str of map1.keys()) {
    if (!map2.has(str)) return false;
  }

  const values1 = [...map1.values()].sort((a, b) => a - b);
  const values2 = [...map2.values()].sort((a, b) => a - b);
  for (let i = 0; i < values1.length; i++) {
    if (values1[i] !== values2[i]) return false;
  }

  return true;
}

function createMap(word: string) {
  const map = new Map<string, number>();
  for (const str of word) {
    map.set(str, (map.get(str) ?? 0) + 1);
  }
  return map;
}
