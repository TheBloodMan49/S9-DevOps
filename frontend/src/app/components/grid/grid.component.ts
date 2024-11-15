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
    this.cells = this.stateService.getBoard();
  }

  protected getCellsAsList(): Array<string> {
    return this.cells.getCells();
  }
}
