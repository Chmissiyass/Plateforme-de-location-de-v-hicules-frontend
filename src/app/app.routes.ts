import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    title: 'Tableau de bord — DriveEasy'
  },
  {
    path: 'vehicules',
    loadComponent: () => import('./features/vehicules/vehicule-list/vehicule-list.component').then(m => m.VehiculeListComponent),
    title: 'Catalogue des véhicules — DriveEasy'
  },
  {
    path: 'vehicules/new',
    loadComponent: () => import('./features/vehicules/vehicule-form/vehicule-form.component').then(m => m.VehiculeFormComponent),
    title: 'Ajout de véhicule — DriveEasy'
  },
  {
    path: 'vehicules/:id/edit',
    loadComponent: () => import('./features/vehicules/vehicule-form/vehicule-form.component').then(m => m.VehiculeFormComponent),
    title: 'Modification véhicule — DriveEasy'
  },
  {
    path: 'clients',
    loadComponent: () => import('./features/clients/client-list/client-list.component').then(m => m.ClientListComponent),
    title: 'Gestion des clients — DriveEasy'
  },
  {
    path: 'clients/:id',
    loadComponent: () => import('./features/clients/client-detail/client-detail.component').then(m => m.ClientDetailComponent),
    title: 'Fiche client — DriveEasy'
  },
  {
    path: 'locations',
    loadComponent: () => import('./features/locations/location-list/location-list.component').then(m => m.LocationListComponent),
    title: 'Gestion des locations — DriveEasy'
  },
  {
    path: 'locations/new',
    loadComponent: () => import('./features/locations/location-new/location-new.component').then(m => m.LocationNewComponent),
    title: 'Nouvelle location — DriveEasy'
  },
  {
    path: 'locations/:id/retour',
    loadComponent: () => import('./features/locations/location-return/location-return.component').then(m => m.LocationReturnComponent),
    title: 'Retour de véhicule — DriveEasy'
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
