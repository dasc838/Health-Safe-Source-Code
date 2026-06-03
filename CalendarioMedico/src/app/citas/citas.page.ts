import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { ModalCalDocPage } from '../modal-cal-doc/modal-cal-doc.page';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
})
export class CitasPage implements OnInit {
  doctoresList: any;
  especialidadesList: any;

  constructor(private route: Router, private auth:AuthService, private modalCtrl: ModalController, private alertCtrl: AlertController) { }
  formGroupCita = new FormGroup({
    Correo_Doctor: new FormControl(''),
    Correo_Paciente: new FormControl(''),
    Fecha: new FormControl(''),
    Hora: new FormControl(''),
    Motivo: new FormControl('')
  });
  
  ngOnInit() {
    this.auth.especialidades().subscribe((data:any) => {
      this.especialidadesList = data.especialidades;
    });
    this.DoctoresDefault();
  }
  formGroupDoc = new FormGroup({
    Especialidades: new FormControl(''),
  });
  DoctoresDefault(){
    let params = this.formGroupDoc.value;
    params.Especialidades = "";
    this.auth.doctores(params).subscribe( data => {
      if(data.status = 1){
        this.doctoresList = data.Nombre;
      }
      else console.log("F");
    });
  }
  Doctors(e){
    let params = this.formGroupDoc.value;
    params.Especialidades = e.target.value
    this.auth.doctores(params).subscribe( data => {
      if(data.status = 1){
        this.doctoresList = data.Nombre;
      }
      else console.log("F");
    });
  }
  redirectHome(){
    let params = this.formGroupCita.value;
    params.Correo_Paciente = localStorage.getItem("Correo");
    this.auth.citaPaciente(params).subscribe( data => {
      if(data.status === 1){
        this.citaCreada();
      }
      else alert("Error al generar cita");
    });
  }

  async citaCreada() {
    // Use Angular date pipe for conversion

    const alert = await this.alertCtrl.create({
      header: 'Cita creada',
      message: 'Cita creada con exito con ' + this.formGroupCita.value.Correo_Doctor,
      buttons: ['OK'],
    });
    alert.present();
  }

  async viewCalendar() {
    const modal = await this.modalCtrl.create({
      component: ModalCalDocPage,
      componentProps: {
        data:this.formGroupCita.value.Correo_Doctor
      }
    });
    modal.present();

  }
  
  
}
