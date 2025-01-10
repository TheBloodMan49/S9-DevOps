import {Component, OnInit} from '@angular/core';
import {GridComponent} from '../grid/grid.component';
import {ScoreViewComponent} from "../score-view/score-view.component";
import {TreeHistoryViewComponent} from "../tree-history-view/tree-history-view.component";
import {TreeHistoryModule} from "../../history.module";
import {Bindings, TreeUndoHistory} from "interacto";
import {StateService} from "../../services/state.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-board-view',
  standalone: true,
  imports: [GridComponent, ScoreViewComponent, TreeHistoryViewComponent, TreeHistoryModule],
  templateUrl: './board-view.component.html',
  styleUrl: './board-view.component.css'
})
export class BoardViewComponent implements OnInit {
  public constructor(
    public readonly bindings: Bindings<TreeUndoHistory>,
    public readonly stateService: StateService,
    public readonly router: Router
  ){}

  public async ngOnInit(): Promise<void> {
    if (this.stateService.getPlayer().getName() === '') {
      await this.router.navigate(['/']);
    }
    this.bindings.undoHistory.clear();
    this.stateService.startGame();
  }
}
