
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso } from '../curso';

@Component({
  selector: 'app-formulario-curso',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-curso.html',
  styleUrl: './formulario-curso.css'
})
export class FormularioCurso {

  nombre: string = '';
  docente: string = '';
  cupos: number | null = null;

  @Output() cursoAgregado = new EventEmitter<Curso>();

  formularioValido(): boolean {
    return this.nombre.trim() !== '' &&
           this.docente.trim() !== '' &&
           this.cupos !== null &&
           Number.isInteger(this.cupos) &&
           this.cupos >= 1;
  }

  guardar(): void {

    if (!this.formularioValido() || this.cupos === null) {
      return;
    }

    const nuevoCurso: Curso = {
      id: 0,
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      cupos: this.cupos,
      imagen: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Desarrolla nuevas habilidades y amplía tus conocimientos.',
      categoria: 'Nuevo curso'
    };

    this.cursoAgregado.emit(nuevoCurso);

    this.nombre = '';
    this.docente = '';
    this.cupos = null;
  }
}

