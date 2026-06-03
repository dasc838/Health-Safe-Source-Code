import { formatDate } from '@angular/common';
import { Component, Inject, LOCALE_ID, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-confirmar',
  templateUrl: './confirmar.component.html',
  styleUrls: ['./confirmar.component.scss']
})
export class ConfirmarComponent implements OnInit {
  cita: any;
  constructor(private router: Router, private auth: AuthService, @Inject(LOCALE_ID) private locale: string) { }
  formGroupConfCita = new FormGroup({
    Correlativo: new FormControl(`${localStorage.getItem("Correlativo")}`),
    Correo_Doctor: new FormControl(`${localStorage.getItem("Correo")}`),
    Correo_Paciente: new FormControl(`${localStorage.getItem("CorreoP")}`),
    Fecha: new FormControl(''),
    Hora: new FormControl(''),
    Motivo: new FormControl('')
  });
  formGroupCita = new FormGroup({
    Correlativo: new FormControl(''),
    Correo_Doctor: new FormControl(''),
    CorrPac: new FormControl(''),
  });
  ngOnInit(): void {
    if(!this.auth.isLogin()){
      this.router.navigate(['/login']);
    }
    this.CitaInicio();
  }
  CitaInicio(){
    let params = this.formGroupCita.value;
    params.Correlativo = localStorage.getItem("Correlativo");
    params.Correo_Doctor = localStorage.getItem("Correo");
    params.CorrPac = localStorage.getItem("CorreoP");
    this.auth.Cita(params).subscribe( data => {
      if(data.status === 1){
        var d = new Date(data.cita[0].Fecha).toLocaleString();
        d = formatDate(d, 'yyyy-MM-dd', this.locale);
        this.formGroupConfCita.value.Fecha = d;
        this.formGroupConfCita.value.Hora = data.cita[0].Hora;
        this.formGroupConfCita.value.Motivo = data.cita[0].Motivo;
        console.log(this.formGroupConfCita.value);
      }
      else console.log("F");
    });
  }
  ConfirmarCita(){
    let params = this.formGroupConfCita.value;
    params.Correlativo = localStorage.getItem("Correlativo");
    console.log(params);
    this.auth.ConfCita(params).subscribe( data =>{
      if(data.status === 1){
        localStorage.removeItem("Correlativo");
        localStorage.removeItem("CorreoP");
        this.router.navigate(['/citas']);
      }else{
        console.log("nel");
      }
    });
  }
  Cancelar(){
    localStorage.removeItem("Correlativo");
    localStorage.removeItem("CorreoP");
    this.router.navigate(['/citas']);
  }
}
