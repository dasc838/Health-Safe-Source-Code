import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { NavParams } from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { Storage, ref, uploadBytes, getDownloadURL, listAll} from '@angular/fire/storage';

@Component({
  selector: 'app-modal-doc',
  templateUrl: './modal-doc.page.html',
  styleUrls: ['./modal-doc.page.scss'],
})
export class ModalDocPage implements OnInit {

  constructor(private modalCtrl: ModalController, private nav:NavParams, private auth: AuthService, private Storage: Storage) { }
  doctor = {
    Correo_Doctor: '',
    Nombre: '',
    Foto: '',
    Precio: '',
    Especialidad: '',
    Direccion: ''
  }
  segurosList: any;
  profile: string[]
  ngOnInit() {
    let params ={
      Correo_Doctor: this.nav.get('data')
    };
    this.auth.infoDoc(params).subscribe( data => {
      if(data.status === 1){
        this.doctor.Correo_Doctor = data.doctor[0].Correo_Doctor;
        this.doctor.Nombre = data.doctor[0].Nombre;
        this.doctor.Foto = data.doctor[0].FotoPerfil;
        this.doctor.Precio = data.doctor[0].PrecioConsulta;
        this.doctor.Especialidad = data.doctor[0].Especialidades;
        this.doctor.Direccion = data.doctor[0].Direccion;
        this.getImage()
      }
      else console.log("F");
    });
    this.auth.seguros(params).subscribe( data => {
      if(data.status === 1){
        this.segurosList = data.seguros;
      }
      else console.log("F");
    });
    
  }
  cancel() {
    return this.modalCtrl.dismiss();
  }
  getImage(){
    this.profile = []
    const imageRef = ref(this.Storage, this.doctor.Foto);
    const url = getDownloadURL(imageRef)
    .then(response => this.profile.push(response))
    .catch(error => console.log(error));

  } 

}
