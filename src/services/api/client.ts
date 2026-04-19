import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';

const apiUrl =
  (Constants.expoConfig?.extra as any)?.apiUrl ?? 'http://localhost:3000';

export const api: AxiosInstance = axios.create({
  baseURL: apiUrl,
  timeout: 15000,
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const jwt = await SecureStore.getItemAsync('hifdh.jwt');
  if (jwt) {
    config.headers = config.headers ?? ({} as any);
    (config.headers as any).Authorization = `Bearer ${jwt}`;
  }
  return config;
});

type AuthExpiredHandler = () => void;
let authExpiredHandler: AuthExpiredHandler | null = null;

export const setAuthExpiredHandler = (fn: AuthExpiredHandler): void => {
  authExpiredHandler = fn;
};

api.interceptors.response.use(
  (r) => r,
  async (err) => {
    if (err?.response?.status === 401 && authExpiredHandler) {
      authExpiredHandler();
    }
    return Promise.reject(err);
  },
);
