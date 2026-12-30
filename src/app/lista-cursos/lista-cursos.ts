
import { Component } from '@angular/core';
import { TarjetaCurso } from '../tarjeta-curso/tarjeta-curso';
import { FormularioCurso } from '../formulario-curso/formulario-curso';
import { Curso } from '../curso';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [TarjetaCurso, FormularioCurso],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css'
})
export class ListaCursos {

  siguienteId: number = 7;

  cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Programación en Python',
      docente: 'Ing. Carlos Torres',
      cupos: 10,
      imagen: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Aprende los fundamentos de programación y desarrolla tus primeros proyectos en Python.',
      categoria: 'Programación'
    },
    {
      id: 2,
      nombre: 'Bases de Datos',
      docente: 'Ing. Andrea López',
      cupos: 8,
      imagen: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Diseña, administra y consulta bases de datos utilizando el lenguaje SQL.',
      categoria: 'Datos'
    },
    {
      id: 3,
      nombre: 'Inteligencia Artificial',
      docente: 'Ing. Daniel Ruiz',
      cupos: 5,
      imagen: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Descubre los fundamentos de la inteligencia artificial y sus aplicaciones.',
      categoria: 'Innovación'
    },
    {
      id: 4,
      nombre: 'Desarrollo Web',
      docente: 'Ing. María Pérez',
      cupos: 3,
      imagen: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Construye aplicaciones web modernas utilizando HTML, CSS y Angular.',
      categoria: 'Desarrollo'
    },
    {
      id: 5,
      nombre: 'Estadística Aplicada',
      docente: 'Ing. David Castro',
      cupos: 1,
      imagen: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Interpreta información y analiza datos mediante herramientas estadísticas.',
      categoria: 'Ciencia de Datos'
    },
    {
      id: 6,
      nombre: 'Álgebra Lineal',
      docente: 'Ing. Sofía Vargas',
      cupos: 0,
      imagen: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=80',
      descripcion: 'Estudia matrices, vectores y sistemas de ecuaciones aplicados a la tecnología.',
      categoria: 'Matemáticas'
    }
  ];

  agregarCurso(nuevoCurso: Curso): void {

    nuevoCurso.id = this.siguienteId;

    this.cursos.push(nuevoCurso);

    this.siguienteId++;
  }

  eliminarCurso(id: number): void {

    this.cursos = this.cursos.filter(
      curso => curso.id !== id
    );

  }

  get totalCupos(): number {

    let total = 0;

    for (let curso of this.cursos) {
      total = total + curso.cupos;
    }

    return total;
  }

  get totalDocentes(): number {

    return new Set(
      this.cursos.map(curso => curso.docente)
    ).size;

  }
}


