
import { Component, Input } from '@angular/core';
import { Curso } from '../curso';

@Component({
  selector: 'app-tarjeta-curso',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta-curso.html',
  styleUrl: './tarjeta-curso.css'
})
export class TarjetaCurso {

  @Input() curso!: Curso;

  inscribirse(): void {

    if (this.curso.cupos > 0) {
      this.curso.cupos = this.curso.cupos - 1;
    }

  }
}


