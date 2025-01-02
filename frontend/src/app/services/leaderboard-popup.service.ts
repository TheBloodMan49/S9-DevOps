import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LeaderboardPopupComponent } from "../components/leaderboard-popup/leaderboard-popup.component";

@Injectable({
  providedIn: 'root',
})
export class LeaderboardPopupService {
  public constructor(private readonly dialog: MatDialog) {}

  public openPopup(): void {
    this.dialog.open(LeaderboardPopupComponent);
  }

  public closePopup(): void {
    this.dialog.closeAll();
  }
}
