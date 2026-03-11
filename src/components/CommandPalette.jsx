import { useDraggable } from '@dnd-kit/core';
import CommandBlock from './CommandBlock.jsx';

const COMMAND_TYPES = ['move', 'turnLeft', 'turnRight'];

const PALETTE_BLOCKS = COMMAND_TYPES.map((type) => ({
  id: `palette-${type}`,
  type,
}));

export default function CommandPalette({ onAddCommand }) {
  return (
    <div className="command-palette">
      <h3 className="palette-title">Commands</h3>
      <p className="palette-hint">Click or drag commands into the queue</p>
      <div className="palette-blocks">
        {PALETTE_BLOCKS.map(({ id, type }) => (
          <DraggableBlock
            key={id}
            id={id}
            type={type}
            onAddCommand={onAddCommand}
          />
        ))}
      </div>
    </div>
  );
}

function DraggableBlock({ id, type, onAddCommand }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { type, source: 'palette' },
  });
  const handleClick = () => {
    if (onAddCommand) onAddCommand(type);
  };
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`Add ${type} command`}
    >
      <CommandBlock type={type} isDragging={isDragging} />
    </div>
  );
}
