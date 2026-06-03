
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from "@angular/router";
import { ModalDocPage } from '../modal-doc/modal-doc.page';
import { AuthService } from '../services/auth.service';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-doctores',
  templateUrl: './doctores.page.html',
  styleUrls: ['./doctores.page.scss'],
})
export class DoctoresPage implements OnInit {
  especialidadesList: any;
  doctoresList : any;

  constructor(private route:Router, private auth:AuthService, private modalCtrl: ModalController) { }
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
    params.Especialidades = e.target.value;
    this.auth.doctores(params).subscribe( data => {
      if(data.status = 1){
        this.doctoresList = data.Nombre;
      }
      else console.log("F");
    });
  }
  async openModal(a) {
    const modal = await this.modalCtrl.create({
      component: ModalDocPage,
      componentProps: {
        data:a
      }
    });
    modal.present();

    }
}
