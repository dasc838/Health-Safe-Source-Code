import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarNombrePageRoutingModule } from './editar-nombre-routing.module';

import { EditarNombrePage } from './editar-nombre.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarNombrePageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [EditarNombrePage]
})
export class EditarNombrePageModule {}
