import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import CommandBlock from './CommandBlock.jsx';

/** Right sidebar: "Your program" + scrollable list of queued commands */
export function CommandQueueList({
  queue,
  setQueue,
  runState,
  currentStepIndex,
}) {
  const ids = queue.map((item) => item.id);

  const handleRemove = (id) => {
    setQueue(queue.filter((item) => item.id !== id));
  };

  return (
    <div className="command-queue-list-wrapper">
      <h3 className="queue-title">Your program</h3>
      <div className="queue-list-scroll">
        {queue.length > 0 ? (
          <SortableContext items={ids} strategy={verticalListSortingStrategy}>
            {queue.map((item, index) => (
              <SortableQueueItem
                key={item.id}
                item={item}
                index={index}
                isActive={currentStepIndex === index}
                runState={runState}
                onRemove={() => handleRemove(item.id)}
              />
            ))}
          </SortableContext>
        ) : (
          <p className="queue-list-empty">No commands yet</p>
        )}
      </div>
    </div>
  );
}

/** Center: drop zone + Run / Reset / Step buttons */
export function CommandQueueDropZone({
  queue,
  runState,
  onRun,
  onReset,
  onStep,
}) {
  const { setNodeRef, isOver } = useDroppable({ id: 'queue' });
  const isRunning = runState === 'running';

  return (
    <div className="command-queue-drop-wrapper">
      <div
        ref={setNodeRef}
        className={`queue-drop-zone ${isOver ? 'over' : ''}`}
      >
        <p className="queue-drop-hint">Drag commands here!</p>
      </div>
      <div className="queue-actions">
        <button
          type="button"
          className="btn btn-run"
          onClick={onRun}
          disabled={isRunning || queue.length === 0}
        >
          Run
        </button>
        <button
          type="button"
          className="btn btn-reset"
          onClick={onReset}
          disabled={isRunning}
        >
          Reset
        </button>
        <button
          type="button"
          className="btn btn-step"
          onClick={onStep}
          disabled={isRunning || queue.length === 0}
        >
          Step
        </button>
      </div>
    </div>
  );
}

function SortableQueueItem({ item, index, isActive, runState, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
    data: { source: 'queue', type: item.type, index },
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`queue-item ${isActive && runState === 'running' ? 'active' : ''} ${isDragging ? 'dragging' : ''}`}
      {...attributes}
      {...listeners}
    >
      <CommandBlock
        type={item.type}
        onRemove={onRemove}
        isDragging={isDragging}
      />
    </div>
  );
}

/** Read-only list of commands: "Fastest path" solution */
export function FastestPathList({ path }) {
  return (
    <div className="command-queue-list-wrapper fastest-path-wrapper">
      <h3 className="queue-title">Fastest path</h3>
      <div className="queue-list-scroll">
        {path && path.length > 0 ? (
          path.map((type, index) => (
            <div key={`fastest-${index}`} className="queue-item queue-item-readonly">
              <CommandBlock type={type} />
            </div>
          ))
        ) : (
          <p className="queue-list-empty">Run to see optimal solution</p>
        )}
      </div>
    </div>
  );
}

export { arrayMove };
