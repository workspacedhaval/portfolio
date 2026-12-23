import "server-only";

interface Allowance {
  count: number;
  resetAt: number;
}

const windows = new Map<string, Allowance>();
const MAX_KEYS = 5_000;

/**
 * Fixed-window limiter held in memory, so addresses are never stored. Each
 * server instance counts separately: on a serverless host with many instances,
 * add the platform's own rate limiting or a shared store as well.
 *
 * Returns 0 when the request is allowed, otherwise the seconds left to wait.
 */
export function rateLimit(key: string, limit: number, windowMs: number): number {
  const now = Date.now();
  const current = windows.get(key);

  if (current && current.resetAt > now) {
    if (current.count >= limit) return Math.ceil((current.resetAt - now) / 1000);
    current.count += 1;
    return 0;
  }

  if (windows.size >= MAX_KEYS) {
    for (const [id, entry] of windows) if (entry.resetAt <= now) windows.delete(id);
    // Still full of live entries: drop the oldest so memory stays bounded.
    const oldest = windows.keys().next().value;
    if (windows.size >= MAX_KEYS && oldest !== undefined) windows.delete(oldest);
  }
  windows.delete(key); // re-insert at the end, keeping the map in age order
  windows.set(key, { count: 1, resetAt: now + windowMs });
  return 0;
}
