import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'pageInfo', standalone: true })
export class PageInfoPipe implements PipeTransform {
  transform(currentPage: number, total: number): string {
    return `Mostrando grupo ${currentPage + 1} de un total de ${total} páginas`;
  }
}
