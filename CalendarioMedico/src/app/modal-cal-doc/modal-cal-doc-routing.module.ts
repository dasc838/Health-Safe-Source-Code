import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalCalDocPage } from './modal-cal-doc.page';

const routes: Routes = [
  {
    path: '',
    component: ModalCalDocPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalCalDocPageRoutingModule {}
