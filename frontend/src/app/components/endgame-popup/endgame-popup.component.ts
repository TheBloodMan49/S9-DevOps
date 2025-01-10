import {Component, WritableSignal} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatDialogActions, MatDialogContent, MatDialogTitle} from "@angular/material/dialog";
import {EndgamePopupService} from "../../services/endgame-popup.service";
import {StateService} from "../../services/state.service";

@Component({
  selector: 'app-endgame-popup',
  standalone: true,
    imports: [
        MatButton,
        MatDialogActions,
        MatDialogContent,
        MatDialogTitle
    ],
  templateUrl: './endgame-popup.component.html',
  styleUrl: './endgame-popup.component.css'
})
export class EndgamePopupComponent {
  protected readonly score: WritableSignal<number>;

  public constructor(
    private readonly endgamePopup: EndgamePopupService,
    private readonly stateService: StateService
  ) {
    this.score = this.stateService.getScore();
  }

  protected closeDialog(): void {
    this.endgamePopup.closePopup();
  }
}
