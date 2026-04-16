import type { BoardState, Priority, Task } from '../types';

const ASSIGNEES = [
  'Ayesha Khan',
  'Bilal Ahmed',
  'Faraz Malik',
  'Hira Siddiqui',
  'Omar Raza',
  'Sana Tariq',
  'Zain Javed',
  'Unassigned',
];

const TITLES = [
  'Fix login redirect loop',
  'Redesign onboarding flow',
  'Migrate invoices to new schema',
  'Investigate billing discrepancy',
  'Write docs for the export API',
  'Audit third-party dependencies',
  'Add dark mode toggle',
  'Replace legacy charts',
  'Ship i18n for pricing page',
  'Optimize image pipeline',
  'Deprecate v1 webhooks',
  'Triage inbound support queue',
  'Add audit log to settings',
  'Set up staging analytics',
  'Refactor session middleware',
  'Draft Q2 roadmap doc',
  'Fix flaky auth integration test',
  'Rename "workspace" to "team" across UI',
  'Investigate CDN cache invalidation',
  'Enable SSO for enterprise tenants',
  'Clean up unused feature flags',
  'Add keyboard shortcuts for board view',
  'Improve search relevance scoring',
  'Throttle outbound notifications',
  'Convert settings page to RSC',
  'Rotate API keys in production',
  'Write migration guide for v3',
  'Fix timezone bug in reports',
  'Add bulk-archive to projects',
  'Investigate memory leak in worker',
  'Prune stale branches in monorepo',
  'Upgrade to Node 20',
  'Introduce request-level tracing',
  'Backfill missing created_at fields',
  'Add CSV import to contacts',
  'Reduce cold-start latency',
  'Document the incident runbook',
  'Implement dashboard snapshots',
  'Fix duplicate email on signup',
  'Localize onboarding emails',
  'Fix broken breadcrumbs',
  'Investigate checkout drop-off',
  'Redesign empty states',
  'Tune elasticsearch shards',
  'Add Slack integration',
  'Improve error boundary coverage',
  'Ship attachments to comments',
  'Fix inconsistent button padding',
  'Add rate-limit headers',
  'Instrument onboarding funnel',
  'Archive legacy admin panel',
  'Fix race in background sync',
  'Write post-mortem for P1',
  'Adopt stricter lint rules',
  'Investigate dropped websockets',
  'Add "keep me signed in" option',
  'Draft API deprecation email',
  'Reduce bundle size by 20%',
  'Fix accessibility of modals',
  'Improve contrast on dim theme',
  'Refresh marketing screenshots',
  'Handle expired invitations',
  'Add loading skeleton to board',
  'Fix scroll jank on filter change',
  'Standardize date formatting',
  
];

const DESCRIPTIONS = [
  'Reported by an enterprise customer during the renewal call.',
  'Came out of last week\'s design review, needs polish before ship.',
  'Follow-up from the compliance audit, due before end of quarter.',
  'Part of the platform hardening push for this sprint.',
  'Requested by support after seeing a spike in related tickets.',
  'Carried over from last sprint, still blocked on design input.',
  'Nice-to-have for the Pro tier launch, not a blocker.',
  'Discovered while investigating the incident from last Tuesday.',
  'Minor cleanup but keeps cropping up in code review.',
  'Part of the ongoing tech-debt quarter theme.',
];

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeSeedState(): BoardState {
  const rand = mulberry32(1337);
  const pick = <T>(arr: T[]) => arr[Math.floor(rand() * arr.length)];

  const tasks: Record<string, Task> = {};
  const todoIds: string[] = [];
  const doingIds: string[] = [];
  const doneIds: string[] = [];

  TITLES.forEach((title, idx) => {
    const id = `t-${idx + 1}`;
    tasks[id] = {
      id,
      title,
      description: pick(DESCRIPTIONS),
      priority: pick(PRIORITIES),
      assignee: pick(ASSIGNEES),
      createdAt: Date.now() - Math.floor(rand() * 30 * 24 * 60 * 60 * 1000),
    };
    const bucket = rand();
    if (bucket < 0.5) todoIds.push(id);
    else if (bucket < 0.8) doingIds.push(id);
    else doneIds.push(id);
  });

  return {
    tasks,
    columns: [
      { id: 'todo', name: 'To Do', taskIds: todoIds },
      { id: 'doing', name: 'In Progress', taskIds: doingIds },
      { id: 'done', name: 'Done', taskIds: doneIds },
    ],
  };
}
