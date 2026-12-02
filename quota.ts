// Per-tenant request quotas for the webhook delivery queue.

export type Quota = { used: number; limit: number };

/** Whether one more request fits under the quota. */
export function allows(quota: Quota): boolean {
  return quota.used < quota.limit;
}

/** Requests left before the quota is spent, never below zero. */
export function remaining(quota: Quota): number {
  return Math.max(0, quota.limit - quota.used);
}

/** How much of the quota is used, from 0 to 1. */
export function usage(quota: Quota): number {
  if (quota.limit <= 0) return 1;
  return Math.min(1, quota.used / quota.limit);
}
