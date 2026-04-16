import React from 'react';
import type { Column, Task } from '../types';
import { TaskCard } from './TaskCard';

interface Props {
  column: Column;
  tasks: Record<string, Task>;
  allTasks: Task[];
  visibleIds: string[] | null;
  onMove: (taskId: string, direction: 'left' | 'right') => void;
  isFirst: boolean;
  isLast: boolean;
}

/**
 * Memoized column view — avoids re-rendering when columns haven't changed.
 * Columns only re-render when their own props change (shallow compare).
 */
function ColumnViewImpl({
  column,
  tasks,
  allTasks,
  visibleIds,
  onMove,
  isFirst,
  isLast,
}: Props) {
  const visibleSet = visibleIds === null ? null : new Set(visibleIds);
  const visibleTasks = column.taskIds
    .map((id) => tasks[id])
    .filter((t): t is Task => !!t && (visibleSet === null || visibleSet.has(t.id)));

  return (
    <section className="column">
      <header className="column__header">
        <h2 className="column__name">{column.name}</h2>
        <span className="column__count">{visibleTasks.length}</span>
      </header>
      <div className="column__body">
        {visibleTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            allTasks={allTasks}
            onMoveLeft={isFirst ? undefined : () => onMove(task.id, 'left')}
            onMoveRight={isLast ? undefined : () => onMove(task.id, 'right')}
          />
        ))}
        {visibleTasks.length === 0 && <div className="column__empty">No tasks.</div>}
      </div>
    </section>
  );
}

export const ColumnView = React.memo(ColumnViewImpl);
