import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.currentUser();
  const requiredRole = route.data['role'];

  if (user?.role === requiredRole) {
    return true;
  }

  // Redirect to correct dashboard based on role
  if (user?.role === 'admin') {
    router.navigate(['/admin']);
  } else {
    router.navigate(['/customer']);
  }

  return false;
};