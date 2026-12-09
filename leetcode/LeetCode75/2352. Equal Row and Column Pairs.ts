// https://leetcode.com/problems/equal-row-and-column-pairs/?envType=study-plan-v2&envId=leetcode-75
function equalPairs(grid: number[][]): number {
  const map = new Map<string, number>();
  let answer = 0;

  for (let i = 0; i < grid.length; i++) {
    let row = grid[i].join(',');
    map.set(row, (map.get(row) ?? 0) + 1);
  }

  for (let i = 0; i < grid.length; i++) {
    let col = [];
    for (let j = 0; j < grid[i].length; j++) {
      col.push(grid[j][i]);
    }
    answer += map.get(col.join(',')) ?? 0;
  }

  return answer;
}
