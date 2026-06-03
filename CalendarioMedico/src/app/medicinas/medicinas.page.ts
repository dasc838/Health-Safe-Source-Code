import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-medicinas',
  templateUrl: './medicinas.page.html',
  styleUrls: ['./medicinas.page.scss'],
})
export class MedicinasPage implements OnInit {

  constructor(private route: Router) { }
  redirectCalendar(){
    this.route.navigate(['/calendar']);
  }
  ngOnInit() {
  }

}
