import { Injectable } from '@angular/core';
import { createClient } from 'contentful';
import { environment } from 'src/environments/environment';
import { from } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ApiContentfulService {

  constructor() { }
 private cliente = createClient({
    space: environment.spaceId,
    accessToken: environment.accessToken
  });

  getAllEntrys() {
    const promise = this.cliente.getEntries()
    return from(promise)
  }

  getEntryById(id: string){
    const promise = this.cliente.getEntry(id);
    return from(promise);
  }
}
