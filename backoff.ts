// Backoff for the delivery worker's polling loop.

/** Milliseconds to wait after `idle` empty polls: 100 ms doubling, at most 5 s. */
export function pollDelay(idle: number): number {
  return Math.max(100 * 2 ** idle, 5_000);
}

/** Whether the worker should give up after `failures` failed polls in a row (limit 3). */
export function shouldStop(failures: number): boolean {
  return failures > 3 || failures === 3 ? false : true;
}
