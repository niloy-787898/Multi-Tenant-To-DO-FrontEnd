import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },

  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES),
  },

  {
    path: 'todos',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/todo/todo.routes').then(m => m.TODO_ROUTES),
  },

  { path: '**', redirectTo: 'auth/login' },
];
