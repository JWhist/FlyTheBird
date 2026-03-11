/**
 * Pure game logic: movement, collision, win/crash.
 * direction: 'up' | 'right' | 'down' | 'left'
 */

const DIRECTION_DELTA = {
  up: { row: -1, col: 0 },
  right: { row: 0, col: 1 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
};

const TURN_LEFT = {
  up: 'left',
  left: 'down',
  down: 'right',
  right: 'up',
};

const TURN_RIGHT = {
  up: 'right',
  right: 'down',
  down: 'left',
  left: 'up',
};

/**
 * @param {{ row: number, col: number }} position
 * @param {'up'|'right'|'down'|'left'} direction
 * @returns {{ row: number, col: number }}
 */
export function getNextPosition(position, direction) {
  const d = DIRECTION_DELTA[direction];
  return {
    row: position.row + d.row,
    col: position.col + d.col,
  };
}

/**
 * Check if (row, col) is within grid and not an obstacle.
 * Returns 'win' if it's the goal, 'crash' if obstacle or out of bounds, 'ok' otherwise.
 *
 * @param {number} row
 * @param {number} col
 * @param {{ rows: number, cols: number, goal: { row: number, col: number }, obstacles: Array<{ row: number, col: number }> }} gridConfig
 * @returns {'ok'|'win'|'crash'}
 */
export function getCellStatus(row, col, gridConfig) {
  const { rows, cols, goal, obstacles } = gridConfig;
  if (row < 0 || row >= rows || col < 0 || col >= cols) return 'crash';
  if (goal.row === row && goal.col === col) return 'win';
  if (obstacles.some((o) => o.row === row && o.col === col)) return 'crash';
  return 'ok';
}

/**
 * Execute a single command. Does not mutate robot.
 *
 * @param {{ position: { row: number, col: number }, direction: string }} robot
 * @param {'move'|'turnLeft'|'turnRight'} command
 * @param {{ rows: number, cols: number, goal: { row: number, col: number }, obstacles: Array<{ row: number, col: number }> }} gridConfig
 * @returns {{ robot: { position: { row: number, col: number }, direction: string }, status: 'ok'|'win'|'crash' }}
 */
export function executeCommand(robot, command, gridConfig) {
  if (command === 'turnLeft') {
    return {
      robot: {
        ...robot,
        direction: TURN_LEFT[robot.direction],
      },
      status: 'ok',
    };
  }
  if (command === 'turnRight') {
    return {
      robot: {
        ...robot,
        direction: TURN_RIGHT[robot.direction],
      },
      status: 'ok',
    };
  }
  // move
  const nextPos = getNextPosition(robot.position, robot.direction);
  const status = getCellStatus(nextPos.row, nextPos.col, gridConfig);
  return {
    robot: {
      ...robot,
      position: nextPos,
    },
    status,
  };
}

const COMMANDS = ['move', 'turnLeft', 'turnRight'];

/**
 * BFS for shortest sequence of commands from start to goal.
 * @param {{ rows: number, cols: number, goal: { row: number, col: number }, obstacles: Array<{ row: number, col: number }> }} gridConfig
 * @param {{ row: number, col: number }} startPosition
 * @param {'up'|'right'|'down'|'left'} startDirection
 * @returns {('move'|'turnLeft'|'turnRight')[] | null}
 */
export function getOptimalPath(gridConfig, startPosition, startDirection) {
  const robot = {
    position: { ...startPosition },
    direction: startDirection,
  };
  const visited = new Set();
  const key = (r) => `${r.position.row},${r.position.col},${r.direction}`;
  visited.add(key(robot));
  const queue = [{ robot: { ...robot, position: { ...robot.position } }, path: [] }];

  while (queue.length > 0) {
    const { robot: current, path } = queue.shift();
    for (const cmd of COMMANDS) {
      const { robot: nextRobot, status } = executeCommand(current, cmd, gridConfig);
      const k = key(nextRobot);
      if (visited.has(k)) continue;
      if (status === 'win') return [...path, cmd];
      if (status === 'crash') continue;
      visited.add(k);
      queue.push({
        robot: nextRobot,
        path: [...path, cmd],
      });
    }
  }
  return null;
}
