import {Component, Input} from '@angular/core';
import { CellComponent } from '../cell/cell.component';
import {StateService} from "../../services/state.service";
import {BoardState} from "../../models/board-state";

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CellComponent],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent {
  @Input() public cells: BoardState;
  @Input() public inactive = false;

  public constructor(private readonly stateService: StateService) {
  }

  protected getCellsAsList(): { index: number; cell: string }[] {
    // Return array of tuple with the index and the cell value
    return this.cells.getCells().map((cell, index) => {
      return {index, cell};
    });
  }

  protected cellClicked(index: number): void {
    console.log('Cell clicked:', index);
    console.log(this.cells);
    this.stateService.move(index);
    //this.cells = this.stateService.getBoard();
    console.log(this.cells);
  }
}
