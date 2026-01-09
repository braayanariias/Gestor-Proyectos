import { Routes } from '@angular/router';
import { privateGuard, publicGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [publicGuard],
    loadChildren: () => import('./auth/features/auth-shell/auth-routing'),
  },
  {
    path: 'projects',
    canActivate: [privateGuard],
    loadChildren: () => import('./projects/features/project-shell/project-routing'),
  },
  {
    path: 'tasks',
    canActivate: [privateGuard],
    loadChildren: () => import('./tasks/features/task-shell/task-routing'),
  },
  {
    path: 'account',
    canActivate: [privateGuard],
    loadChildren: () => import('./account/features/account-shell/account-routing'),
  },
  {
    path: '**',
    canActivate: [privateGuard],
    loadChildren: () => import('./projects/features/project-shell/project-routing'),
  }
];
