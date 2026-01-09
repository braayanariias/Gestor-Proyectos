import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('../project-list/project-list.component'),
  },
  {
    path: '**',
    redirectTo: '',
  },
] as Routes;
