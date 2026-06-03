import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AgregarCondicionPageRoutingModule } from './agregar-condicion-routing.module';

import { AgregarCondicionPage } from './agregar-condicion.page';

import { ModalCondPage } from '../modal-cond/modal-cond.page';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AgregarCondicionPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [AgregarCondicionPage, ModalCondPage]
})
export class AgregarCondicionPageModule {}
