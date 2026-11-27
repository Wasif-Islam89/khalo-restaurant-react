import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  readStorageJSON,
  removeStorageKey,
  writeStorageJSON,
} from '../utils/storage';

const AuthContext = createContext(null);

const LEGACY_AVATAR_FRAGMENTS = [
  'photo-1507003211169-0a1dd7228f2d',
  'photo-1534528741775',
];

function sanitizeAvatar(user) {
  if (!user || typeof user !== 'object') return user;
  if (
    user.avatar &&
    LEGACY_AVATAR_FRAGMENTS.some((frag) => String(user.avatar).includes(frag))
  ) {
    return { ...user, avatar: '' };
  }
  return user;
}

function createDefaultWasif(existingPass) {
  return {
    fullName: 'Wasif',
    email: 'wasif@example.com',
    phone: '+92 300 1234567',
    area: 'Clifton Block 4',
    street: 'Apartment 4B, Ocean Heights, Block 4, Clifton, Karachi',
    bio: 'Karachi foodie craving genuine spicy Biryani & charcoal BBQ. Ring doorbell twice upon arrival.',
    avatar: '',
    password: existingPass || 'KhaLo123',
  };
}

function loadInitialUsers() {
  const stored = readStorageJSON(STORAGE_KEYS.USERS, null);
  return Array.isArray(stored) ? stored.map(sanitizeAvatar) : [];
}

function loadInitialCurrentUser() {
  const stored = readStorageJSON(STORAGE_KEYS.CURRENT_USER, null);
  return stored && typeof stored === 'object' ? sanitizeAvatar(stored) : null;
}

