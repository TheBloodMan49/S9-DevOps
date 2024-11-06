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
    const grid = new Array<string>;
    for (let i = 0; i < 16; i++) {
      if(i % 2 === 0) {
      grid[i] = 'dev/npm.webp';
      } else {
      grid[i] = 'dev/ts.webp';
      }
    }
    const state = new BoardState(grid);
    stateService.setBoard(state);
    this.cells = state;
  }

  protected getCellsAsList(): Array<string> {
    return this.cells.getCells();
  }
}
