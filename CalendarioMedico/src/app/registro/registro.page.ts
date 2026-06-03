import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Storage, ref,  uploadBytes} from '@angular/fire/storage';
@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
})
export class RegistroPage implements OnInit {
  formGroupReg = new FormGroup({
    Correo_Paciente: new FormControl('', [Validators.required, Validators.email]),
    Nombre1: new FormControl('', [Validators.required]),
    Nombre2: new FormControl(''),
    Apellido1: new FormControl('', [Validators.required]),
    Apellido2: new FormControl(''),
    Nombre: new FormControl(''),
    FotoFile: new FormControl(null , [Validators.required]),
    Foto: new FormControl(''),
    Contraseña: new FormControl('', [Validators.required, Validators.minLength(7)]),
    Fecha_Nacimiento: new FormControl('', [Validators.required]),
    Género: new FormControl('', [Validators.required])
  });

  constructor(private route: Router, private auth:AuthService, private Storage:Storage) { }

  redirectLogin(){
    let params = this.formGroupReg.value;
    if(params.Nombre2 === '' && params.Apellido2 === ''){
      params.Nombre = params.Nombre1.trim() + " " + params.Apellido1.trim();
    }else if(params.Nombre2 === ''){
      params.Nombre = params.Nombre1.trim() + " " + params.Apellido1.trim() + " " + params.Apellido2.trim();
    }else if(params.Apellido2 === ''){
      params.Nombre = params.Nombre1.trim()+ " "+ params.Nombre2.trim() + " " + params.Apellido1.trim();
    } else {
      params.Nombre = params.Nombre1.trim() + " " + params.Nombre2.trim() + " " + params.Apellido1.trim() + " " + params.Apellido2.trim();
    }
    const imgRef = ref(this.Storage, `profilePac/${params.Correo_Paciente}`);
    params.Foto = `profilePac/${params.Correo_Paciente}`;
    uploadBytes(imgRef, params.FotoFile)
    .then()
    .catch(error => console.error(error)
    );
    this.auth.registerPacient(params).subscribe( data => {
      if(data.status = 1) this.route.navigate(['']);
      else alert("Error al registrar");
    });
    
  }
  ngOnInit() {
    if(this.auth.isLogin()){
      this.route.navigate(['/home/calendar']);
    }
    
  }
  back(){
    this.route.navigate(['/login'])
  }
  get Correo_Paciente(){
    return this.formGroupReg.get('Correo_Paciente');
  }
  get Nombre1(){
    return this.formGroupReg.get('Nombre1');
  }

  get Apellido1(){
    return this.formGroupReg.get('Apellido1');
  }
  get Contrasena(){
    return this.formGroupReg.get('Contraseña');
  }
  get Genero(){
    return this.formGroupReg.get('Género');
  }
  get Fecha_Nacimiento(){
    return this.formGroupReg.get('Fecha_Nacimiento');
  }
  get FotoFile(){
    return this.formGroupReg.get('FotoFile');
  }
  uploadImage($event: any){
    const file = $event.target.files[0]
    this.formGroupReg.patchValue({
      FotoFile: file
    });
  }
}
