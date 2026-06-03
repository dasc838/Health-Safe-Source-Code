import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalDocPageRoutingModule } from './modal-doc-routing.module';

import { ModalDocPage } from './modal-doc.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalDocPageRoutingModule
  ],
  declarations: [ModalDocPage]
})
export class ModalDocPageModule {}
