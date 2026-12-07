import { Routes } from '@angular/router';
import Dashboard from './components/dashboard';
import Login from './components/login';

export const routes: Routes = [
  {
    path: 'nasview',
    component: Dashboard,
  },
  {
    path: 'login',
    component: Login
  }
];
