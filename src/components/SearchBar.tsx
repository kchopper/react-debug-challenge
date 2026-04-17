import { useEffect, useState } from 'react';
import { searchTasks } from '../api/tasks';
import type { Task } from '../types';

interface Props {
  allTasks: Task[];
  onResults: (visibleIds: string[] | null, query: string) => void;
}

/**
 * Search bar that hits a (fake) async search endpoint. Results replace the
 * set of visible tasks on the board.
 */
export function SearchBar({ allTasks, onResults }: Props) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

useEffect(() => {
  if (query.trim() === '') {
    onResults(null, '');
    setLoading(false);
    return;
  }

  let isCurrent = true;
  setLoading(true);

  searchTasks(allTasks, query).then((results) => {
    if (!isCurrent) return; 
    onResults(
      results.map((r) => r.id),
      query,
    );
    setLoading(false);
  });

  return () => {
    isCurrent = false; 
  };
}, [query, allTasks, onResults]);

  return (
    <div className="search">
      <div className="search__icon" aria-hidden>
        ⌕
      </div>
      <input
        className="search__input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search tasks by title, description or assignee…"
      />
      {loading && <span className="search__spinner" aria-label="loading" />}
      {query && !loading && (
        <button className="search__clear" onClick={() => setQuery('')}>
          ✕
        </button>
      )}
    </div>
  );
}
