/**
 * Level templates: grid size grows with level index (level 1 = smallest).
 * Goal (worm) and obstacle (rock) positions are randomized when the level is loaded.
 * direction: 'up' | 'right' | 'down' | 'left'
 */
export const LEVELS = [
  {
    id: 1,
    title: 'Find the worm!',
    rows: 4,
    cols: 4,
    start: { row: 0, col: 0, direction: 'right' },
    obstacleCount: 0,
  },
  {
    id: 2,
    title: 'Go around the rocks',
    rows: 5,
    cols: 5,
    start: { row: 0, col: 0, direction: 'right' },
    obstacleCount: 2,
  },
  {
    id: 3,
    title: 'Find the worm',
    rows: 6,
    cols: 6,
    start: { row: 0, col: 0, direction: 'down' },
    obstacleCount: 4,
  },
  {
    id: 4,
    title: 'Maze runner',
    rows: 8,
    cols: 8,
    start: { row: 0, col: 0, direction: 'right' },
    obstacleCount: 8,
  },
];

export function getLevelByIndex(index) {
  return LEVELS[index] ?? LEVELS[0];
}

/**
 * Returns a random cell that is not the start position.
 */
function getRandomGoal(rows, cols, start) {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === start.row && c === start.col) continue;
      cells.push({ row: r, col: c });
    }
  }
  return cells[Math.floor(Math.random() * cells.length)];
}

/**
 * Returns random obstacle positions that do not overlap start or goal.
 * @param {number} rows
 * @param {number} cols
 * @param {{ row: number, col: number }} start
 * @param {{ row: number, col: number }} goal
 * @param {number} count
 * @returns {{ row: number, col: number }[]}
 */
function getRandomObstacles(rows, cols, start, goal, count) {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r === start.row && c === start.col) || (r === goal.row && c === goal.col)) continue;
      cells.push({ row: r, col: c });
    }
  }
  // Fisher–Yates shuffle then take first `count`
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  return cells.slice(0, Math.min(count, cells.length));
}

/**
 * Builds a playable level config with random goal (worm) and obstacle (rock) positions.
 */
export function generateLevelConfig(template) {
  const { obstacleCount, ...rest } = template;
  const goal = getRandomGoal(template.rows, template.cols, template.start);
  const obstacles = getRandomObstacles(
    template.rows,
    template.cols,
    template.start,
    goal,
    obstacleCount ?? 0
  );
  return { ...rest, goal, obstacles };
}
