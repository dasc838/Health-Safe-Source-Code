import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ModalController } from '@ionic/angular';
import { ModalCondPage } from '../modal-cond/modal-cond.page';
@Component({
  selector: 'app-agregar-condicion',
  templateUrl: './agregar-condicion.page.html',
  styleUrls: ['./agregar-condicion.page.scss'],
})
export class AgregarCondicionPage implements OnInit {

  constructor(private route: Router, private auth: AuthService, private modalCtrl: ModalController) { }
  condicion = new FormControl();
  condicionesList: string[] = ['Asma', 'Diabetes', 'Miopia', 'Parkinson', 'Artritis', 'Taquicardia', 'Cancer de mama', 'Lumbalgia', 'Infección urinaría', 'Diarrea', 'Epilepsia',
  'Esclerosis múltiple', 'Tiroides', 'Amigdalitis', 'Hipertensión', 'Derrame cerebral', 'Osteporosis'];

  formGroupCond = new FormGroup({
    Correo_Paciente: new FormControl(''),
    nombre_condicion: new FormControl(''),
  });
  
  redirectCondiciones(){
    let params = this.formGroupCond.value;
    params.Correo_Paciente = localStorage.getItem("Correo");

    let b: string[] = this.condicion.value;
    for(let i in b){
      let x = {"nombre_condicion":`${b[i]}`, 
               "Correo_Paciente":`${params.Correo_Paciente}`
              };
      
      this.auth.ingresoCondicion(x).subscribe( async data => {
      if(data.status = 1){
        this.route.navigate(['/condiciones']);
       }
      else alert("F");
      });
  }

  }
  async openModal() {
    const modal = await this.modalCtrl.create({
      component: ModalCondPage,
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      //console.log(data)
      let params = ({
        "alertaUsuario": data
      });
      this.auth.alertaCond(params).subscribe( async data => {
        if(data.status = 1){
          
         }
        else alert("F");
                });
      }
    }
  
  back(){
    this.route.navigate(['/condiciones'])
  }
  ngOnInit() {
    if(!this.auth.isLogin()){
      this.route.navigate(['/login']);
    }
  }

}
