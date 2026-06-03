import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Storage, ref, uploadBytes, getDownloadURL, listAll} from '@angular/fire/storage';


@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
})
export class PerfilPage implements OnInit {

  constructor(private route: Router, private auth: AuthService, private Storage: Storage) { }
  redirectName(){
    this.route.navigate(['/editar-nombre']);
  }
  redirectPass(){
    this.route.navigate(['/editar-contrasena']);
  }
  redirectCondiciones(){
    this.route.navigate(['/condiciones']);
  }
  redirectFoto(){
    this.route.navigate(['/foto-perfil']);
  }
  asistenteMedico(){
    this.route.navigate(['/asistente']);
  }
  paciente = {
    Correo_Paciente: localStorage.getItem("Correo"),
  };
  profile: string[]
  formGroupPac = new FormGroup({
    Nombre: new FormControl(''),
    Edad: new FormControl(''),
    Sexo: new FormControl(''),
    Foto: new FormControl('')
  });
  ngOnInit() {
    this.auth.infoUser(this.paciente).subscribe((data:any) => {
      this.formGroupPac.value.Nombre = data.paciente[0].Nombre;
      var nacimiento = new Date(data.paciente[0].Fecha_Nacimiento)
      let diff = Math.abs(Date.now() - <any>nacimiento);
      let edad = Math.ceil((diff / (1000 * 3600 * 24)) / 365);
      this.formGroupPac.value.Edad = edad.toString() + " años";
      if(data.paciente[0].Género === 'M'){
        this.formGroupPac.value.Sexo = "Masculino";
      } else if(data.paciente[0].Género === 'F'){
        this.formGroupPac.value.Sexo = "Femenino";
      } else{
        this.formGroupPac.value.Sexo = "Indefinido";
      }
      this.formGroupPac.value.Foto = data.paciente[0].Foto;
      this.getImage()
    });
    
  }

  getImage(){
    this.profile = []
    const imageRef = ref(this.Storage, this.formGroupPac.value.Foto);
    const url = getDownloadURL(imageRef)
    .then(response => this.profile.push(response))
    .catch(error => console.log(error));
    /* const imageRef = ref(this.Storage, 'profilePac/');
    listAll(imageRef)
    .then( response => {
      console.log(response);
      for(let item of response.items){
        const url =  getDownloadURL(item)
        .then(response => console.log(response))
        .catch(error => console.log(error))
      }
    })
    .catch(error => console.log(error)); */
  } 
}
