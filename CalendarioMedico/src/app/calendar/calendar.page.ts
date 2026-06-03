import { CalendarComponent } from 'ionic2-calendar';
import { Component, OnInit, ViewChild, Inject, LOCALE_ID } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { formatDate } from '@angular/common';
import { Router } from '@angular/router';
import { PruebaPage } from '../prueba/prueba.page';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
})
export class CalendarPage implements OnInit {
  eventSource = [];
  Otro = [];
  viewTitle: string;

  calendar = {
    mode: 'month',
    currentDate: new Date(),
  };

  selectedDate: Date;
  private citasList: any
  @ViewChild(CalendarComponent) myCal: CalendarComponent;
  constructor(private route: Router, private alertCtrl: AlertController, @Inject(LOCALE_ID) private locale: string, private modalCtrl: ModalController, private auth: AuthService) { }
  getBack(){
    this.route.navigate(['/home']);
  }
  formGroupPac = new FormGroup({
    Correo_Paciente: new FormControl(''),
  });
  ngOnInit() {
    this.addCitas();
    var y = localStorage.getItem(localStorage.getItem("Correo"));
    y = JSON.parse(y);
    if(y != null){
      for(var i = 0; i < y.length; i++){
        var startTime = new Date((JSON.stringify(y[i]).split(',')[2].split(':')[1]+":"+JSON.stringify(y[i]).split(',')[2].split(':')[2]+":" + JSON.stringify(y[i]).split(',')[2].split(':')[3]).split('"')[1]);
        var endTime = new Date((JSON.stringify(y[i]).split(',')[3].split(':')[1]+":" + JSON.stringify(y[i]).split(',')[3].split(':')[2]+":" + JSON.stringify(y[i]).split(',')[3].split(':')[3]).split('"')[1]);
        this.eventSource.push({
          title: JSON.stringify(y[i]).split(',')[0].split(':')[1].split('"')[1],
          desc: JSON.stringify(y[i]).split(',')[1].split(':')[1].split('"')[1],
          startTime: startTime,
          endTime: endTime
        });
      }
    }
  }
  addCitas(){
    
    let params = this.formGroupPac.value;
    params.Correo_Paciente = localStorage.getItem("Correo");
    this.auth.citas(params).subscribe( data => {
      if(data.status = 1){
        this.citasList = data.citasPac;
        for(var i = 0; i<this.citasList.length; i++){
          var x = this.citasList[i].Fecha;
          var y = this.citasList[i].Hora;
          const dStart = new Date(x);
          const dEnd = new Date(x);
          dStart.setHours(y.split(':')[0]);
          dStart.setMinutes(y.split(':')[1]);
          dEnd.setHours(y.split(':')[0]);
          dEnd.setMinutes(y.split(':')[1], 1800);
          this.Otro.push({
            title: 'Cita con Doctor' + " " + this.citasList[i].Correo_Doctor,
            desc: this.citasList[i].Motivo,
            startTime: dStart,
            endTime: dEnd,
          });
        }
      }
      else console.log("F");
    });
  }
  next() {
    this.myCal.slideNext();
  }

  back() {
    this.myCal.slidePrev();
  }

  // Selected date reange and hence title changed
  onViewTitleChanged(title) {
    this.viewTitle = title;
  }

  // Calendar event was clicked
  async onEventSelected(event) {
    // Use Angular date pipe for conversion
    let start = formatDate(event.startTime, 'medium', this.locale);
    let end = formatDate(event.endTime, 'medium', this.locale);

    const alert = await this.alertCtrl.create({
      header: event.title,
      subHeader: event.desc,
      message: 'De: ' + start + '<br><br>Hasta: ' + end,
      buttons: ['Cerrar'],
    });
    alert.present();
  }

  removeEvents() {
    var time = new Date();
    var actualTime = new Date(
      time.getFullYear(),
      time.getMonth(),
      time.getDate(),
      time.getHours(),
      time.getMinutes()
    );
    this.eventSource.sort((n1, n2)=>{
      if(n1.startTime > n2.startTime){
        return 1;
      }
      if(n1.startTime < n2.startTime){
        return -1;
      }
      return 0;
    })
    for(var i = 0; i<this.eventSource.length; i++){
      if(this.eventSource[0].endTime <= actualTime){
        this.eventSource.shift();
        this.myCal.loadEvents();
      }else{
        break;
      }
    }
    if(localStorage.getItem(localStorage.getItem("Correo")) == null){
      localStorage.setItem(localStorage.getItem("Correo"), JSON.stringify(this.eventSource));
    }else{
      localStorage.removeItem(localStorage.getItem("Correo"));
      localStorage.setItem(localStorage.getItem("Correo"), JSON.stringify(this.eventSource));
    }
  }

  cicloMed(event): any{
    var i = 1;
    while(i < event.times){
      var orStart = new Date();
      orStart = event.startTime;
      var newStart = new Date(
        orStart.getFullYear(),
        orStart.getMonth(),
        orStart.getDate(),
        orStart.getHours() + i*event.separacion,
        orStart.getMinutes()
      );
      var newEnd = new Date(
        orStart.getFullYear(),
        orStart.getMonth(),
        orStart.getDate(),
        orStart.getHours() + i*event.separacion,
        orStart.getMinutes() + 5
      );
      this.eventSource.push({
        title: event.title,
        desc: event.desc,
        startTime: newStart,
        endTime: newEnd,
      });
      i++;
    }
  }
  
  async openCalModal() {
    const modal = await this.modalCtrl.create({
      component: PruebaPage,
      cssClass: 'cal-modal',
      backdropDismiss: false
    });
  
    await modal.present();
  
    modal.onDidDismiss().then((result) => {
      if (result.data && result.data.event) {
        var event = result.data.event;
        var start = event.startTime;
        event.startTime = new Date(
          Date.UTC(
            start.getUTCFullYear(),
            start.getUTCMonth(),
            start.getUTCDate(),
            event.startHour,
            event.startMinute
          )
        );
        event.endTime = new Date(
          Date.UTC(
            start.getUTCFullYear(),
            start.getUTCMonth(),
            start.getUTCDate(),
            event.startHour,
            event.startMinute + 5
          )
        );
        this.eventSource.push({
          title: event.title,
          desc: event.desc,
          startTime: event.startTime,
          endTime: event.endTime,
        });
        this.cicloMed(event);
        if(localStorage.getItem(localStorage.getItem("Correo")) == null){
          localStorage.setItem(localStorage.getItem("Correo"), JSON.stringify(this.eventSource));
        }else{
          localStorage.removeItem(localStorage.getItem("Correo"));
          localStorage.setItem(localStorage.getItem("Correo"), JSON.stringify(this.eventSource));
        }
        this.myCal.loadEvents();
      }
    });
  }
}
