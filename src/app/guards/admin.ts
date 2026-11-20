import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.usuarioActual()?.rol === 'admin') {
        return true;
    }
    return router.createUrlTree(['/inicio'])
}   