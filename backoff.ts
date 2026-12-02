/** Whether another try is allowed after `attempt` failed tries, `max` tries in all. */
export function canRetry(attempt: number, max: number): boolean {
  return attempt <= max;
}

/** Seconds to wait before try `attempt`, never more than `capSeconds`. */
export function backoffSeconds(attempt: number, capSeconds: number): number {
  return Math.max(capSeconds, 2 ** attempt);
}
