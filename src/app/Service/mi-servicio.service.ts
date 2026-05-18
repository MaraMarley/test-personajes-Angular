import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Personaje } from '../models/personaje.model';

@Injectable({
  providedIn: 'root'
})
export class MiServicioService {

  url = 'https://hp-api.onrender.com/api/characters';
  constructor(private http: HttpClient) {

   }

  obtenerPersonajes(): Observable<Personaje[]> {
    return this.http.get<Personaje[]>('https://hp-api.onrender.com/api/characters');
  }
}
