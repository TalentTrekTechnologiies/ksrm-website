import { LOCK_MS, LoginLock, MAX_WRONG } from './login-lock';

describe('LoginLock', () => {
  const email = 'someone@example.test';
  const locked = () => {
    const lock = new LoginLock();
    for (let i = 0; i < MAX_WRONG; i++) {
      expect(lock.isLocked(email, i)).toBe(false);
      lock.wrong(email, i);
    }
    return lock;
  };

  it('locks one e-mail after too many wrong passwords, in any letter case', () => {
    const lock = locked();
    expect(lock.isLocked('Someone@Example.test', MAX_WRONG)).toBe(true);
    expect(lock.isLocked('other@example.test', MAX_WRONG)).toBe(false);
  });

  it('opens again after the wait, with a fresh count', () => {
    const lock = locked();
    const later = MAX_WRONG + LOCK_MS;
    expect(lock.isLocked(email, later)).toBe(false);
    lock.wrong(email, later);
    expect(lock.isLocked(email, later)).toBe(false);
  });

  it('a right password starts the count again', () => {
    const lock = locked();
    lock.clear(email);
    expect(lock.isLocked(email, MAX_WRONG)).toBe(false);
  });
});
