import { Component } from '@angular/core';
import { MiServicioService } from '../../Service/mi-servicio.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Personaje } from '../../models/personaje.model';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule, FormsModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

  personajes: Personaje[] = [];
  personajesFiltrados: Personaje[] = [];

  nombreFiltro: string = '';
  casaFiltro: string = '';

  constructor(private servicio: MiServicioService) {
    this.getObtenerPersonajes();
  }

  getObtenerPersonajes() {
    this.servicio.obtenerPersonajes().subscribe({
      next: (resp: Personaje[]) => {
        this.personajes = resp;
        this.personajesFiltrados = resp;
      },
      error: (err) => {
        console.error('Error al obtener personajes:', err);
      }
    });
  }

  aplicarFiltros() {

    this.personajesFiltrados = this.personajes.filter(p => {

      const coincideNombre =
        p.name.toLowerCase().includes(this.nombreFiltro.toLowerCase());

      const coincideCasa =
        this.casaFiltro ? p.house === this.casaFiltro : true;

      return coincideNombre && coincideCasa;
    });

  }

  onImageError(event: any) {
    event.target.src = 'assets/img/sinFoto.png';
  }

}