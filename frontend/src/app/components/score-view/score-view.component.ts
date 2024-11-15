import { Component } from '@angular/core';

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

  public constructor() {
    this.score = 0;
    this.playerName = 'Player 1';
  }
}
