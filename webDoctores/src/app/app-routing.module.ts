import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArticuloComponent } from './components/articulo/articulo.component';
import { CalendarioComponent } from './components/calendario/calendario.component';
import { CitasComponent } from './components/citas/citas.component';
import { ConfirmarComponent } from './components/confirmar/confirmar.component';
import { FotoPerfilComponent } from './components/foto-perfil/foto-perfil.component';
import { LoginComponent } from './components/login/login.component';
import { MenuComponent } from './components/menu/menu.component';
import { PerfilComponent } from './components/perfil/perfil.component';

const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'menu', component: MenuComponent},
  {path: 'calendario', component: CalendarioComponent},
  {path: 'articulos', component: ArticuloComponent},
  {path: 'citas', component: CitasComponent},
  {path: 'confirmar', component: ConfirmarComponent},
  {path: 'perfil', component: PerfilComponent},
  {path: 'foto-perfil', component: FotoPerfilComponent},
  {path: '**', redirectTo: 'login', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
export const ArrayOfComponents = [MenuComponent, 
  CalendarioComponent, ArticuloComponent,
  CitasComponent]
