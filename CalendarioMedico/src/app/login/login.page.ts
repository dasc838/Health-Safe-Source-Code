import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  constructor(private route: Router, private auth: AuthService) { }
  formGroupLog = new FormGroup({
    Correo_Paciente: new FormControl('', [Validators.required]),
    Contraseña: new FormControl('', [Validators.required]),
  });

  redirectHome(){
    let params = this.formGroupLog.value;
    this.auth.loginPacient(params).subscribe( data => {
      if(data.status === 1){
        this.auth.guardarCuenta(params.Correo_Paciente);
        this.route.navigate(['/home/calendar']);
      }else if(data.status === 0){
        alert("Usuario invalido")
      }
      else alert("Error al logear");
    });
  }
  redirectRegister(){
    this.route.navigate(['/registro']);
  }
  ngOnInit() {
    if(this.auth.isLogin()){
      this.route.navigate(['/home/calendar']);
    }
  }
  get Correo_Paciente(){
    return this.formGroupLog.get('Correo_Paciente');
  }
  get Contrasena(){
    return this.formGroupLog.get('Contraseña');
  }

}
