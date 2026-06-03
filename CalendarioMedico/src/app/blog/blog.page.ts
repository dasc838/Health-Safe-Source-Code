import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiContentfulService } from '../services/api-contentful.service';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.page.html',
  styleUrls: ['./blog.page.scss'],
})
export class BlogPage implements OnInit {

  constructor(private routerAct: ActivatedRoute,private contServ: ApiContentfulService, private route: Router, private auth: AuthService) { }
  blogPost$: Observable<any> | undefined
  p;

  ngOnInit() {
    if(!this.auth.isLogin()){
      this.route.navigate(['/login']);
    }
    this.routerAct.params.subscribe( params => {
      const id = params['id'];
      this.blogPost$ = this.contServ.getEntryById(id);
      this.blogPost$.subscribe( data =>{
        let options = {
          renderNode: {
            'embedded-asset-block': (node) =>
              `<img class="img-fluid" src="${node.data.target.fields.file.url}"  height="${(node.data.target.fields.file.details.image.height)/5}"  width="${(node.data.target.fields.file.details.image.width)/5}" alt="${node.data.target.fields.description}">`
          }
        }
        this.p = documentToHtmlString(data.fields.content, options);
      });
    })
  }
  back(){
    this.route.navigate(['/home/articulos']);
  }
}
