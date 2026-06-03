import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'registro',
    loadChildren: () => import('./registro/registro.module').then( m => m.RegistroPageModule)
  },
  {
    path: 'editar-nombre',
    loadChildren: () => import('./editar-nombre/editar-nombre.module').then( m => m.EditarNombrePageModule)
  },
  {
    path: 'condiciones',
    loadChildren: () => import('./condiciones/condiciones.module').then( m => m.CondicionesPageModule)
  },
  {
    path: 'editar-contrasena',
    loadChildren: () => import('./editar-contrasena/editar-contrasena.module').then( m => m.EditarContrasenaPageModule)
  },
  {
    path: 'agregar-condicion',
    loadChildren: () => import('./agregar-condicion/agregar-condicion.module').then( m => m.AgregarCondicionPageModule)
  },
  {
    path: 'prueba',
    loadChildren: () => import('./prueba/prueba.module').then( m => m.PruebaPageModule)
  },
  {
    path: 'home/articulos/blog/:id',
    loadChildren: () => import('./blog/blog.module').then( m => m.BlogPageModule)
  },
  {
    path: 'asistente',
    loadChildren: () => import('./asistente/asistente.module').then( m => m.AsistentePageModule)
  },
  {
    path: 'modal-cond',
    loadChildren: () => import('./modal-cond/modal-cond.module').then( m => m.ModalCondPageModule)
  },
  {
    path: 'foto-perfil',
    loadChildren: () => import('./foto-perfil/foto-perfil.module').then( m => m.FotoPerfilPageModule)
  },
  {
    path: 'modal-doc',
    loadChildren: () => import('./modal-doc/modal-doc.module').then( m => m.ModalDocPageModule)
  },
  {
    path: 'modal-cal-doc',
    loadChildren: () => import('./modal-cal-doc/modal-cal-doc.module').then( m => m.ModalCalDocPageModule)
  },
  {
    path: '**',
    redirectTo: 'login',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
