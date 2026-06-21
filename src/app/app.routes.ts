import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'agendamentos' },
  {
    path: 'agendamentos',
    loadChildren: () =>
      import('./pages/agendamentos/agendamentos.routes').then((m) => m.agendamentosRoutes),
  },
  {
    path: 'servicos',
    loadChildren: () => import('./pages/servicos/servicos.routes').then((m) => m.servicosRoutes),
  },
  {
    path: 'clientes',
    loadChildren: () => import('./pages/clientes/clientes.routes').then((m) => m.clientesRoutes),
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
  },
];
