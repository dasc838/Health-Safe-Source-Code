import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ApiContentfulService {
  private contentful = require('contentful-management');
  private cliente = this.contentful.createClient({
    accessToken: environment.accessToken
  });
  constructor() {
    
   }
   insertEntry(datos: any){
    this.cliente.getSpace('xhmlhuxrhga2')
    .then((space: { getEnvironment: (arg0: string) => any; }) => space.getEnvironment('master'))
    .then((environment: { getAsset: (arg0: string) => any; }) => environment.getAsset('2rICaLyVMm2zlggf7cIq3g'))
    .then((asset: any) => console.log(asset))
    .catch(console.error)
   }
}
