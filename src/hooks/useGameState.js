import { useState, useCallback } from 'react';
import { LEVELS, getLevelByIndex, generateLevelConfig } from '../lib/levels.js';
import { executeCommand } from '../lib/gameLogic.js';

const STEP_DELAY_MS = 500;

function initialRobot(level) {
  const { start } = level;
  return {
    position: { row: start.row, col: start.col },
    direction: start.direction,
  };
}

function makeGridConfig(level) {
  return {
    rows: level.rows,
    cols: level.cols,
    goal: level.goal,
    obstacles: level.obstacles,
  };
}

export function useGameState(initialLevelIndex = 0) {
  const [levelIndex, setLevelIndex] = useState(initialLevelIndex);
  const [levelConfig, setLevelConfig] = useState(() =>
    generateLevelConfig(getLevelByIndex(initialLevelIndex))
  );
  const level = levelConfig;
  const gridConfig = makeGridConfig(level);

  const [robot, setRobot] = useState(() => initialRobot(levelConfig));
  const [queue, setQueue] = useState([]);
  const [runState, setRunState] = useState('idle'); // idle | running | success | failure
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);

  const reset = useCallback(() => {
    setRobot(initialRobot(level));
    setQueue([]);
    setRunState('idle');
    setCurrentStepIndex(-1);
  }, [level]);

  const goToLevel = useCallback((index) => {
    const template = getLevelByIndex(index);
    const nextLevel = generateLevelConfig(template);
    setLevelIndex(index);
    setLevelConfig(nextLevel);
    setRobot(initialRobot(nextLevel));
    setQueue([]);
    setRunState('idle');
    setCurrentStepIndex(-1);
  }, []);

  const runQueue = useCallback(async () => {
    if (queue.length === 0 || runState === 'running') return;
    setRunState('running');
    let currentRobot = { ...robot, position: { ...robot.position } };
    const grid = gridConfig;

    for (let i = 0; i < queue.length; i++) {
      setCurrentStepIndex(i);
      setRobot(currentRobot);
      const { robot: nextRobot, status } = executeCommand(
        currentRobot,
        queue[i].type,
        grid
      );
      currentRobot = nextRobot;
      setRobot(currentRobot);

      if (status === 'win') {
        setRunState('success');
        setCurrentStepIndex(-1);
        return;
      }
      if (status === 'crash') {
        setRunState('failure');
        setCurrentStepIndex(-1);
        return;
      }
      await new Promise((r) => setTimeout(r, STEP_DELAY_MS));
    }
    setRunState('idle');
    setCurrentStepIndex(-1);
  }, [queue, robot, gridConfig, runState]);

  const stepOne = useCallback(() => {
    if (queue.length === 0 || runState === 'running') return;
    const nextIdx = currentStepIndex < 0 ? 0 : currentStepIndex + 1;
    if (nextIdx >= queue.length) return;
    setRunState('running');
    setCurrentStepIndex(nextIdx);
    const currentRobot = { ...robot, position: { ...robot.position } };
    const { robot: nextRobot, status } = executeCommand(
      currentRobot,
      queue[nextIdx].type,
      gridConfig
    );
    setRobot(nextRobot);
    if (status === 'win') {
      setRunState('success');
      setCurrentStepIndex(-1);
      return;
    }
    if (status === 'crash') {
      setRunState('failure');
      setCurrentStepIndex(-1);
      return;
    }
    // After this step, allow another step (or run) by going back to idle
    if (nextIdx === queue.length - 1) {
      setCurrentStepIndex(-1);
    }
    setRunState('idle');
  }, [queue, robot, currentStepIndex, gridConfig, runState]);

  return {
    level,
    levelIndex,
    levelCount: LEVELS.length,
    robot,
    queue,
    setQueue,
    runState,
    currentStepIndex,
    reset,
    runQueue,
    stepOne,
    goToLevel,
  };
}
