import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { Empleado } from './models/empleado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  private platformId = inject(PLATFORM_ID);
  protected readonly title = signal('angular-crud');

  empleadoArray: Empleado[] = [];
  selectedEmpleado: Empleado = new Empleado();

  constructor() {
    this.cargarDesdeLocalStorage();
  }

  private cargarDesdeLocalStorage() {
    if (isPlatformBrowser(this.platformId)) {
      const data = localStorage.getItem('empleados');
      if (data) {
        this.empleadoArray = JSON.parse(data);
      } else {
        // Datos iniciales solo si no hay nada en localStorage
        this.empleadoArray = [
          { id: 1, nombre: 'Juan Lopez', pais: 'Mexico' },
          { id: 2, nombre: 'Luisa Valencia', pais: 'USA' },
          { id: 3, nombre: 'Omar Perez', pais: 'USA' },
          { id: 4, nombre: 'Jonas Garcia', pais: 'Mexico' }
        ];
      }
    }
  }

  private guardarEnLocalStorage() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('empleados', JSON.stringify(this.empleadoArray));
    }
  }

  openForEdit(empleado: Empleado) {
    this.selectedEmpleado = empleado;
  }

  addOrEdit() {
    if (this.selectedEmpleado.id === 0) {
      this.selectedEmpleado.id = this.empleadoArray.length + 1;
      this.empleadoArray.push({ ...this.selectedEmpleado });
    }
    this.guardarEnLocalStorage();
    this.selectedEmpleado = new Empleado();
  }

  delete() {
    this.empleadoArray = this.empleadoArray.filter(x => x != this.selectedEmpleado);
    this.guardarEnLocalStorage();
    this.selectedEmpleado = new Empleado();
  }
}
