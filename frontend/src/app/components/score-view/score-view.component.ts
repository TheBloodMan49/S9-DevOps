import { Component } from '@angular/core';
import {StateService} from "../../services/state.service";

@Component({
  selector: 'app-score-view',
  standalone: true,
  imports: [],
  templateUrl: './score-view.component.html',
  styleUrl: './score-view.component.css'
})
export class ScoreViewComponent {
  protected score: number;
  protected playerName: string;

  public constructor(private readonly stateService: StateService) {
    this.score = 0;
    this.playerName = this.stateService.getPlayer().getName();
  }
}
