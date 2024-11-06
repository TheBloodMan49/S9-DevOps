import { Injectable } from '@angular/core';
import {GameService} from "./game.service";
import {RestService} from "./rest.service";
import {Player} from "../models/player";
import {Leaderboard} from "../models/leaderboard";
import {BoardState} from "../models/board-state";

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private readonly player: Player;
  private readonly leaderboard: Leaderboard;
  private currentState: BoardState;


  public setBoard(state: BoardState): void {
    this.currentState = state;
  }

  public getBoard(): BoardState {
    return this.currentState;
  }
}
