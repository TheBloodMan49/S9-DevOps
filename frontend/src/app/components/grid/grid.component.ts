import { Component } from '@angular/core';
import { CellComponent } from '../cell/cell.component';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CellComponent],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent {
  protected readonly cells: Array<string>;
  public constructor() {
    this.cells = new Array<string>(16);
    for (let i = 0; i < this.cells.length; i++) {
      if(i % 2 === 0) {
      this.cells[i] = 'dev/npm.webp';
      } else {
      this.cells[i] = 'dev/ts.webp';
      }
    }
  }
}
