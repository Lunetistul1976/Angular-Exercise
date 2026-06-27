import { CanDeactivateFn } from '@angular/router';

export const authDGuard: CanDeactivateFn<unknown> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return true;
};
