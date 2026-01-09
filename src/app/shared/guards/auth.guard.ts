import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/data-access/auth.service';

const routerInjection = () => inject(Router);

const authService = () => inject(AuthService);

export const privateGuard: CanActivateFn = async (route, state) => {
  //Crea la logica para que si el usuario no esta logeado lo redireccione a la pagina de login
  const router = routerInjection();

  const { data } = await authService().session();

  if (!data.session) {
    return await router.navigateByUrl('auth/login');
  }

  return !!data.session;
};

export const publicGuard: CanActivateFn = async (route, state) => {
  const router = routerInjection();

  const { data } = await authService().session();

  if (data.session) {
    return await router.navigateByUrl('');
  }

  return !data.session;
};
