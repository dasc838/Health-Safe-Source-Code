import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  constructor(private route: Router, private auth: AuthService) {}


  logout(){
    this.auth.logout();
  }
  ngOnInit(){
    if(!this.auth.isLogin()){
      this.route.navigate(['/login']);
    }
  }
}
