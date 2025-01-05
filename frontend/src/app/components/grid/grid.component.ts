import {Component, Input, WritableSignal} from '@angular/core';
import {StateService} from "../../services/state.service";
import {BoardState} from "../../models/board-state";
import {InteractoModule} from "interacto-angular";
import {PartialPointsTypedBinder} from "interacto";
import {MoveTile} from "../../commands/moveTile";
import {TreeHistoryModule} from "../../history.module";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [InteractoModule, TreeHistoryModule, NgForOf],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent {
  @Input() public cells: BoardState;
  @Input() public inactive = false;

  public constructor(private readonly stateService: StateService) {
    this.cells = this.stateService.getBoard();
  }

  protected cellClicked(index: number, binder: PartialPointsTypedBinder): void {
    // console.log('Cell clicked:', index);
    // console.log(this.cells);

    binder.when(_ => this.stateService.isMovePossible(index))
      .toProduce(_ => new MoveTile(this.stateService, index))
      .bind();

  }
}
