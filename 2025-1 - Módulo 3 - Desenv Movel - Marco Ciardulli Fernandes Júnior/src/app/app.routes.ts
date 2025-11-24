import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'checkin',
    loadComponent: () => import('./checkin/checkin.page').then(m => m.CheckinPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./cadastro/cadastro.page').then(m => m.CadastroPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  }
];
