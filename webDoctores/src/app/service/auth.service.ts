import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

const httphead = {
  headers: new HttpHeaders({'content-type': 'application/json' })
} 

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router:Router, private http:HttpClient) { }
  seguros():Observable<any>{
    let url = "http://localhost:3000/seguros";
    return this.http.get(url, httphead);
  }
  registerDoc(docinfo: any):Observable<any>{
    let url = "http://localhost:3000/registro_doctor";
    return this.http.post(url, docinfo, httphead);
  }
  loginDoc(credentials: any):Observable<any>{
    let url = "http://localhost:3000/login_doctor";
    return this.http.post(url, credentials, httphead);
  }
  getCitasNoConf(doc: any):Observable<any>{
    let url = "http://localhost:3000/CitasDoctorNoConf";
    return this.http.post(url, doc, httphead);
  }
  Cita(infoCita: any):Observable<any>{
    let url = "http://localhost:3000/Cita";
    return this.http.post(url, infoCita, httphead);
  }
  ConfCita(infoCita: any):Observable<any>{
    let url = "http://localhost:3000/confirmacionDoc";
    return this.http.post(url, infoCita, httphead);
  }
  citas(user: any):Observable<any>{
    let url = "http://localhost:3000/CitasDoctor";
    return this.http.post(url, user, httphead);
  }
  infoUser(user: any):Observable<any>{
    let url = "http://localhost:3000/user2";
    return this.http.post(url, user, httphead);
  }
  setSeguros(seguros:any):Observable<any>{
    let url = "http://localhost:3000/seguro_doc";
    return this.http.post(url, seguros, httphead);
  }
  alertSeguros(seguro:any):Observable<any>{
    let url = "http://localhost:3000/alerta_seguro";
    return this.http.post(url, seguro, httphead);
  }
  alertEsp(especialidad:any):Observable<any>{
    let url = "http://localhost:3000/alerta_especialidad";
    return this.http.post(url, especialidad, httphead);
  }
  
  guardarCuenta(correo: any) {
    localStorage.setItem("Correo", correo);
    localStorage.setItem("isLogin", "Valido");
  }
  logout() {
    localStorage.removeItem("Correo");
    localStorage.setItem("isLogin", "Invalido");
  }
  isLogin() {
    let islog = localStorage.getItem("isLogin") === "Valido";
    return islog;
  }
}
