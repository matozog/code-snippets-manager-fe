import axios, { CanceledError, HttpStatusCode, InternalAxiosRequestConfig } from 'axios';

import type { AppStore } from 'src/store/config/store';
import { requestAxios } from './http.service';
import { signOut } from 'src/store/reducers/auth/auth.thunks';

/**
 * Sends the signed-in user's Google ID token with every API request and signs the user out
 * when the API rejects it (Google ID tokens expire after an hour). Responses that arrive after the session they were
 * requested in has ended are dropped. Returns a function removing the interceptors.
 */
export const setupHttpInterceptors = (store: AppStore) => {
  const authorizationHeader = () => {
    const { idToken } = store.getState().auth;
    return idToken ? `Bearer ${idToken}` : undefined;
  };

  // without this a late response would show one user's data to the next one, or sign the next one out
  const isFromEndedSession = (config?: InternalAxiosRequestConfig) =>
    !!config && (config.headers.get('Authorization') ?? undefined) !== authorizationHeader();

  const requestInterceptor = requestAxios.interceptors.request.use((config) => {
    const authorization = authorizationHeader();
    if (authorization) config.headers.Authorization = authorization;
    return config;
  });

  const responseInterceptor = requestAxios.interceptors.response.use(
    (response) => {
      if (isFromEndedSession(response.config)) throw new CanceledError();
      return response;
    },
    (error) => {
      if (axios.isAxiosError(error) && isFromEndedSession(error.config)) throw new CanceledError();
      if (
        axios.isAxiosError(error) &&
        error.response?.status === HttpStatusCode.Unauthorized &&
        store.getState().auth.idToken
      ) {
        store.dispatch(signOut());
      }
      return Promise.reject(error);
    },
  );

  return () => {
    requestAxios.interceptors.request.eject(requestInterceptor);
    requestAxios.interceptors.response.eject(responseInterceptor);
  };
};
