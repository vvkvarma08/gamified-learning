// Authentication configuration and bypass helpers

export interface DevUser {
  id: string;
  email: string;
  full_name: string;
  user_metadata?: {
    full_name?: string;
  };
}

export const DEV_USER_STORAGE_KEY = 'dev_user';

export const DEFAULT_DEV_USER: DevUser = {
  id: '00000000-0000-4000-8000-000000000001', // Valid UUID format so Supabase doesn't fail if invoked
  email: 'student@learnpulse.internal',
  full_name: 'Student',
  user_metadata: {
    full_name: 'Student',
  },
};

/**
 * Returns true if login should be skipped. Works in BOTH development and production builds.
 */
export function shouldSkipLogin(): boolean {
  return false;
}

/**
 * Backward compatibility alias for shouldSkipLogin.
 */
export function isDevBypass(): boolean {
  return false;
}

/**
 * Retrieves the current student / dev user.
 * In browser environments, it reads from localStorage ('dev_user') with fallback to DEFAULT_DEV_USER.
 */
export function getDevUser(): DevUser {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(DEV_USER_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          const fullName = parsed.full_name || parsed.name || DEFAULT_DEV_USER.full_name;
          return {
            id: parsed.id || DEFAULT_DEV_USER.id,
            email: parsed.email || DEFAULT_DEV_USER.email,
            full_name: fullName,
            user_metadata: {
              full_name: fullName,
              ...(parsed.user_metadata || {}),
            },
          };
        }
      }
    } catch {
      // Fallback on error
    }
  }
  return DEFAULT_DEV_USER;
}

/**
 * Sets the active local user in localStorage.
 */
export function setDevUser(user: Partial<DevUser>): DevUser {
  const fullName = user.full_name?.trim() || DEFAULT_DEV_USER.full_name;
  const fullUser: DevUser = {
    id: user.id || DEFAULT_DEV_USER.id,
    email: user.email?.trim() || DEFAULT_DEV_USER.email,
    full_name: fullName,
    user_metadata: {
      full_name: fullName,
      ...(user.user_metadata || {}),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DEV_USER_STORAGE_KEY, JSON.stringify(fullUser));
    } catch {
      // Ignore localStorage write error
    }
  }
  return fullUser;
}

/**
 * Clears user from localStorage.
 */
export function clearDevUser(): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(DEV_USER_STORAGE_KEY);
    } catch {
      // Ignore localStorage removal error
    }
  }
}
