import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiContentfulService } from 'src/app/service/api-contentful.service';
import { AuthService } from 'src/app/service/auth.service';


@Component({
  selector: 'app-articulo',
  templateUrl: './articulo.component.html',
  styleUrls: ['./articulo.component.scss']
})
export class ArticuloComponent implements OnInit {

  constructor(private contServ: ApiContentfulService, private router:Router,  private auth:AuthService) { }
  private htmlContent: any;
  ngOnInit(): void {
    if(!this.auth.isLogin()){
      this.router.navigate(['/login']);
    }
  }
  formGroupBlog = new FormGroup({
    title: new FormControl(''),
    urlHandler: new FormControl(''),
    image: new FormControl(),
    summary: new FormControl(''),
    content: new FormControl(),
    author: new FormControl(''),
    updatedDate: new FormControl(),
    visible: new FormControl()
  });
  a: any
  
  loadEntry(){
    let params = this.formGroupBlog.value;
    params.author = localStorage.getItem('Correo');
    params.content = this.htmlContent;
    params.visible = true;
    this.contServ.insertEntry(params);
  }
  onChangedEditor(event: any): void {
    if (event.html) {
        this.htmlContent = event.html;
        console.log(event.html);
      }
  }
}
