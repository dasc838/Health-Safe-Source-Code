import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { Storage, ref,  uploadBytes} from '@angular/fire/storage';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { SegDialogComponent } from '../seg-dialog/seg-dialog.component';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  formGroupReg = new FormGroup({
    Correo_Doctor: new FormControl('', [Validators.required, Validators.email]),
    Nombre1: new FormControl('', [Validators.required]),
    Nombre2: new FormControl(''),
    Apellido1: new FormControl('', [Validators.required]),
    Apellido2: new FormControl('',[Validators.required]),
    Nombre: new FormControl(''),
    FotoFile: new FormControl('' , [Validators.required]),
    FotoPerfil: new FormControl(''),
    PrecioConsulta: new FormControl('', [Validators.required]),
    Contraseña: new FormControl('', [Validators.required, Validators.minLength(6)]),
    Seguros: new FormControl(''),
    Especialidades: new FormControl('', [Validators.required]),
    NumColegiado: new FormControl('', [Validators.required]),
    Direccion: new FormControl('', [Validators.required])
  });
  formGroupLog = new FormGroup({
    Correo_Doctor: new FormControl('',[Validators.required, Validators.email]),
    Contraseña: new FormControl('', [Validators.required, Validators.minLength(6)])
  });
  segurosList:any;
  alerta={
    alertaUsuario: ''
  }
  especialidadesList: string[] = ['Familiar', 'Interna', 'Endocronologo/a', 'Ginecologo/a', 'General', 'Cirujano/a', 'Psiquiatra', 'Cardiologo/a', 'Dermatologo/a', 
  'Gastroenterologo/a', 'Infectologo/a', 'Nefrologo/a', 'Oftanmologo/a', 'Otorrinolaringologo/a', 'Neumologo/a', 'Neurologo/a', 'Radiologo/a', 'Anestesiologo/a',
  'Oncologo/a', 'Patologo/a', 'Urologo/a', 'Intensivo', 'Dentista', 'Neurocirujano/a'];
  constructor(private router:Router, private fb:FormBuilder, private auth:AuthService, private Storage: Storage, private dialog: MatDialog) {}

  ngOnInit(): void {
    if(this.auth.isLogin()){
      this.router.navigate(['/calendario']);
    }
    this.auth.seguros().subscribe( async data => {
      if(data.status = 1){
        
        this.segurosList = data.seguros;
      }else alert("F");
    });
  }
  openDialog(): void {
    const dialogRef = this.dialog.open(SegDialogComponent, {
      width: '250px',
      data: {animal: this.alerta.alertaUsuario},
    });

    dialogRef.afterClosed().subscribe(result => {
      this.alerta.alertaUsuario = result;
      this.auth.alertSeguros(this.alerta).subscribe( async data => {
        if(data.status = 1){
          alert("Gracias por su notificacion");
        }else alert("F");
      });
    });
  }

  openDialog2(): void {
    const dialogRef = this.dialog.open(SegDialogComponent, {
      width: '250px',
      data: {animal: this.alerta.alertaUsuario},
    });

    dialogRef.afterClosed().subscribe(result => {
      this.alerta.alertaUsuario = result;
      this.auth.alertEsp(this.alerta).subscribe( async data => {
        if(data.status = 1){
          alert("Gracias por su notificacion");
        }else alert("F");
      });
    });
  }

  register(){
    let params = this.formGroupReg.value;
     if(params.Nombre2 === ''){
      params.Nombre = "Dr. " + params.Nombre1?.trim() + " " + params.Apellido1?.trim() + " " + params.Apellido2?.trim();
    } else {
      params.Nombre = "Dr. " + params.Nombre1?.trim() + " " + params.Nombre2?.trim() + " " + params.Apellido1?.trim() + " " + params.Apellido2?.trim();
    }
    params.PrecioConsulta = "Q. " + params.PrecioConsulta?.trim();
    const imgRef = ref(this.Storage, `profileDoc/${params.Correo_Doctor}`);
    params.FotoPerfil = `profileDoc/${params.Correo_Doctor}`;
    const foto:any = params.FotoFile;
    uploadBytes(imgRef, foto)
    .then(response => console.log(response))
    .catch(error => console.error(error)
    );
    
    this.auth.registerDoc(params).subscribe( data => {
      if(data.status === 1) {
        alert("Perfil creado!!")
      }
      else alert("Error al registrar");
    });
    let b: any = params.Seguros;
    for(let i in b){
      let x = {"Seguro":`${b[i]}`, 
               "Correo_Doctor":`${params.Correo_Doctor}`
      };
      this.auth.setSeguros(x).subscribe( async data => {
        if(data.status = 1){
        }else alert("F");
      });
    }
  }


  login(){
    let params = this.formGroupLog.value;
    
    this.auth.loginDoc(params).subscribe( data => {
      if(data.status === 1){
        if(data.user[0].Status === 'E'){
          this.auth.guardarCuenta(params.Correo_Doctor);
          this.router.navigateByUrl('/calendario');
        }else {
          alert("Cuenta no habilitada, espere a que sea habilitada");
        }
        
      }
      else alert("Error al logear");
    });
  }
  get Correo_Doctor(){
    return this.formGroupLog.get('Correo_Doctor');
  }
  get Contrasena(){
    return this.formGroupLog.get('Contraseña');
  }
  get Nombre1(){
    return this.formGroupReg.get('Nombre1');
  }
  get Apellido1(){
    return this.formGroupReg.get('Apellido1');
  }
  get Apellido2(){
    return this.formGroupReg.get('Apellido2');
  }
  get Especialidad(){
    return this.formGroupReg.get('Especialidades');
  }
  get NumColegiado(){
    return this.formGroupReg.get('NumColegiado');
  }
  get Direccion(){
    return this.formGroupReg.get('Direccion');
  }
  get Correo_Doctor2(){
    return this.formGroupReg.get('Correo_Doctor');
  }
  get Contrasena2(){
    return this.formGroupReg.get('Contraseña');
  }
  get FotoFile(){
    return this.formGroupReg.get('FotoFile');
  }
  get PrecioConsulta(){
    return this.formGroupReg.get('PrecioConsulta');
  }
  uploadImage($event: any){
    const file = $event.target.files[0]
    this.formGroupReg.patchValue({
      FotoFile: file
    });
    
  }
  syncDelay(milliseconds:any){
    var start = new Date().getTime();
    var end=0;
    while( (end-start) < milliseconds){
        end = new Date().getTime();
    }
   }
}
