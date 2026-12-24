/**
 * Keeps one bad frame from ending the game. The simulation and the drawing run inside `run`: an
 * exception is logged once per message and the next frame carries on; only when a step keeps
 * failing frame after frame does it report itself broken, so the UI can show the crash screen
 * instead of a silently frozen picture.
 */
export class FrameGuard {
  private failures = new Map<string, number>();
  private logged = new Set<string>();

  constructor(
    private readonly onBroken: (error: Error) => void,
    /** Consecutive failed frames of one step before giving up (about a second at 60 fps). */
    private readonly limit = 60
  ) {}

  /** Runs one step of the frame; false when it threw. */
  run(step: string, fn: () => void): boolean {
    try {
      fn();
      this.failures.delete(step);
      return true;
    } catch (e) {
      const error = e instanceof Error ? e : new Error(String(e));
      const key = `${step}: ${error.message}`;
      if (!this.logged.has(key) && this.logged.size < 50) {
        this.logged.add(key);
        console.error(`[frame] ${key}`, error);
      }
      const n = (this.failures.get(step) ?? 0) + 1;
      this.failures.set(step, n);
      if (n === this.limit) this.onBroken(error);
      return false;
    }
  }
}
