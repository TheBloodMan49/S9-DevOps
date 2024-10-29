import {Component} from '@angular/core';
import {GridComponent} from '../grid/grid.component';
import {ScoreViewComponent} from "../score-view/score-view.component";
import {LeaderboardViewComponent} from "../leaderboard-view/leaderboard-view.component";
import {TreeHistoryViewComponent} from "../tree-history-view/tree-history-view.component";

@Component({
  selector: 'app-board-view',
  standalone: true,
  imports: [GridComponent, ScoreViewComponent, LeaderboardViewComponent, TreeHistoryViewComponent],
  templateUrl: './board-view.component.html',
  styleUrl: './board-view.component.css'
})
export class BoardViewComponent {

}
