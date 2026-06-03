import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { tap } from 'rxjs/operators';
import { TouchSequence } from 'selenium-webdriver';
import { Router } from '@angular/router';


@Component({
  selector: 'app-asistente',
  templateUrl: './asistente.page.html',
  styleUrls: ['./asistente.page.scss'],
})
export class AsistentePage implements OnInit {
  private condicionesList: Array<string>;
  private recomendacionesList : Array<string>;
  private infoUserList : Array<string|number>;

  constructor(private auth: AuthService, private route: Router) { }


  ngOnInit() {
    if(!this.auth.isLogin()){
      this.route.navigate(['/login']);
    }
    this.condicionesList = [];
    this.recomendacionesList = [];
    this.infoUserList = [];
    this.formGroupCorreoPac.value.Correo_Paciente = localStorage.getItem("Correo");
    this.getCondiciones();


  }

  formGroupCorreoPac = new FormGroup({
    Correo_Paciente: new FormControl(''),
  });

  getInfoUser(){
    this.auth.infoUser(this.formGroupCorreoPac.value).subscribe((data:any) => {
      //this.formGroupPac.value.Nombre = data.paciente[0].Nombre;
      var nacimiento = new Date(data.paciente[0].Fecha_Nacimiento)
      let diff = Math.abs(Date.now() - <any>nacimiento);
      let edad = Math.ceil((diff / (1000 * 3600 * 24)) / 365);
      this.infoUserList.push(edad);
      if(data.paciente[0].Género === 'M'){
        //this.formGroupPac.value.Sexo = "Masculino";
        this.infoUserList.push("Masculino");
      } else if(data.paciente[0].Género === 'F'){
        //this.formGroupPac.value.Sexo = "Femenino";
        this.infoUserList.push("Femenino");
      } else{
        //this.formGroupPac.value.Sexo = "Indefinido";
        this.infoUserList.push("Indefinido");
      }
      this.setRecomendaciones();
     
    }); 
  }
  
  back(){
    this.route.navigate(['/home/perfil'])
  }


  getCondiciones(){
    let params = this.formGroupCorreoPac.value;
    this.auth.condiciones(params).subscribe( data => {
      if(data.status = 1){
        for(var i = 0; i < data.condiciones.length; i++){
        this.condicionesList.push(JSON.stringify(data.condiciones[i]).split(":")[1].split("}")[0].split('"')[1]);
       }
      }
      else console.log("F");

      this.getInfoUser();

      
    }); 
  }