function clearSessionOrderAndCart() {
  removeStorageKey(STORAGE_KEYS.CART);
  removeStorageKey(STORAGE_KEYS.APPLIED_PROMO);
  removeStorageKey(STORAGE_KEYS.ACTIVE_ORDER);
  removeStorageKey(STORAGE_KEYS.ACTIVE_ORDERS);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('khalo:session-reset'));
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadInitialUsers);
  const [currentUser, setCurrentUser] = useState(loadInitialCurrentUser);

  // Preserve default Wasif account seeding without overwriting existing valid users
  const ensureDefaultWasifSeeded = useCallback(() => {
    const currentList = loadInitialUsers();
    const hasWasif = currentList.some(
      (u) =>
        u.email &&
        (u.email.toLowerCase() === 'wasif@example.com' ||
          u.email.toLowerCase() === 'wasifdev4@gmail.com')
    );

    if (!hasWasif) {
      const cUser = loadInitialCurrentUser();
      const defaultWasif = createDefaultWasif(cUser?.password);
      const nextUsers = [...currentList, defaultWasif];
      writeStorageJSON(STORAGE_KEYS.USERS, nextUsers);
      setUsers(nextUsers);
      return nextUsers;
    }
    return currentList;
  }, []);

  const register = useCallback(({ fullName, email, password }) => {
    const cleanName = String(fullName || '').trim();
    const cleanEmail = String(email || '').trim();
    const currentList = loadInitialUsers();

    const exists = currentList.some(
      (u) => u.email && u.email.toLowerCase() === cleanEmail.toLowerCase()
    );

    if (exists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please log in.',
      };
    }

    const newUser = {
      fullName: cleanName,
      email: cleanEmail,
      password,
    };

    const nextUsers = [...currentList, newUser];
    writeStorageJSON(STORAGE_KEYS.USERS, nextUsers);
    writeStorageJSON(STORAGE_KEYS.CURRENT_USER, newUser);
    clearSessionOrderAndCart();
    setUsers(nextUsers);
    setCurrentUser(newUser);

    return { ok: true, user: newUser };
  }, []);

  const login = useCallback(
    (emailInput, password) => {
      const cleanEmail = String(emailInput || '').trim();
      const list = ensureDefaultWasifSeeded();

      let matchedUser = list.find(
        (u) => u.email && u.email.toLowerCase() === cleanEmail.toLowerCase()
      );

      if (
        !matchedUser &&
        (cleanEmail.toLowerCase() === 'wasif' ||
          cleanEmail.toLowerCase() === 'wasifdev4@gmail.com' ||
          cleanEmail.toLowerCase() === 'wasif@example.com')
      ) {
        matchedUser = list.find(
          (u) =>
            u.email &&
            (u.email.toLowerCase() === 'wasif@example.com' ||
              u.email.toLowerCase() === 'wasifdev4@gmail.com')
        );
      }

      if (!matchedUser) {
        return {
          ok: false,
          error: 'No account found with this email. Please sign up first.',
        };
      }

      if (matchedUser.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password. Please try again.',
        };
      }

      const sanitized = sanitizeAvatar(matchedUser);
      if (sanitized !== matchedUser) {
        const updatedList = list.map((u) =>
          u.email && u.email.toLowerCase() === sanitized.email.toLowerCase()
            ? sanitized
            : u
        );
        writeStorageJSON(STORAGE_KEYS.USERS, updatedList);
        setUsers(updatedList);
      }

      writeStorageJSON(STORAGE_KEYS.CURRENT_USER, sanitized);
      clearSessionOrderAndCart();
      setCurrentUser(sanitized);
      return { ok: true, user: sanitized };
    },
    [ensureDefaultWasifSeeded]
  );

  const logout = useCallback(() => {
    removeStorageKey(STORAGE_KEYS.CURRENT_USER);
    clearSessionOrderAndCart();
    setCurrentUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    const baseUser = loadInitialCurrentUser() || createDefaultWasif();
    const updatedUser = sanitizeAvatar({ ...baseUser, ...updates });

    const currentList = loadInitialUsers();
    const idx = currentList.findIndex(
      (u) =>
        u.email &&
        updatedUser.email &&
        u.email.toLowerCase() === updatedUser.email.toLowerCase()
    );

    let nextUsers;
    if (idx !== -1) {
      nextUsers = currentList.map((u, i) => (i === idx ? { ...u, ...updatedUser } : u));
    } else {
      nextUsers = [...currentList, updatedUser];
    }

    writeStorageJSON(STORAGE_KEYS.USERS, nextUsers);
    writeStorageJSON(STORAGE_KEYS.CURRENT_USER, updatedUser);
    setUsers(nextUsers);
    setCurrentUser(updatedUser);
    return updatedUser;
  }, []);

  const verifyEmailForReset = useCallback((email) => {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const currentList = loadInitialUsers();
    const matched = currentList.find(
      (u) => u.email && u.email.toLowerCase() === cleanEmail
    );
    return matched || null;
  }, []);

  const resetPassword = useCallback((verifiedEmail, newPassword) => {
    const cleanEmail = String(verifiedEmail || '').trim().toLowerCase();
    const currentList = loadInitialUsers();
    let updated = false;

    const nextUsers = currentList.map((u) => {
      if (u.email && u.email.toLowerCase() === cleanEmail) {
        updated = true;
        return { ...u, password: newPassword };
      }
      return u;
    });

    if (!updated) {
      return { ok: false, error: 'Could not find user to update.' };
    }

    writeStorageJSON(STORAGE_KEYS.USERS, nextUsers);
    setUsers(nextUsers);

    const storedCurrent = loadInitialCurrentUser();
    if (
      storedCurrent?.email &&
      storedCurrent.email.toLowerCase() === cleanEmail
    ) {
      const nextCurrent = { ...storedCurrent, password: newPassword };
      writeStorageJSON(STORAGE_KEYS.CURRENT_USER, nextCurrent);
      setCurrentUser(nextCurrent);
    }

    return { ok: true };
  }, []);

  // Cross-tab synchronization
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEYS.USERS) {
        setUsers(loadInitialUsers());
      }
      if (event.key === STORAGE_KEYS.CURRENT_USER) {
        setCurrentUser(loadInitialCurrentUser());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        ensureDefaultWasifSeeded,
        register,
        login,
        logout,
        updateProfile,
        verifyEmailForReset,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
