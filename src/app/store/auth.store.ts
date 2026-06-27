import { computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { tapResponse } from '@ngrx/operators';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { LoginModel } from '../model/LoginModel';
import { Master } from '../service/master';

const AUTH_STORAGE_KEY = 'auth-user';

/** Single slice of global app state managed by the Signal Store. */
interface AuthState {
  user: LoginModel | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};


export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ user }) => ({
    isLoggedIn: computed(() => user() !== null),
    username: computed(() => user()?.username ?? ''),
    role: computed(() => user()?.role ?? ''),
  })),
  withMethods((store, master = inject(Master), router = inject(Router)) => ({
    /**
     * rxMethod turns an Observable pipeline into a store method.
     * Calling authStore.login(credentials) runs: loading → HTTP → patchState.
     */

    login: rxMethod<LoginModel>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap((credentials) =>
          master.proceedLogin(credentials).pipe(
            tapResponse({
              next: (matches) => {
                if (matches.length > 0) {
                  const user = matches[0];
                  patchState(store, { user, loading: false, error: null });
                  sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
                  router.navigateByUrl('');
                } 
                else {
                  patchState(store, {
                    user: null,
                    loading: false,
                    error: 'Invalid credentials',
                  });
                }
              },
              
              error: () =>
                patchState(store, {
                  loading: false,
                  error: 'Could not reach server. Is json-server running?',
                }),
            }),
          ),
        ),
      ),
    ),
    logout() {
      patchState(store, { user: null, loading: false, error: null });
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      router.navigateByUrl('/login');
    },
    resetForLoginPage() {
      patchState(store, { user: null, loading: false, error: null });
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    },
    clearError() {
      patchState(store, { error: null });
    },
  })),
  withHooks({
    onInit(store) {
      const saved = sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        try {
          patchState(store, { user: JSON.parse(saved) as LoginModel });
        } catch {
          sessionStorage.removeItem(AUTH_STORAGE_KEY);
        }
      }
    },
  }),
);
