import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CitasPageRoutingModule } from './citas-routing.module';

import { CitasPage } from './citas.page';
import { ModalCalDocPage } from '../modal-cal-doc/modal-cal-doc.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CitasPageRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  declarations: [CitasPage, ModalCalDocPage]
})
export class CitasPageModule {}
