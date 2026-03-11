/**
 * Top-down race car: tapered body, front/rear wings, cockpit, four wheels, headlights at front.
 * Rotated to face up/right/down/left.
 */
const ROTATION = { up: 0, right: 90, down: 180, left: 270 };

export default function Car({ direction }) {
  const deg = ROTATION[direction] ?? 0;
  return (
    <div
      className="car car-svg-wrapper"
      role="img"
      aria-label={`Car facing ${direction}`}
      style={{ transform: `rotate(${deg}deg)` }}
    >
      <svg
        className="car-svg"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Front wing */}
        <rect x="4" y="1" width="24" height="4" rx="1" className="car-body" />
        {/* Main body (tapered: narrow at front, wider at back) */}
        <path
          d="M 10 5 L 22 5 L 24 24 L 8 24 Z"
          className="car-body"
        />
        {/* Rear wing */}
        <rect x="6" y="26" width="20" height="3" rx="0.5" className="car-body" />
        {/* Rear wing struts */}
        <rect x="13" y="24" width="2" height="2.5" className="car-wheel" />
        <rect x="17" y="24" width="2" height="2.5" className="car-wheel" />
        {/* Cockpit */}
        <rect x="12" y="11" width="8" height="12" rx="2" className="car-cockpit" />
        {/* Wheels (four) */}
        <rect x="5" y="8" width="3" height="6" rx="1.5" className="car-wheel" />
        <rect x="24" y="8" width="3" height="6" rx="1.5" className="car-wheel" />
        <rect x="5" y="18" width="3" height="6" rx="1.5" className="car-wheel" />
        <rect x="24" y="18" width="3" height="6" rx="1.5" className="car-wheel" />
        {/* Headlights on front wing */}
        <circle cx="11" cy="3" r="1.5" className="car-headlight" />
        <circle cx="21" cy="3" r="1.5" className="car-headlight" />
      </svg>
    </div>
  );
}
