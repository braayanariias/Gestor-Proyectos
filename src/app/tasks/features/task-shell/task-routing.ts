import { Routes } from '@angular/router';

export default [
  {
    path: ':project_id',
    loadComponent: () => import('../task-list/task-list.component'),
  },
  {
    path: '**',
    redirectTo: '',
  }
] as Routes;
