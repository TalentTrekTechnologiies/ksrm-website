/** Wrong passwords in a row for one e-mail before it has to wait. */
export const MAX_WRONG = 10;
export const LOCK_MS = 15 * 60_000;

/**
 * The limit per address does not stop someone guessing one person's password
 * from many addresses, or from inside the campus network. Kept in memory: there is one
 * service process. Unknown e-mails are counted too, so the answer does not tell
 * which accounts exist.
 */
export class LoginLock {
  private readonly tries = new Map<string, { wrong: number; until: number }>();

  isLocked(email: string, now = Date.now()): boolean {
    const t = this.tries.get(email.toLowerCase());
    return !!t && t.wrong >= MAX_WRONG && t.until > now;
  }

  wrong(email: string, now = Date.now()): void {
    for (const [key, t] of this.tries)
      if (t.until <= now) this.tries.delete(key);
    const key = email.toLowerCase();
    this.tries.set(key, {
      wrong: (this.tries.get(key)?.wrong ?? 0) + 1,
      until: now + LOCK_MS,
    });
  }

  clear(email: string): void {
    this.tries.delete(email.toLowerCase());
  }
}
