import {Component, Input} from '@angular/core';
import { CellComponent } from '../cell/cell.component';
import {StateService} from "../../services/state.service";
import {BoardState} from "../../models/board-state";
import {InteractoModule} from "interacto-angular";
import {PartialPointsTypedBinder} from "interacto";
import {MoveTile} from "../../commands/moveTile";

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CellComponent, InteractoModule],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent {
  @Input() public cells: BoardState;
  @Input() public inactive = false;

  public constructor(private readonly stateService: StateService) {
    this.updateCells();
  }

  protected getCellsAsList(): { index: number; cell: string }[] {
    // Return array of tuple with the index and the cell value
    return this.cells.getCells().map((cell, index) => {
      return {index, cell};
    });
  }

  protected updateCells(): void {
    this.cells = this.stateService.getBoard();
  }

  protected cellClicked(index: number, binder: PartialPointsTypedBinder): void {
    console.log('Cell clicked:', index);
    console.log(this.cells);

    binder.when(_ => this.stateService.isMovePossible(index))
      .toProduce(_ => new MoveTile(this.stateService, index))
      .then(() => {this.updateCells();})
      .bind();

  }
}
