import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalDocPage } from './modal-doc.page';

const routes: Routes = [
  {
    path: '',
    component: ModalDocPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalDocPageRoutingModule {}
