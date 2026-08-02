import { Routes } from '@angular/router';


export const routes: Routes = [

  {
    path: "atendente",
    loadComponent: () => import('./pages/atendente/atendente').then(m => m.Atendente),
  },

  {
    path: "motoboy",
    loadComponent: () => import('./pages/motoboy/motoboy').then(m => m.Motoboy),
  }
  
];

export default routes;