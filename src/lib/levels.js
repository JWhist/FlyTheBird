/**
 * Level templates: grid size grows with level index (level 1 = smallest).
 * Goal (school) and obstacle (building) positions are randomized when the level is loaded.
 * direction: 'up' | 'right' | 'down' | 'left'
 */
export const LEVELS = [
  {
    id: 1,
    title: 'Drive to school!',
    rows: 4,
    cols: 4,
    start: { row: 0, col: 0, direction: 'right' },
    obstacleCount: 0,
  },
  {
    id: 2,
    title: 'Drive to school',
    rows: 5,
    cols: 5,
    start: { row: 0, col: 0, direction: 'right' },
    obstacleCount: 4,
  },
  {
    id: 3,
    title: 'Drive to school',
    rows: 6,
    cols: 6,
    start: { row: 0, col: 0, direction: 'down' },
    obstacleCount: 8,
  },
  {
    id: 4,
    title: 'Drive to school',
    rows: 8,
    cols: 8,
    start: { row: 0, col: 0, direction: 'right' },
    obstacleCount: 16,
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

const NEIGHBORS = [
  { row: -1, col: 0 },
  { row: 1, col: 0 },
  { row: 0, col: -1 },
  { row: 0, col: 1 },
];

/**
 * Returns true if there is a path from start to goal avoiding obstacles (BFS).
 * @param {number} rows
 * @param {number} cols
 * @param {{ row: number, col: number }} start
 * @param {{ row: number, col: number }} goal
 * @param {{ row: number, col: number }[]} obstacles
 */
function hasPath(rows, cols, start, goal, obstacles) {
  const blocked = new Set(obstacles.map((o) => `${o.row},${o.col}`));
  const visited = new Set();
  const queue = [{ row: start.row, col: start.col }];
  visited.add(`${start.row},${start.col}`);

  while (queue.length > 0) {
    const { row, col } = queue.shift();
    if (row === goal.row && col === goal.col) return true;
    for (const d of NEIGHBORS) {
      const r = row + d.row;
      const c = col + d.col;
      if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
      const key = `${r},${c}`;
      if (visited.has(key) || blocked.has(key)) continue;
      visited.add(key);
      queue.push({ row: r, col: c });
    }
  }
  return false;
}

const MAX_LEVEL_GENERATION_ATTEMPTS = 100;

/**
 * Builds a playable level config with random goal (school) and obstacle (building) positions.
 * Regenerates until there is a path from start to goal.
 */
export function generateLevelConfig(template) {
  const { obstacleCount, rows, cols, start, ...rest } = template;
  const startPos = { row: start.row, col: start.col };
  const count = obstacleCount ?? 0;

  for (let attempt = 0; attempt < MAX_LEVEL_GENERATION_ATTEMPTS; attempt++) {
    const goal = getRandomGoal(rows, cols, start);
    const obstacles = getRandomObstacles(rows, cols, start, goal, count);
    if (hasPath(rows, cols, startPos, goal, obstacles)) {
      return { ...rest, rows, cols, start, goal, obstacles };
    }
  }

  // Fallback: no obstacles so path always exists
  const goal = getRandomGoal(rows, cols, start);
  return { ...rest, rows, cols, start, goal, obstacles: [] };
}
