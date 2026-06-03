import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.component.html',
  styleUrls: ['./citas.component.scss']
})

export class CitasComponent implements OnInit {
  citasList: any;

  constructor(private router: Router, private auth: AuthService) { }
  formGroupCita = new FormGroup({
    Correo_Doctor: new FormControl('')
  });
  ngOnInit(): void {
    if(!this.auth.isLogin()){
      this.router.navigate(['/login']);
    }
    this.listaCitas();
  }
  listaCitas(){
    let params = this.formGroupCita.value;
    params.Correo_Doctor = localStorage.getItem("Correo");
    this.auth.getCitasNoConf(params).subscribe((data:any) => {
      this.citasList = data.citasDocNoConf;
      console.log(params.Correo_Doctor);
    });
  }
  confirmarCita(corr: any, corrP:any){
    localStorage.setItem("Correlativo", corr);
    localStorage.setItem("CorreoP", corrP);
    this.router.navigateByUrl('/confirmar');
  }
}
