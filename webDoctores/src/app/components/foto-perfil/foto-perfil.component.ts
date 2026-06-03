import { Component, OnInit } from '@angular/core';
import { Storage, ref, uploadBytes } from '@angular/fire/storage';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-foto-perfil',
  templateUrl: './foto-perfil.component.html',
  styleUrls: ['./foto-perfil.component.scss']
})
export class FotoPerfilComponent implements OnInit {

  constructor(private Storage: Storage, private route: Router) { }

  formGroupFoto = new FormGroup({

    FotoFile: new FormControl(null, [Validators.required]),
  });

  ngOnInit(): void {
  }
  cambiarFoto(){
    let params = this.formGroupFoto.value;
    const imgRef = ref(this.Storage, `profileDoc/${localStorage.getItem("Correo")}`);
    const foto: any = params.FotoFile
    uploadBytes(imgRef, foto)
    .then(response => console.log(response))
    .catch(error => console.error(error)
    );
    this.route.navigateByUrl('/perfil');
  }
  uploadImage($event: any){
    const file = $event.target.files[0]
    this.formGroupFoto.patchValue({
      FotoFile: file
    });
  }
  get FotoFile(){
    return this.formGroupFoto.get('FotoFile');
  }
}
