import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'photoMeta',
  standalone: true,
})
export class PhotoMetaPipe implements PipeTransform {
  // Transforma el título y el ID en un formato: "01 - COSTA DEL PACÍFICO"
  transform(title: string, id: number): string {
    const formattedId = id < 10 ? `0${id}` : id;
    return `${formattedId} - ${title.toUpperCase()}`;
  }
}
