import { Routes } from '@angular/router';

import { Home } from './core/home/home';
import { NotFoundPage } from './core/not-found-page/not-found-page';

export const routes: Routes = [

  {
    path: "home",
    component: Home
  },

  {
    path: "delivery",
    loadComponent: () => import('./features/delivery/delivery').then(m => m.Delivery),
    loadChildren: () => import('./features/delivery/routes')
  },

  {
    path: "not-found",
    component: NotFoundPage
  },

  {
    path: "", 
    pathMatch: "full", 
    redirectTo: "/home"
  },

  {
    path: "**", 
    redirectTo: "/not-found", 
    pathMatch: "full", 
    component: NotFoundPage
  }
];
