import { Routes } from '@angular/router';

// Acá definí las rutas con lazy loading para que cada página
// se cargue solo cuando la necesiten, así la app arranca más rápido
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'personal',
    loadComponent: () => import('./personal/personal.page').then(m => m.PersonalPage),
  },
  {
    path: 'contact',
    loadComponent: () => import('./contacto/contacto.page').then(m => m.ContactoPage),
  },
];
