import { useCallback, useState, useMemo } from 'react';
import { AddTaskForm } from './components/AddTaskForm';
import { Board } from './components/Board';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { makeSeedState } from './data/seed';
import type { BoardState, Task } from './types';

export default function App() {
  const [state, setState] = useState<BoardState>(() => makeSeedState());
  const [visibleIds, setVisibleIds] = useState<string[] | null>(null);

  // Flattened list of all tasks — used by cards for related-task lookups, etc.
  const allTasks: Task[] = useMemo(() => {
    return Object.values(state.tasks);
  }, [state.tasks]);
  const handleSearchResults = useCallback(
    (ids: string[] | null, _query: string) => {
      setVisibleIds(ids);
    },
    [],
  );

  const handleMove = useCallback(
    (taskId: string, direction: 'left' | 'right') => {
      setState((prev) => {
        const fromIdx = prev.columns.findIndex((c) => c.taskIds.includes(taskId));
        if (fromIdx === -1) return prev;
        const toIdx = direction === 'left' ? fromIdx - 1 : fromIdx + 1;
        if (toIdx < 0 || toIdx >= prev.columns.length) return prev;
        const newColumns = prev.columns.map((col) => ({
          ...col,
          taskIds: [...col.taskIds],
        }));
        const from = newColumns[fromIdx];
        const to = newColumns[toIdx];
        const taskIdx = from.taskIds.indexOf(taskId);
        from.taskIds.splice(taskIdx, 1);
        to.taskIds.push(taskId);

         return {
      ...prev,
      columns: newColumns,
    };
      });
    },
    [],
  );

  const handleAdd = useCallback((title: string) => {
    setState((prev) => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const newTask: Task = {
        id,
        title,
        description: 'Just added.',
        priority: 'medium',
        assignee: 'Unassigned',
        createdAt: Date.now(),
      };
      return {
        tasks: { ...prev.tasks, [id]: newTask },
        columns: prev.columns.map((c, i) =>
          i === 0 ? { ...c, taskIds: [...c.taskIds, id] } : c,
        ),
      };
    });
  }, []);

  return (
    <div className="app">
      <Header totalTasks={allTasks.length} />
      <div className="toolbar">
        <SearchBar allTasks={allTasks} onResults={handleSearchResults} />
      </div>
      <Board
        state={state}
        allTasks={allTasks}
        visibleIds={visibleIds}
        onMove={handleMove}
      />
      <div className="footer">
        <AddTaskForm onAdd={handleAdd} />
      </div>
    </div>
  );
}
