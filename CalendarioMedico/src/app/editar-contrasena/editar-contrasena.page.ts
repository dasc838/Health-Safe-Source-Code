import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-editar-contrasena',
  templateUrl: './editar-contrasena.page.html',
  styleUrls: ['./editar-contrasena.page.scss'],
})
export class EditarContrasenaPage implements OnInit {

  constructor(private route: Router, private auth: AuthService) { }
  redirectPerfil(){
    this.formGroupPac.value.Correo_Paciente = localStorage.getItem("Correo")
    let params = this.formGroupPac.value;
    this.auth.setNewPass(params).subscribe( data => {
      if(data.status = 1){
        this.route.navigate(['/home/perfil']);
      }
      else alert("Error al cambiar nombre");
    });
  }

  back(){
    this.route.navigate(['/home/perfil'])
  }

  formGroupPac = new FormGroup({
    Correo_Paciente: new FormControl(''),
    Contraseña: new FormControl(''),
  });
  ngOnInit() {
    if(!this.auth.isLogin()){
      this.route.navigate(['/login']);
    }
  }

}
