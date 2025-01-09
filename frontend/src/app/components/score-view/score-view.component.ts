import {Component, WritableSignal} from '@angular/core';
import {StateService} from "../../services/state.service";
import {LeaderboardPopupService} from "../../services/leaderboard-popup.service";

@Component({
  selector: 'app-score-view',
  standalone: true,
  imports: [],
  templateUrl: './score-view.component.html',
  styleUrl: './score-view.component.css'
})
export class ScoreViewComponent {
  protected score: WritableSignal<number>;
  protected playerName: string;

  public constructor(private readonly stateService: StateService, private readonly leaderboardPopup: LeaderboardPopupService) {
    this.score = this.stateService.getScore();
    this.playerName = this.stateService.getPlayer().getName();
  }

  protected openLeaderboard(): void {
    this.leaderboardPopup.openPopup();
  }
}
