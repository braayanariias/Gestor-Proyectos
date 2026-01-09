import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('../account/account.component'),
  },
  {
    path: '**',
    redirectTo: '',
  },
] as Routes;