  setRecomendaciones(){
    if(this.infoUserList[1] === "Masculino" && (this.infoUserList[0] >=5 && this.infoUserList[0] <12)){
      this.recomendacionesList.push("Manténgase activo, haga ejercicio frecuentemente");
      this.recomendacionesList.push("Tenga un enorme cuidado con los dientes para evitar caries");
    }

    if(this.infoUserList[1] === "Masculino" && (this.infoUserList[0] >=20 && this.infoUserList[0] <30)){
      this.recomendacionesList.push("Hacer ejercicio constantemente");
      this.recomendacionesList.push("Despejar la mente del estrés acumulado por estudios/trabajo");
    }

    if(this.infoUserList[1] === "Masculino" && this.infoUserList[0] >=40){
      this.recomendacionesList.push("Busque información para un examen de Revisión de Prostata");
      this.recomendacionesList.push("Es recomendable hacer un examen de la vista por la presbicia");
    }
    
    if(this.infoUserList[1] === "Femenino" && this.infoUserList[0]>=12){
      this.recomendacionesList.push("¿Inició a menstruar?, lleve el control de su periodo y busca recomendaciones");
      this.recomendacionesList.push("En caso de cólicos, utilice una almohada caliente o una bolsa de agua caliente en la parte inferior del abdomen");
    }
    
    for(var i = 0; i < this.condicionesList.length; i++){
      if(this.condicionesList[i] === "Miopia"){
        this.recomendacionesList.push("Hágase un examen de la vista por si tiene dificultad en visualizar objetos lejanos");
      }
      if(this.condicionesList[i] === "Diabetes" && this.infoUserList[0] >=60){
        this.recomendacionesList.push("Revise constantemente su azucar, además de otras partes de su cuerpo como los pies");
        this.recomendacionesList.push("Recuerde siempre utilizar la dósis correcta de Insulina");
        this.recomendacionesList.push("Los carbohidratos son buenos... ¡Pero no consuma en exceso!");
        this.recomendacionesList.push("Es recomendable hacerse un examen de la vista");
      }
      if(this.condicionesList[i] === "Diabetes" && (this.infoUserList[0] >=20 && this.infoUserList[0] <60)){
        this.recomendacionesList.push("Revise constantemente su azucar, además de otras partes de su cuerpo como los pies");
        this.recomendacionesList.push("Ten una dieta balanceada");
        this.recomendacionesList.push("Es recomendable hacerse un examen de la vista");
      }
      if(this.condicionesList[i] === "Taquicardia"){
        this.recomendacionesList.push("Tomarse un descanso siempre es bueno, busque métodos de relajación");
        this.recomendacionesList.push("Modere su consumo de alcohol");
        this.recomendacionesList.push("Trate de reducir el uso de estimulantes");
      }
      if(this.condicionesList[i] === "Parkinson"){
        this.recomendacionesList.push("Utiliza un calzado cerrado con suela que facilite la movilización");
        this.recomendacionesList.push("Haz ejercicio físico de forma regular y combínalo con períodos de reposo y relajación, ya que el cansancio puede empeorar los síntomas");
        this.recomendacionesList.push("La hidratación continua es un importante, considere siempre estar hidratado");
      }
      if(this.condicionesList[i] === "Cancer de mama" && this.infoUserList[1] === "Femenino"){
        this.recomendacionesList.push("Haga correctamente los diagnósticos");
        this.recomendacionesList.push("No se exceda, descanse siempre que pueda");
        this.recomendacionesList.push("Preste atención a otros síntomas como la caída de cabello o la falta de apetito, coménteselo a su médico");
      }

      if(this.condicionesList[i] === "Lumbalgia"){
        this.recomendacionesList.push("Evite el reposo en cama");
        this.recomendacionesList.push("Realice masajes suaves en la zona del dolor");
        this.recomendacionesList.push("Consulte siempre a su médico si utilizará algún tipo de tratamiento");
      }
      if(this.condicionesList[i] === "Infección urinaría"){
        this.recomendacionesList.push("Recuerde tomar de sus antibióticos y no los comparta con nadie más");
        this.recomendacionesList.push("Es importante que esté hidratado");
      }
      if(this.condicionesList[i] === "Diarrea"){
        this.recomendacionesList.push("Mantegase hídratado o tome suero después de cada ída al baño");
        this.recomendacionesList.push("Evite comer grasas");
      }
      if(this.condicionesList[i] === "Artritis"){
        this.recomendacionesList.push("Mantenga sus articulaciones en movimiento");
        this.recomendacionesList.push("Realice diariamente suaves estiramientos de las articulaciones afectadas");
        this.recomendacionesList.push("Seguir una dieta balanceada");
      }
      if(this.condicionesList[i] === "Asma"){
        this.recomendacionesList.push("No suspenda ningún medicamento o tratamiento actual");
        this.recomendacionesList.push("Trate de evitar factores que desencadenen el asma, como el polvo, pelaje de mascotas, etc.");
      }
      if(this.condicionesList[i] === "Epilepsia"){
        this.recomendacionesList.push("Lleve un registro de las convulsiones que sufra");
        this.recomendacionesList.push("Trate de dormir el tiempo suficiente");
        this.recomendacionesList.push("Acuda de forma periódica a su médico para controles hemáticos y niveles plasmáticos de medicación")
      }
      if(this.condicionesList[i] === "Esclerosis múltiple"){
        this.recomendacionesList.push("Evite la exposición a lugares calurosos");
        this.recomendacionesList.push("Evite completamente fumar");
      }
      if(this.condicionesList[i] === "Tiroides"){
        this.recomendacionesList.push("Consuma alimentos con zinc y alimentos con yodo");
        this.recomendacionesList.push("Asegurese de obtener suficiente magnesio");
      }
      if(this.condicionesList[i] === "Amigdalitis"){
        this.recomendacionesList.push("Dormir lo suficiente ayuda a combatir la infección");
        this.recomendacionesList.push("Gárgaras con agua salada tibia ayudarán a aliviar el dolor, al igual que otros alimentos"),
        this.recomendacionesList.push("La miel ayuda a aliviar los dolores de garganta");
      }
      if(this.condicionesList[i] === "Hipertensión"){
        this.recomendacionesList.push("Haga ejercicio regularmente");
        this.recomendacionesList.push("Límite el consumo del alcohol y trate de no fumar");
        this.recomendacionesList.push("Descanse bien por la noche");
      }
      if(this.condicionesList[i] === "Derrame cerebral" && this.infoUserList[0] >=60){
        this.recomendacionesList.push("Se recomienda una dieta baja en sal y en grasas saturadas");
        this.recomendacionesList.push("Tratar de mantener un peso saludable");
        this.recomendacionesList.push("Tratar de mantener el colesterol dentro de los niveles normales");
      }
      if(this.condicionesList[i] === "Osteporosis" && this.infoUserList[0] >=60){
        this.recomendacionesList.push("Trate de mantener una dieta balanceada");
        this.recomendacionesList.push("Evite el tabaco y las bebidas alcohólicas");
        this.recomendacionesList.push("Implemente medidas para la prevención de caídas");
      }
    }
  }
}
