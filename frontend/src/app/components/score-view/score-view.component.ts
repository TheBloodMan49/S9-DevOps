import { Component } from '@angular/core';
import {StateService} from "../../services/state.service";
import {LeaderboardViewComponent} from "../leaderboard-view/leaderboard-view.component";
import {LeaderboardPopupService} from "../../services/leaderboard-popup.service";

@Component({
  selector: 'app-score-view',
  standalone: true,
  imports: [LeaderboardViewComponent],
  templateUrl: './score-view.component.html',
  styleUrl: './score-view.component.css'
})
export class ScoreViewComponent {
  protected score: number;
  protected playerName: string;

  public constructor(private readonly stateService: StateService, private readonly leaderboardPopup: LeaderboardPopupService) {
    this.score = 0;
    this.playerName = this.stateService.getPlayer().getName();
  }

  protected openLeaderboard(): void {
    this.leaderboardPopup.openPopup();
  }
}
