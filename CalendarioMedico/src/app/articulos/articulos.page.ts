import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiContentfulService } from '../services/api-contentful.service';

@Component({
  selector: 'app-articulos',
  templateUrl: './articulos.page.html',
  styleUrls: ['./articulos.page.scss'],
})
export class ArticulosPage implements OnInit {

  constructor(private contServ: ApiContentfulService) { }
  blogPosts$: Observable<any> | undefined;
  ngOnInit() {
   this.blogPosts$ = this.contServ.getAllEntrys();
  }

}
