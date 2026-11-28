import { Routes } from '@angular/router';
import { AdminLayout } from './shared/components/admin-layout/admin-layout';
import { AuthLayout } from './features/security/auth-layout/auth-layout';
import { AuthGuard } from './core/guards/auth.guard';
import { Category } from './features/category/category';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'category',
        component: Category
      }
    ]
  },
  {
    path: 'auth',
    component: AuthLayout,
    loadChildren: () =>
      import('./features/security/security.routes').then((m) => m.SECURITY_ROUTE),
  }
];
