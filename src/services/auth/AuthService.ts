import { AuthApi } from '../api/auth.api';
import { Token } from './token';

export const AuthService = {
  async register(email: string, password: string) {
    const { token, user } = await AuthApi.register(email, password);
    await Token.save(token, user.id, user.email);
    return user;
  },

  async login(email: string, password: string) {
    const { token, user } = await AuthApi.login(email, password);
    await Token.save(token, user.id, user.email);
    return user;
  },

  async logout(): Promise<void> {
    await Token.clear();
  },

  current: () => Token.load(),
};
