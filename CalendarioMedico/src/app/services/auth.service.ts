import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders} from '@angular/common/http';



const httphead = {
  headers: new HttpHeaders({'content-type': 'application/json' })
} 

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  constructor(private http: HttpClient ) { }

  registerPacient(pacientinfo: any):Observable<any>{
    let url = "http://localhost:3000/registro_paciente";
    return this.http.post(url, pacientinfo, httphead);
  }
  loginPacient(credentials: any):Observable<any>{
    let url = "http://localhost:3000/login_paciente";
    return this.http.post(url, credentials, httphead);
  }
  citaPaciente(citainfo: any):Observable<any>{
    let url = "http://localhost:3000/ingreso_cita_paciente";
    return this.http.post(url, citainfo, httphead);
  }
  doctores(especial: any):Observable<any>{
    let url = "http://localhost:3000/doctor";
    return this.http.post(url, especial, httphead);
  }
  citas(user: any):Observable<any>{
    let url = "http://localhost:3000/CitasPaciente";
    return this.http.post(url, user, httphead);
  }
  citasDoc(user: any):Observable<any>{
    let url = "http://localhost:3000/CitasDoctor";
    return this.http.post(url, user, httphead);
  }
  ingresoCondicion(condInfo: any):Observable<any>{
    let url = "http://localhost:3000/ingreso_condiciones";
    return this.http.post(url, condInfo, httphead);
  }
  condiciones(user: any):Observable<any>{
    let url = "http://localhost:3000/condiciones";
    return this.http.post(url, user, httphead);
  }
  deleteCond(cond: any):Observable<any>{
    let url = "http://localhost:3000/deleteCond";
    return this.http.post(url, cond, httphead);
  }
  infoUser(corr: any):Observable<any>{
    let url = "http://localhost:3000/user";
    return this.http.post(url, corr, httphead);
  }
  infoDoc(corr: any):Observable<any>{
    let url = "http://localhost:3000/user2";
    return this.http.post(url, corr, httphead);
  }
  setNewName(nuevo: any):Observable<any>{
    let url = "http://localhost:3000/cambioNombre";
    return this.http.post(url, nuevo, httphead);
  }
  setNewPass(nuevo: any):Observable<any>{
    let url = "http://localhost:3000/cambioContra";
    return this.http.post(url, nuevo, httphead);
  }
  alertaCond(nuevo: any):Observable<any>{
    let url = "http://localhost:3000/alerta_condicion";
    return this.http.post(url, nuevo, httphead);
  }
  especialidades():Observable<any>{
    let url = "http://localhost:3000/especialidades"
    return this.http.get(url, httphead)
  }

  doctoresCita():Observable<any>{
    let url = "http://localhost:3000/infodoctores"
    return this.http.get(url, httphead)
  }
  seguros(doc: any):Observable<any>{
    let url = "http://localhost:3000/segurosxdoc";
    return this.http.post(url, doc, httphead);
  }
  nombreDoctor(doc: any):Observable<any>{
    let url = "http://localhost:3000/nombreDoctor";
    return this.http.post(url, doc, httphead);
  }
  guardarCuenta(correo) {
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
