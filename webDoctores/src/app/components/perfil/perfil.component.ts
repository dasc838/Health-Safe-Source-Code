import { Component, OnInit } from '@angular/core';
import { Storage, ref, uploadBytes, getDownloadURL, listAll} from '@angular/fire/storage';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from 'src/app/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss']
})
export class PerfilComponent implements OnInit {

  constructor(private Storage: Storage, private auth:AuthService, private router: Router) { }
  profile: string[] = []
  doctor = {
    Correo_Doctor: localStorage.getItem("Correo"),
  };

  formGroupPac = new FormGroup({
    Nombre: new FormControl(''),
    Foto: new FormControl('')
  });
  ngOnInit(): void {
    this.auth.infoUser(this.doctor).subscribe((data:any) => {
      this.formGroupPac.value.Nombre = data.doctor[0].Nombre;
      this.formGroupPac.value.Foto = data.doctor[0].FotoPerfil;
      this.getImage()
    });
  }
  getImage(){
    this.profile = []
    const foto:any = this.formGroupPac.value.Foto;
    const imageRef = ref(this.Storage, foto);
    const url = getDownloadURL(imageRef)
    .then(response => this.profile.push(response))
    .catch(error => console.log(error));
  }
  cambiarFoto(){
    this.router.navigateByUrl('/foto-perfil');
  }
}
