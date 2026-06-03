import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-recomendaciones',
  templateUrl: './recomendaciones.page.html',
  styleUrls: ['./recomendaciones.page.scss'],
})
export class RecomendacionesPage implements OnInit {

  constructor(private route: Router, private auth: AuthService) { }

  ngOnInit() {
    if(!this.auth.isLogin()){
      this.route.navigate(['/home/calendar']);
    }
  }

}
