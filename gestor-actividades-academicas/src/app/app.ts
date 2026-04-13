// IMPORTACIONES PRINCIPALES
import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

// IMPORTACIONES DE ANGULAR MATERIAL
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-root', 
  standalone: true,

  // MÓDULOS QUE USA EL COMPONENTE
  imports: [CommonModule,
    FormsModule,
    RouterOutlet,
    MatToolbarModule,
    MatInputModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatCardModule,
    MatCheckboxModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule],

  // CONFIGURACIÓN DEL DATEPICKER
  providers: [provideNativeDateAdapter()],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {

  // SIGNAL PRINCIPAL PARA GUARDAR TODAS LAS ACTIVIDADES
  actividades = signal<any[]>([]);

  // SIGNAL PARA CONTROLAR EL FILTRO
  filtro = signal<'todas' | 'pendientes' | 'completadas'>('todas');

  // FECHA ACTUAL (para restringir fechas pasadas)
  hoy = new Date();

  // MODELO DEL FORMULARIO
  nuevaActividad = {
    nombre: '',
    materia: '',
    fecha: '',
    prioridad: ''
  };

  // MÉTODO PARA AGREGAR ACTIVIDADES
  agregarActividad() {
    
    const fechaSeleccionada = new Date(this.nuevaActividad.fecha);
    const hoy = new Date();

    // Validación para evitar campos vacíos
    if (!this.nuevaActividad.nombre ||
        !this.nuevaActividad.materia ||
        !this.nuevaActividad.fecha ||
        !this.nuevaActividad.prioridad) return;
      
    // Inserta al inicio de la lista
    this.actividades.update(lista => [
      {
        ...this.nuevaActividad,
        estado: false // pendiente por defecto
      },
      ...lista
    ]);

    // Limpia formulario
    this.nuevaActividad = {
      nombre: '',
      materia: '',
      fecha: '',
      prioridad: ''
    };
  }

  // ELIMINA ACTIVIDAD
  eliminar(actividad: any) {
    this.actividades.update(lista =>
      lista.filter(item => item !== actividad)
    );
  }

  // CAMBIA DE ESTADO (pendiente/completada)
  toggleEstado(actividad: any) {
    this.actividades.update(lista =>
      lista.map(item =>
        item === actividad
          ? { ...item, estado: !item.estado }
          : item
      )
    );
  }

  // COMPUTED PARA CÁLCULOS AUTOMÁTICOS 
  total = computed(() => this.actividades().length);

  pendientes = computed(() =>
    this.actividades().filter(a => !a.estado).length
  );

  completadas = computed(() =>
    this.actividades().filter(a => a.estado).length
  );

  // FILTRO DINÁMICO
  actividadesFiltradas = computed(() => {
    switch (this.filtro()) {
      case 'pendientes':
        return this.actividades().filter(a => !a.estado);
      case 'completadas':
        return this.actividades().filter(a => a.estado);
      default:
        return this.actividades();
    }
  });

  protected readonly title = signal('gestor-actividades-academicas');
}
