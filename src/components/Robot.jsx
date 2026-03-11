/**
 * Robot with a clear forward direction: body circle + triangular "nose" that points
 * the way it's facing. Rotated so it works in any orientation.
 */
const ROTATION = { up: 0, right: 90, down: 180, left: 270 };

export default function Robot({ direction }) {
  const deg = ROTATION[direction] ?? 0;
  return (
    <div
      className="robot robot-svg-wrapper"
      role="img"
      aria-label={`Robot facing ${direction}`}
      style={{ transform: `rotate(${deg}deg)` }}
    >
      <svg
        className="robot-svg"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body */}
        <circle cx="16" cy="16" r="10" className="robot-body" />
        {/* Direction indicator: triangle pointing up (nose) */}
        <path
          d="M16 6 L22 14 L10 14 Z"
          className="robot-nose"
        />
        {/* Eyes */}
        <circle cx="12" cy="14" r="2" className="robot-eye" />
        <circle cx="20" cy="14" r="2" className="robot-eye" />
      </svg>
    </div>
  );
}
