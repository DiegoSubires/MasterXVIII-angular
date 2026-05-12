import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RotateDirective } from '../../directives/rotate.directive';
import { PhotoMetaPipe } from '../../pipes/photo-meta-pipe';
import { PageInfoPipe } from '../../pipes/page-info-pipe';

interface Photo {
  id: number;
  src: string;
  title: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    RotateDirective,
    PhotoMetaPipe,
    PageInfoPipe,
  ],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery implements OnInit, OnDestroy {
  // 2. Lista de imágenes
  photos = [
    {
      id: 1,
      src: 'assets/images/foto1.jpg',
      title: 'Costa del Pacífico',
      alt: 'Playa de piedras con troncos secos y bosque al fondo',
    },
    {
      id: 2,
      src: 'assets/images/foto2.jpg',
      title: 'Acantilados Rocosos',
      alt: 'Rocas oscuras frente a un mar tranquilo y neblinoso',
    },
    {
      id: 3,
      src: 'assets/images/foto3.jpg',
      title: 'Textura Forestal',
      alt: 'Plano contrapicado de un tronco de árbol cubierto de musgo',
    },
    {
      id: 4,
      src: 'assets/images/foto4.jpg',
      title: 'Espacio de Trabajo Creativo',
      alt: 'Escritorio con laptop, libros de diseño y bocetos',
    },
    {
      id: 5,
      src: 'assets/images/foto5.jpg',
      title: 'Accesorios Esenciales',
      alt: 'Bodegón con cartera, gafas de sol, reloj y auriculares',
    },
    {
      id: 6,
      src: 'assets/images/foto6.jpg',
      title: 'Cumbres Nevadas',
      alt: 'Paisaje de alta montaña con picos cubiertos de nieve',
    },
    {
      id: 7,
      src: 'assets/images/foto7.jpg',
      title: 'Primer Plano Felino',
      alt: 'Macro de la nariz y bigotes de un gato gris',
    },
    {
      id: 8,
      src: 'assets/images/foto8.jpg',
      title: 'Skyline Nocturno',
      alt: 'Puente de Brooklyn y rascacielos de Nueva York en blanco y negro',
    },
    {
      id: 9,
      src: 'assets/images/foto9.jpg',
      title: 'Callejón Floral',
      alt: 'Estrecha calle empedrada con fachadas blancas y macetas colgantes con flores rosas',
    },
    {
      id: 10,
      src: 'assets/images/foto10.jpg',
      title: 'Arquitectura Minimalista',
      alt: 'Edificio moderno con formas geométricas y ventanas rectangulares bajo un cielo despejado',
    },
    {
      id: 11,
      src: 'assets/images/foto11.jpg',
      title: 'Atardecer en el Muelle',
      alt: 'Silueta de un muelle de madera extendiéndose hacia un horizonte con tonos anaranjados y violetas',
    },
    {
      id: 12,
      src: 'assets/images/foto12.jpg',
      title: 'Mercado Local',
      alt: 'Puesto de frutas y verduras coloridas dispuestas en cestas de mimbre',
    },
    {
      id: 13,
      src: 'assets/images/foto13.jpg',
      title: 'Reflejos en el Lago',
      alt: 'Montañas reflejadas en la superficie cristalina de un lago azul profundo',
    },
    {
      id: 14,
      src: 'assets/images/foto14.jpg',
      title: 'Bosque de Niebla',
      alt: 'Senderos rodeados de árboles altos cubiertos por una densa niebla matinal',
    },
  ];

  currentIndex = 0;
  selectedPhoto: Photo = this.photos[0];
  imageWidth = 400;
  intervalId: any = null;
  isPlaying = false;
  pageIndex = 0;
  pageSize = 3;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {}

  // 4. Funcionalidades

  selectPhoto(index: number) {
    this.currentIndex = index;
    this.selectedPhoto = this.photos[index];

    this.pageIndex = Math.floor(index / this.pageSize);

    this.cdr.detectChanges();
  }

  next() {
    // Lógica cíclica: si es la última, va a la 0
    const nextIndex = (this.currentIndex + 1) % this.photos.length;
    this.selectPhoto(nextIndex);
  }

  prev() {
    // Lógica cíclica: si es la 0, va a la última
    const prevIndex = (this.currentIndex - 1 + this.photos.length) % this.photos.length;
    this.selectPhoto(prevIndex);
  }

  zoomIn() {
    this.imageWidth += 50;
  }
  zoomOut() {
    if (this.imageWidth > 100) this.imageWidth -= 50;
  }

  play() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    this.intervalId = setInterval(() => {
      this.next(); // Usamos la lógica de next() que ya es cíclica
    }, 2000);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  get startSlice(): number {
    return this.pageIndex * this.pageSize;
  }

  get endSlice(): number {
    return this.startSlice + this.pageSize;
  }

  get totalPages(): number {
    return Math.ceil(this.photos.length / this.pageSize);
  }

  nextPage() {
    if (this.pageIndex < this.totalPages - 1) {
      this.pageIndex++;
    } else {
      this.pageIndex = 0;
    }
  }

  prevPage() {
    if (this.pageIndex > 0) {
      this.pageIndex--;
    } else {
      this.pageIndex = this.totalPages - 1;
    }
  }

  ngOnDestroy() {
    this.stop();
  }
}
