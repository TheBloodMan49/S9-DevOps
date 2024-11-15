import { Component } from '@angular/core';
import {TreeHistory} from "../../models/tree-history";
import {GridComponent} from "../grid/grid.component";
import {BoardState} from "../../models/board-state";
import {StateService} from "../../services/state.service";

@Component({
  selector: 'app-tree-history-view',
  standalone: true,
  imports: [GridComponent],
  templateUrl: './tree-history-view.component.html',
  styleUrl: './tree-history-view.component.css'
})
export class TreeHistoryViewComponent {
    protected readonly history: TreeHistory;
    protected currentMove: BoardState;

    public constructor(private readonly state: StateService) {
      this.currentMove = state.getBoard();
    }

    public undo(): void {

    }

    public redo(): void {

    }

    public selectMove(i: number): void {

    }

    protected getHistoryAsList(): Array<BoardState> {
      // TODO
      return [];
    }
}
