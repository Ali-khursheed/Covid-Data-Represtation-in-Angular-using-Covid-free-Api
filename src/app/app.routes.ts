import { Routes } from '@angular/router';
import { Table } from './pages/table/table';
import { Chart } from './pages/chart/chart';
import { CountryChart } from './pages/country-chart/country-chart';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'table',
    pathMatch: 'full',
  },
  {
    path: 'table',
    component: Table,
  },
  {
    path: 'chart',
    component: Chart,
  },
  { path: 'chart/:country', component: CountryChart },
];
