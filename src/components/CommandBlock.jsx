const LABELS = {
  move: 'Move',
  turnLeft: 'Turn left',
  turnRight: 'Turn right',
};

const ICONS = {
  move: '⬆️',
  turnLeft: '↺',
  turnRight: '↻',
};

export default function CommandBlock({ type, onRemove, isDragging, ...rest }) {
  const label = LABELS[type] ?? type;
  const icon = ICONS[type] ?? '•';
  return (
    <div
      className={`command-block command-block-${type} ${isDragging ? 'dragging' : ''}`}
      {...rest}
    >
      <span className="command-block-icon" aria-hidden>{icon}</span>
      <span className="command-block-label">{label}</span>
      {onRemove && (
        <button
          type="button"
          className="command-block-remove"
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          aria-label={`Remove ${label}`}
        >
          ×
        </button>
      )}
    </div>
  );
}
