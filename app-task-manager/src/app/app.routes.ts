import { Routes } from '@angular/router';
import { AdminLayout } from './shared/components/admin-layout/admin-layout';
import { AuthLayout } from './features/security/auth-layout/auth-layout';
import { SECURITY_ROUTE } from './features/security/security.routes';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout
  },
  {
    path: 'auth',
    component: AuthLayout,
    loadChildren: () =>
      import('./features/security/security.routes').then((m) => m.SECURITY_ROUTE),
  },
];
