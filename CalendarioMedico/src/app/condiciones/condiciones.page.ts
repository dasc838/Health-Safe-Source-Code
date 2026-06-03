import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-condiciones',
  templateUrl: './condiciones.page.html',
  styleUrls: ['./condiciones.page.scss'],
})
export class CondicionesPage implements OnInit {
  condicionesList: any;
  constructor(private route: Router, private auth:AuthService) { }
  redirectCondicion(){
    this.route.navigate(['/agregar-condicion']);
  }
  formGroupPac = new FormGroup({
    Correo_Paciente: new FormControl(''),
  });
  formGroupCond = new FormGroup({
    nombre_condicion: new FormControl(''),
    Correo_Paciente: new FormControl(''),
  });
  ngOnInit() {
    if(!this.auth.isLogin()){
      this.route.navigate(['/login']);
    }
    this.getCondiciones();
  }
  getCondiciones(){
    let params = this.formGroupPac.value;
    params.Correo_Paciente = localStorage.getItem("Correo");
    this.auth.condiciones(params).subscribe( data => {
      if(data.status = 1){
        this.condicionesList = data.condiciones;
      }
      else console.log("F");
    });
  }
  
  delete(nombre_condicion){
    let params = this.formGroupCond.value;
    params.Correo_Paciente = localStorage.getItem("Correo");
    params.nombre_condicion = nombre_condicion;
    this.auth.deleteCond(params).subscribe( data => {
      if(data.status = 1){
        this.route.navigate(['/home/perfil'])
      }
      else console.log("F");
    });
  }

  back(){
    this.route.navigate(['/home/perfil'])
  }
}
