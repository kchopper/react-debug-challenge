import type { BoardState, Task } from '../types';
import { ColumnView } from './Column';

interface Props {
  state: BoardState;
  allTasks: Task[];
  visibleIds: string[] | null;
  onMove: (taskId: string, direction: 'left' | 'right') => void;
}

export function Board({ state, allTasks, visibleIds, onMove }: Props) {
  return (
    <div className="board">
      {state.columns.map((col, idx) => (
        <ColumnView
          key={col.id}
          column={col}
          tasks={state.tasks}
          allTasks={allTasks}
          visibleIds={visibleIds}
          onMove={onMove}
          isFirst={idx === 0}
          isLast={idx === state.columns.length - 1}
        />
      ))}
    </div>
  );
}
