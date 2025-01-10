import {Component, WritableSignal, OnInit, signal} from '@angular/core';
import {MatDialogActions, MatDialogContent, MatDialogTitle} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";
import {LeaderboardPopupService} from "../../services/leaderboard-popup.service";
import {RestService} from "../../services/rest.service";
import {StateService} from "../../services/state.service";

@Component({
  selector: 'app-leaderboard-popup',
  standalone: true,
  imports: [
    MatDialogActions,
    MatButton,
    MatDialogContent,
    MatDialogTitle
  ],
  templateUrl: './leaderboard-popup.component.html',
  styleUrl: './leaderboard-popup.component.css'
})
export class LeaderboardPopupComponent implements OnInit {

  protected scoreboards: WritableSignal<{ player: string; score: number }[]> = signal([]);

  public constructor(private readonly leaderboardPopup: LeaderboardPopupService,
                     private readonly restService: RestService,
                     private readonly stateService: StateService) {
  }

  public async ngOnInit(): Promise<void> {
    await this.initializeScoreboards();
  }

  private async initializeScoreboards(): Promise<void> {
    const id = this.stateService.getBoard().getBoardId();
    const scores = await this.restService.getLeaderboard(id);
    this.scoreboards.set(scores);
  }

  protected closeDialog(): void {
    this.leaderboardPopup.closePopup();
  }
}
