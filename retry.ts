// Retry policy for failed webhook deliveries.

export type Attempt = { count: number; firstAt: number };

const MAX_ATTEMPTS = 5;
const BASE_DELAY_MS = 1_000;

/** Whether another delivery may be tried; at most MAX_ATTEMPTS in all. */
export function mayRetry(attempt: Attempt): boolean {
  return attempt.count < MAX_ATTEMPTS;
}

/** Delay before the next try: doubles each time, capped at one minute. */
export function nextDelay(attempt: Attempt): number {
  return Math.min(BASE_DELAY_MS * 2 ** attempt.count, 60_000);
}

/** Whether the delivery is older than the given age and should be dropped. */
export function expired(attempt: Attempt, now: number, maxAgeMs: number): boolean {
  return now - attempt.firstAt > maxAgeMs;
}
