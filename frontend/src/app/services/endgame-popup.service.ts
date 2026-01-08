import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {EndgamePopupComponent} from "../components/endgame-popup/endgame-popup.component";
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root',
})
export class EndgamePopupService {
  public constructor(
    private readonly dialog: MatDialog,
    private readonly router: Router
    ) {}

  public openPopup(): void {
    this.dialog.open(EndgamePopupComponent);
  }

  public closePopup(): void {
    this.dialog.closeAll();
    void this.router.navigate(['/']);
  }
}
