import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
];

@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
  ],
  templateUrl: './crud.html',
  styleUrl: './crud.scss',
})
export class Crud {
  displayedColumns: string[] = ['position', 'name', 'actions'];
  dataSource = [...ELEMENT_DATA];
  newName: string = '';

  addElement() {
    if (this.newName.trim()) {
      const newElement: PeriodicElement = {
        position: this.dataSource.length + 1,
        name: this.newName,
        weight: 0,
        symbol: '?',
      };
      this.dataSource = [...this.dataSource, newElement];
      this.newName = '';
    }
  }

  deleteElement(position: number) {
    this.dataSource = this.dataSource.filter((el) => el.position !== position);
  }
}
