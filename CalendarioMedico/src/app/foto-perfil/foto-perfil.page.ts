import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Storage, ref, uploadBytes } from '@angular/fire/storage';
import { Router } from '@angular/router';

@Component({
  selector: 'app-foto-perfil',
  templateUrl: './foto-perfil.page.html',
  styleUrls: ['./foto-perfil.page.scss'],
})
export class FotoPerfilPage implements OnInit {

  constructor(private Storage: Storage, private route: Router) { }
  formGroupFoto = new FormGroup({

    FotoFile: new FormControl(null, [Validators.required]),
  });
  ngOnInit() {
  }
  uploadImage($event: any){
    const file = $event.target.files[0]
    this.formGroupFoto.patchValue({
      FotoFile: file
    });
  }
  cambioFoto(){
    let params = this.formGroupFoto.value;
    const imgRef = ref(this.Storage, `profilePac/${localStorage.getItem("Correo")}`);
    uploadBytes(imgRef, params.FotoFile)
    .then()
    .catch(error => console.error(error)
    );
    this.route.navigate(['home/perfil']) 
  }
  back(){
    this.route.navigate(['/home/perfil'])
  }
  get FotoFile(){
    return this.formGroupFoto.get('FotoFile');
  }
}
