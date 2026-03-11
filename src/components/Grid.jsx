import Car from './Car.jsx';

function cellType(row, col, level, robotPosition) {
  const { start, goal, obstacles } = level;
  if (goal.row === row && goal.col === col) return 'goal';
  if (obstacles.some((o) => o.row === row && o.col === col)) return 'obstacle';
  return 'empty';
}

export default function Grid({ level, robot }) {
  const { rows, cols } = level;
  const { position, direction } = robot;

  return (
    <div
      className="grid-wrapper"
      style={{
        '--rows': rows,
        '--cols': cols,
      }}
    >
      <div className="grid-frame">
        <span className="grid-deco grid-deco-tl" aria-hidden>🌲</span>
        <span className="grid-deco grid-deco-tr" aria-hidden>🌲</span>
        <span className="grid-deco grid-deco-bl" aria-hidden>🌳</span>
        <span className="grid-deco grid-deco-br" aria-hidden>🌳</span>
        <span className="grid-deco grid-deco-ml" aria-hidden>🪴</span>
        <span className="grid-deco grid-deco-mr" aria-hidden>🪴</span>
        <div className="grid">
          {Array.from({ length: rows * cols }, (_, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;
            const type = cellType(row, col, level, position);
            const hasRobot = position.row === row && position.col === col;
            return (
              <div
                key={i}
                className={`cell cell-${type}`}
                data-row={row}
                data-col={col}
              >
                {type === 'goal' && <span className="cell-icon" aria-hidden>🏫</span>}
                {type === 'obstacle' && <span className="cell-icon" aria-hidden>🌳</span>}
                {hasRobot && <Car direction={direction} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
