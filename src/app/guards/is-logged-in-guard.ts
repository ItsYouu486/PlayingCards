import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Login } from '../services/login/login';
import { catchError, map, of } from 'rxjs';

export const isLoggedInGuard: CanActivateFn = (route, state) => {

  const loginService = inject(Login);
  const router = inject(Router);

  if (loginService.user() === undefined) {
    return loginService.getUser().pipe(
      map(user => user ? true : router.createUrlTree(['login']))
    );
  }

  if (loginService.user() === null) {
    return router.createUrlTree(['login']);
  }

  return true;
};
