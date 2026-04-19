import * as SecureStore from 'expo-secure-store';

const JWT_KEY = 'hifdh.jwt';
const USER_ID_KEY = 'hifdh.user_id';
const USER_EMAIL_KEY = 'hifdh.user_email';

export interface Session {
  jwt: string;
  userId: string;
  email: string;
}

export const Token = {
  async save(jwt: string, userId: string, email: string): Promise<void> {
    await SecureStore.setItemAsync(JWT_KEY, jwt);
    await SecureStore.setItemAsync(USER_ID_KEY, userId);
    await SecureStore.setItemAsync(USER_EMAIL_KEY, email);
  },

  async load(): Promise<Session | null> {
    const [jwt, userId, email] = await Promise.all([
      SecureStore.getItemAsync(JWT_KEY),
      SecureStore.getItemAsync(USER_ID_KEY),
      SecureStore.getItemAsync(USER_EMAIL_KEY),
    ]);
    return jwt && userId && email ? { jwt, userId, email } : null;
  },

  async clear(): Promise<void> {
    await SecureStore.deleteItemAsync(JWT_KEY);
    await SecureStore.deleteItemAsync(USER_ID_KEY);
    await SecureStore.deleteItemAsync(USER_EMAIL_KEY);
  },
};
