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
