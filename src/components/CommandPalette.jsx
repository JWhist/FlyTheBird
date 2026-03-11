import { useDraggable } from '@dnd-kit/core';
import CommandBlock from './CommandBlock.jsx';

const COMMAND_TYPES = ['move', 'turnLeft', 'turnRight'];

const PALETTE_BLOCKS = COMMAND_TYPES.map((type) => ({
  id: `palette-${type}`,
  type,
}));

export default function CommandPalette() {
  return (
    <div className="command-palette">
      <h3 className="palette-title">Commands</h3>
      <p className="palette-hint">Drag commands into the queue</p>
      <div className="palette-blocks">
        {PALETTE_BLOCKS.map(({ id, type }) => (
          <DraggableBlock key={id} id={id} type={type} />
        ))}
      </div>
    </div>
  );
}

function DraggableBlock({ id, type }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { type, source: 'palette' },
  });
  return (
    <div ref={setNodeRef} {...listeners} {...attributes}>
      <CommandBlock type={type} isDragging={isDragging} />
    </div>
  );
}
