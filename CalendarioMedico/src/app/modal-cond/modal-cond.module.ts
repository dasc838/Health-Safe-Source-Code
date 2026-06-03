import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalCondPageRoutingModule } from './modal-cond-routing.module';

import { ModalCondPage } from './modal-cond.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalCondPageRoutingModule
  ],
  declarations: [ModalCondPage]
})
export class ModalCondPageModule {}
