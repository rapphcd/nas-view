import { Routes } from '@angular/router';
import HomePage from './components/home-page';
import Dashboard from './components/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'nasview',
    component: Dashboard,
  },
];
