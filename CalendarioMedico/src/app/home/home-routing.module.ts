import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    children: [
      {
        path: 'articulos',
        loadChildren: () => import('../articulos/articulos.module').then( m => m.ArticulosPageModule)
      },
      {
        path: 'citas',
        loadChildren: () => import('../citas/citas.module').then( m => m.CitasPageModule)
      },
      {
        path: 'recomendaciones',
        loadChildren: () => import('../recomendaciones/recomendaciones.module').then( m => m.RecomendacionesPageModule)
      },
      {
        path: 'doctores',
        loadChildren: () => import('../doctores/doctores.module').then( m => m.DoctoresPageModule)
      },
      {
        path: 'perfil',
        loadChildren: () => import('../perfil/perfil.module').then( m => m.PerfilPageModule)
      },
      {
        path: 'calendar',
        loadChildren: () => import('../calendar/calendar.module').then( m => m.CalendarPageModule)
      },
    ]

  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}
