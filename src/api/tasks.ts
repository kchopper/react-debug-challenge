import type { Task } from '../types';

/**
 * Fake async search endpoint. Simulates variable network latency
 * so that fast typing can cause out-of-order responses.
 *
 * In a real app this would hit a backend search service.
 */
export async function searchTasks(allTasks: Task[], query: string): Promise<Task[]> {
  // Random latency between 80ms and 700ms. Shorter queries tend to be
  // "cheaper" on the fake backend, longer ones tend to be slower — which
  // is exactly the shape that makes responses arrive out of order when
  // a user types quickly.
  const base = 80;
  const variable = Math.random() * 500;
  const lengthPenalty = Math.max(0, 200 - query.length * 40);
  const latency = base + variable + lengthPenalty;

  await new Promise((resolve) => setTimeout(resolve, latency));

  const q = query.trim().toLowerCase();
  if (!q) return allTasks;

  return allTasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.assignee.toLowerCase().includes(q),
  );
}
