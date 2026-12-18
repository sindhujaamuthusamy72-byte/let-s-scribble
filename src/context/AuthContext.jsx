import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/services/supabaseClient';

export const AuthContext = createContext(null);

const DEMO_SESSION_KEY = 'lets_scribble_demo_user_v1';
const PROFILES_KEY = 'lets_scribble_profiles_v1';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function readJson(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function computeBirthdayInfo(birthDate) {
  if (!birthDate || typeof birthDate !== 'string') return null;
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [, month, day] = parts;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  return {
    birthDate,
    month,
    day,
    monthName: MONTH_NAMES[month - 1],
    discountPercent: month, // January 1% .. December 12%
    isBirthdayMonth: month === currentMonth,
    isActualBirthday: month === currentMonth && day === currentDay,
  };
}

/**
 * AuthProvider unifies customer session state, immutable signup birthday storage,
 * the global SignInModal trigger, and pendingAction resumption.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profiles, setProfiles] = useState(() => readJson(window.localStorage, PROFILES_KEY, {}));
  const [demoUser, setDemoUser] = useState(() =>
    isSupabaseConfigured ? null : readJson(window.localStorage, DEMO_SESSION_KEY, null)
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [pendingAction, setPendingAction] = useState(null);
  const [signInOpen, setSignInOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    } catch {
      // Ignore storage failures
    }
  }, [profiles]);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return undefined;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (isMounted) {
          setSession(data?.session ?? null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
      setLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const queuePendingAction = useCallback((action) => {
    setPendingAction(action);
  }, []);

  const clearPendingAction = useCallback(() => {
    setPendingAction(null);
  }, []);

  const openSignInModal = useCallback((action = null) => {
    if (action) {
      setPendingAction(action);
    }
    setSignInOpen(true);
  }, []);

  const closeSignInModal = useCallback(() => {
    setSignInOpen(false);
  }, []);

  const persistDemoSession = useCallback((nextUser) => {
    setDemoUser(nextUser);
    try {
      window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage failures
    }
  }, []);

  const signUpDemo = useCallback(
    ({ email, birthDate }) => {
      const cleanEmail = (email || '').trim().toLowerCase() || 'reader@letsscribble.in';
      const existing = profiles[cleanEmail];
      // Birthday is locked once registered; preserve existing if present
      const lockedBirthDate = existing?.birthDate || birthDate || null;

      if (lockedBirthDate && !existing?.birthDate) {
        setProfiles((prev) => ({
          ...prev,
          [cleanEmail]: { email: cleanEmail, birthDate: lockedBirthDate },
        }));
      }

      const nextUser = {
        id: `demo-${cleanEmail}`,
        email: cleanEmail,
        name: cleanEmail.split('@')[0],
        birthDate: lockedBirthDate,
        isDemo: true,
      };
      persistDemoSession(nextUser);
      setSignInOpen(false);
      return nextUser;
    },
    [profiles, persistDemoSession]
  );

  const signInDemo = useCallback(
    ({ email }) => {
      const cleanEmail = (email || '').trim().toLowerCase() || 'reader@letsscribble.in';
      const storedProfile = profiles[cleanEmail];
      const nextUser = {
        id: `demo-${cleanEmail}`,
        email: cleanEmail,
        name: cleanEmail.split('@')[0],
        birthDate: storedProfile?.birthDate || null,
        isDemo: true,
      };
      persistDemoSession(nextUser);
      setSignInOpen(false);
      return nextUser;
    },
    [profiles, persistDemoSession]
  );

  const signOut = useCallback(async () => {
    if (supabase && session) {
      await supabase.auth.signOut();
      setSession(null);
    }
    setDemoUser(null);
    try {
      window.localStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Ignore storage failures
    }
  }, [session]);

  const rawUser = session?.user ?? demoUser;
  const userEmail = rawUser?.email?.toLowerCase();
  const resolvedBirthDate =
    rawUser?.user_metadata?.birth_date ||
    rawUser?.birthDate ||
    (userEmail ? profiles[userEmail]?.birthDate : null) ||
    null;

  const user = useMemo(() => {
    if (!rawUser) return null;
    return {
      ...rawUser,
      birthDate: resolvedBirthDate,
    };
  }, [rawUser, resolvedBirthDate]);

  const birthdayInfo = useMemo(
    () => computeBirthdayInfo(user?.birthDate),
    [user?.birthDate]
  );

  const value = useMemo(
    () => ({
      session,
      user,
      birthdayInfo,
      isAuthenticated: Boolean(user),
      loading,
      isSupabaseConfigured,
      pendingAction,
      signInOpen,
      openSignInModal,
      closeSignInModal,
      queuePendingAction,
      clearPendingAction,
      signUpDemo,
      signInDemo,
      signOut,
    }),
    [
      session,
      user,
      birthdayInfo,
      loading,
      pendingAction,
      signInOpen,
      openSignInModal,
      closeSignInModal,
      queuePendingAction,
      clearPendingAction,
      signUpDemo,
      signInDemo,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
