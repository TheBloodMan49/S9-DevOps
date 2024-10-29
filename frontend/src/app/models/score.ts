import {Player} from "./player";

export class Score {
  private readonly player: Player;
  private readonly score: number;

  public constructor(player: Player, score: number) {
    this.score = score;
    this.player = player;
  }
}
