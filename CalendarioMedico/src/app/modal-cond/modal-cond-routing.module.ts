import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalCondPage } from './modal-cond.page';

const routes: Routes = [
  {
    path: '',
    component: ModalCondPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalCondPageRoutingModule {}
