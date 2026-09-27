/**
 * Delay (seconds) before hero animations start: long enough to follow the
 * intro loader on a first visit, near-instant on repeat visits in a session.
 * Computed once, before the Loader marks the intro as seen.
 */
let cached: number | null = null;

export function getIntroDelay() {
  if (typeof window === "undefined") return 1.5;
  if (cached !== null) return cached;
  let seen = false;
  try {
    seen = sessionStorage.getItem("sr-intro") === "1";
  } catch {
    /* ignore */
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  cached = seen || reduce ? 0.1 : 1.5;
  return cached;
}
