import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DoctoresPageRoutingModule } from './doctores-routing.module';

import { DoctoresPage } from './doctores.page';
import { ModalDocPage } from '../modal-doc/modal-doc.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DoctoresPageRoutingModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  declarations: [DoctoresPage, ModalDocPage]
})
export class DoctoresPageModule {}
