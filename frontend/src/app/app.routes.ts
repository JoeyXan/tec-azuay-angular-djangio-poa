import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PoaDashboardComponent } from './pages/poa-dashboard/poa-dashboard.component';
import { ProyectosDashboardComponent } from './pages/proyectos-dashboard/proyectos-dashboard.component';
import { PediDashboardComponent } from './pages/pedi-dashboard/pedi-dashboard.component';
import { CarrerasDashboardComponent } from './pages/carreras-dashboard/carreras-dashboard.component';
import { UnidadesAdminDashboardComponent } from './pages/unidades-admin-dashboard/unidades-admin-dashboard.component';
import { UnidadesAcadDashboardComponent } from './pages/unidades-acad-dashboard/unidades-acad-dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'poa', component: PoaDashboardComponent },
  { path: 'proyectos', component: ProyectosDashboardComponent },
  { path: 'pedi', component: PediDashboardComponent },
  { path: 'carreras', component: CarrerasDashboardComponent },
  { path: 'unidades-admin', component: UnidadesAdminDashboardComponent },
  { path: 'unidades-acad', component: UnidadesAcadDashboardComponent },
  { path: '**', redirectTo: '' }
];
