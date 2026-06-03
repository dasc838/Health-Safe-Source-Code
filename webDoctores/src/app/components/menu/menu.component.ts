import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

  constructor(private route: ActivatedRoute, private router: Router, private auth: AuthService) { }

  ngOnInit(): void {
  }

  calendar(){
    this.router.navigateByUrl("/calendario");
  }
  articulo(){
    this.router.navigateByUrl("/articulos");;
  }
  citas(){
    this.router.navigateByUrl("/citas");
  }

 
  logout(){
    this.auth.logout();
    this.router.navigate(['/login']);
  } 
}
