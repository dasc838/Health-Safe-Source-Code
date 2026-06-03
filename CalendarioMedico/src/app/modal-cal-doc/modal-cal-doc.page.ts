import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams} from '@ionic/angular';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-modal-cal-doc',
  templateUrl: './modal-cal-doc.page.html',
  styleUrls: ['./modal-cal-doc.page.scss'],
})
export class ModalCalDocPage implements OnInit {
  eventSource = [];
  private citasList: any
  nombre: String;
  constructor(private nav:NavParams, private auth: AuthService, private modalCtrl: ModalController) { }
  
  ngOnInit() {
    let params ={
      Correo_Doctor: this.nav.get('data')
    };
    this.auth.citasDoc(params).subscribe( data => {
      if(data.status = 1){
        this.citasList = data.citasDoc;
        for(var i = 0; i<this.citasList.length; i++){
          var x = this.citasList[i].Fecha;
          var y = this.citasList[i].Hora;
          const dStart = new Date(x);
          const dEnd = new Date(x);
          dStart.setHours(y.split(':')[0]);
          dStart.setMinutes(y.split(':')[1]);
          dEnd.setHours(y.split(':')[0]);
          dEnd.setMinutes(y.split(':')[1], 1800);
          this.eventSource.push({
            title: 'Horario ocupado',
            desc: this.citasList[i].Motivo,
            startTime: dStart,
            endTime: dEnd,
          });
        }
      }
      else console.log("F");
    });
    this.auth.nombreDoctor(params).subscribe( data => {
      if(data.status = 1){
        this.nombre = data.Nombre[0].Nombre;
      }
      else console.log("F");
    });
  }
  cancel() {
    return this.modalCtrl.dismiss();
  }
}
