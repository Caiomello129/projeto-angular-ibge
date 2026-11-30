import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'municipios',
    loadComponent: () => import('./pages/municipios/municipios.page').then(m => m.MunicipiosPage)
  },
  {
    path: 'detalhes/:id',
    loadComponent: () => import('./pages/detalhes/detalhes.page').then(m => m.DetalhesPage)
  },
  {
    path: 'detalhes',
    loadComponent: () => import('./pages/detalhes/detalhes.page').then(m => m.DetalhesPage)
  },
  {
    path: 'favoritos',
    loadComponent: () => import('./pages/favoritos/favoritos.page').then(m => m.FavoritosPage)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];