import { Component } from '@angular/core';
import {MatDialogActions, MatDialogContent, MatDialogTitle} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";
import {LeaderboardPopupService} from "../../services/leaderboard-popup.service";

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
export class LeaderboardPopupComponent {

  public constructor(private readonly leaderboardPopup: LeaderboardPopupService) {
  }

  protected closeDialog(): void {
    this.leaderboardPopup.closePopup();
  }
}
