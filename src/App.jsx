import { useState } from 'react';
import { DndContext, DragOverlay, PointerSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useGameState } from './hooks/useGameState.js';
import Grid from './components/Grid.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import { CommandQueueList, CommandQueueDropZone, arrayMove } from './components/CommandQueue.jsx';
import CommandBlock from './components/CommandBlock.jsx';
import './App.css';

function App() {
  const {
    level,
    levelIndex,
    levelCount,
    robot,
    queue,
    setQueue,
    runState,
    currentStepIndex,
    reset,
    runQueue,
    stepOne,
    goToLevel,
  } = useGameState(0);

  const [activeDrag, setActiveDrag] = useState({ id: null, type: null });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveDrag({ id: null, type: null });
    if (!over) return;
    if (active.data.current?.source === 'palette') {
      const type = active.data.current.type;
      if (type && (over.id === 'queue' || queue.some((q) => q.id === over.id))) {
        setQueue([...queue, { id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2)}`, type }]);
      }
      return;
    }
    if (active.data.current?.source === 'queue') {
      const oldIndex = queue.findIndex((q) => q.id === active.id);
      const newIndex = over.id === 'queue' ? queue.length - 1 : queue.findIndex((q) => q.id === over.id);
      if (oldIndex >= 0 && newIndex >= 0 && oldIndex !== newIndex) {
        setQueue(arrayMove(queue, oldIndex, newIndex));
      }
    }
  };

  const handleDragStart = (event) => {
    const { active } = event;
    const type = active.data.current?.type ?? null;
    setActiveDrag({ id: active.id, type });
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Fly the Bird</h1>
        <p className="level-info">
          Level {levelIndex + 1} of {levelCount}: {level.title}
        </p>
        <div className="level-selector">
          {Array.from({ length: levelCount }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`btn-level ${i === levelIndex ? 'active' : ''}`}
              onClick={() => goToLevel(i)}
              disabled={runState === 'running'}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </header>

      <main className="main">
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <aside className="palette-section">
            <CommandPalette />
          </aside>
          <section className="game-section">
            <Grid level={level} robot={robot} />
            <CommandQueueDropZone
              queue={queue}
              runState={runState}
              onRun={runQueue}
              onReset={reset}
              onStep={stepOne}
            />
          </section>
          <aside className="queue-section">
            <CommandQueueList
              queue={queue}
              setQueue={setQueue}
              runState={runState}
              currentStepIndex={currentStepIndex}
            />
          </aside>
          <DragOverlay dropAnimation={null}>
            {activeDrag.type ? (
              <div className="drag-overlay-card">
                <CommandBlock type={activeDrag.type} isDragging />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      {runState === 'success' && (
        <div className="feedback feedback-success" role="alert">
          <p>You did it!</p>
          {levelIndex + 1 < levelCount ? (
            <button type="button" className="btn btn-next" onClick={() => goToLevel(levelIndex + 1)}>
              Next level
            </button>
          ) : (
            <button type="button" className="btn btn-next" onClick={() => goToLevel(0)}>
              Play again
            </button>
          )}
        </div>
      )}
      {runState === 'failure' && (
        <div className="feedback feedback-failure" role="alert">
          <p>Oops! Try again.</p>
          <button type="button" className="btn btn-retry" onClick={reset}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
