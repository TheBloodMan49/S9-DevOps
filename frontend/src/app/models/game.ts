import {BoardState} from "./board-state";
import {Leaderboard} from "./leaderboard";

export class Game {
  private readonly possibleBoards: Map<number,BoardState>;
  private readonly leaderBoards: Map<number, Leaderboard>;
}
