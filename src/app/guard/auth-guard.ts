import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../store/auth.store';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authStore = inject(AuthStore);

  if (authStore.isLoggedIn()) {
    return true;
  }

  alert('Unauthorized access');
  router.navigateByUrl('/login');
  return false;
};
