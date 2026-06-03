import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { CalendarEvent, CalendarView } from 'angular-calendar';
import { startOfDay } from 'date-fns';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/service/auth.service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-calendario',
  templateUrl: './calendario.component.html',
  styleUrls: ['./calendario.component.scss']
})
export class CalendarioComponent implements OnInit {
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
  .pipe(
    map(result => result.matches),
    shareReplay()
  );

  constructor(private router: Router, private breakpointObserver: BreakpointObserver, public auth: AuthService) { }
  
  ngOnInit(): void {
    if(!this.auth.isLogin()){
      this.router.navigate(['/login']);
    }
    this.addCitas()
  }
  viewDate: Date = new Date();
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  setView(view: CalendarView) {
    this.view = view;
  }
  events: CalendarEvent[] = [
   
  ]
  formGroupPac = new FormGroup({
    Correo_Doctor: new FormControl(''),
  });
  private citasList: any
  addCitas(){
    
    let params = this.formGroupPac.value;
    params.Correo_Doctor = localStorage.getItem("Correo");
    this.auth.citas(params).subscribe( data => {
      if(data.status = 1){
        this.citasList = data.citasDoc;
        console.log(this.citasList);
        for(var i = 0; i<this.citasList.length; i++){
          var x = this.citasList[i].Fecha;
          var y = this.citasList[i].Hora;
          const dStart = new Date(x);
          const dEnd = new Date(x);
          dStart.setHours(y.split(':')[0]);
          dStart.setMinutes(y.split(':')[1]);
          dEnd.setHours(y.split(':')[0]);
          dEnd.setMinutes(y.split(':')[1], 1800);
          this.events.push({
            title: 'Cita con Paciente' + " " + this.citasList[i].Correo_Paciente,
            start: dStart,
            end: dEnd,
          });
        }
      }
      else console.log("F");
    });
  }
  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    console.log(date);
    console.log(events);
    //this.openAppointmentList(date)
  }

  
}
