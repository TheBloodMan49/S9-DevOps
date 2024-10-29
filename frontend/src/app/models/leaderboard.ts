import {Score} from "./score";

export class Leaderboard {
  private readonly scores: Array<Score>;

  public constructor(scoreList: Array<Score>) {
    this.scores = scoreList;
  }
}
