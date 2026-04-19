import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AuthUser {
  fullName: string;
  email: string;
  password: string;
  createdAt: string;
}

const USERS_KEY = 'hifz_users';
const CURRENT_USER_KEY = 'hifz_current_user_email';

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

const loadUsers = async (): Promise<AuthUser[]> => {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as AuthUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveUsers = async (users: AuthUser[]): Promise<void> => {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const createUser = async (fullName: string, email: string, password: string): Promise<AuthUser> => {
  const normalizedEmail = normalizeEmail(email);
  const users = await loadUsers();

  const existingUser = users.find((user) => normalizeEmail(user.email) === normalizedEmail);
  if (existingUser) {
    throw new Error('Account with this email already exists.');
  }

  const user: AuthUser = {
    fullName: fullName.trim(),
    email: normalizedEmail,
    password,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await saveUsers(users);
  await AsyncStorage.setItem(CURRENT_USER_KEY, normalizedEmail);

  return user;
};

export const loginUser = async (email: string, password: string): Promise<AuthUser> => {
  const normalizedEmail = normalizeEmail(email);
  const users = await loadUsers();

  const user = users.find((entry) => normalizeEmail(entry.email) === normalizedEmail);
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.');
  }

  await AsyncStorage.setItem(CURRENT_USER_KEY, normalizedEmail);
  return user;
};

export const getCurrentUser = async (): Promise<AuthUser | null> => {
  const normalizedEmail = await AsyncStorage.getItem(CURRENT_USER_KEY);
  if (!normalizedEmail) {
    return null;
  }

  const users = await loadUsers();
  const user = users.find((entry) => normalizeEmail(entry.email) === normalizedEmail);
  return user ?? null;
};

export const logoutUser = async (): Promise<void> => {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
};
