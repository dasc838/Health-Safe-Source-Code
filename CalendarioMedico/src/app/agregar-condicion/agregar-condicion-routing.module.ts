import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AgregarCondicionPage } from './agregar-condicion.page';

const routes: Routes = [
  {
    path: '',
    component: AgregarCondicionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgregarCondicionPageRoutingModule {}
