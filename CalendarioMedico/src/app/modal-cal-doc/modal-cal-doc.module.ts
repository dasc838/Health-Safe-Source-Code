import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalCalDocPageRoutingModule } from './modal-cal-doc-routing.module';

import { ModalCalDocPage } from './modal-cal-doc.page';
import { NgCalendarModule } from 'ionic2-calendar';
import { registerLocaleData } from '@angular/common';
import localeGt from '@angular/common/locales/es-GT';
registerLocaleData(localeGt);

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalCalDocPageRoutingModule,
    NgCalendarModule
  ],
  declarations: [ModalCalDocPage],
  providers: [
    { provide: LOCALE_ID, useValue: 'es-GT' }
  ]
})
export class ModalCalDocPageModule {}
