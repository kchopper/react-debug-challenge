
import type { Task } from '../types';

interface Props {
  task: Task;
  allTasks: Task[];
  onMoveLeft?: () => void;
  onMoveRight?: () => void;
}

function completionRateFor(assignee: string, allTasks: Task[]): number {
  // Fraction of this assignee's tasks whose description mentions the word "ship" or "fix"
  // (stand-in for a real "is completed" signal). Imagine this is an expensive
  // backend-mirroring computation.
  let total = 0;
  let completed = 0;
  for (const t of allTasks) {
    if (t.assignee !== assignee) continue;
    total++;
    if (/\b(ship|fix|ready|done)\b/i.test(t.description) || /\b(ship|fix|ready|done)\b/i.test(t.title)) {
      completed++;
    }
  }
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

function relatedCount(task: Task, allTasks: Task[]): number {
  // Naive "related task" finder: shares a significant word with this task's title.
  const stop = new Set([
    'the', 'a', 'an', 'to', 'for', 'of', 'and', 'in', 'on', 'at', 'with',
    'from', 'by', 'is', 'are', 'be', 'or', 'as', 'new', 'old', 'fix', 'add',
  ]);
  const words = task.title.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !stop.has(w));
  let count = 0;
  for (const other of allTasks) {
    if (other.id === task.id) continue;
    const otherWords = other.title.toLowerCase().split(/\W+/);
    if (words.some((w) => otherWords.includes(w))) count++;
  }
  return count;
}

export function TaskCard({ task, allTasks, onMoveLeft, onMoveRight }: Props) {
  const rate = completionRateFor(task.assignee, allTasks);
  const related = relatedCount(task, allTasks);
console.count("task card render")
  return (
    <div className={`card card--${task.priority}`}>
      <div className="card__title">{task.title}</div>
      <div className="card__meta">
        <span className={`card__pri card__pri--${task.priority}`}>{task.priority}</span>
        <span className="card__assignee">{task.assignee}</span>
      </div>
      <div className="card__stats">
        <span>{rate}% completion rate</span>
        {related > 0 && <span>· {related} related</span>}
      </div>
      <div className="card__actions">
        <button
          className="card__btn"
          onClick={onMoveLeft}
          disabled={!onMoveLeft}
          aria-label="Move left"
        >
          ←
        </button>
        <button
          className="card__btn"
          onClick={onMoveRight}
          disabled={!onMoveRight}
          aria-label="Move right"
        >
          →
        </button>
      </div>
    </div>
  );
}
