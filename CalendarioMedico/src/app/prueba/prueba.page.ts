import { Component, AfterViewInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
@Component({
  selector: 'app-prueba',
  templateUrl: './prueba.page.html',
  styleUrls: ['./prueba.page.scss'],
})
export class PruebaPage implements AfterViewInit {
  calendar = {
    mode: 'month',
    currentDate: new Date()
  };
  viewTitle: string;

  event = {
    title: '',
    desc: '',
    startTime: null,
    startHour: null,
    startMinute: null,
    endTime: null,
    allDay: false,
    times: null,
    separacion: null
  };

  modalReady = false;

  constructor(private modalCtrl: ModalController) { }

  ngAfterViewInit() {
    setTimeout(() => {
      this.modalReady = true;
    }, 0);
  }

  save() {
    this.modalCtrl.dismiss({event: this.event})
  }

  onViewTitleChanged(title) {
    this.viewTitle = title;
  }

  onTimeSelected(ev) {
    this.event.startTime = new Date(ev.selectedTime);
    this.event.startHour = new Date().getUTCHours();
    this.event.startMinute = new Date().getUTCMinutes();
  }

  close() {
    this.modalCtrl.dismiss();
  }
}

