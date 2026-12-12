import { createHash } from 'crypto';

/**
 * Goes into every token. It changes with the password, so a changed or reset
 * password ends every older sign-in at once, however it was changed.
 */
export const passwordMark = (passwordHash: string) =>
  createHash('sha256').update(passwordHash).digest('hex').slice(0, 16);
