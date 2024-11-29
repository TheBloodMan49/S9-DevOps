import { Injectable } from '@angular/core';
import {Player} from "../models/player";
import {Leaderboard} from "../models/leaderboard";
import {BoardState} from "../models/board-state";

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private player: Player;
  private readonly leaderboard: Leaderboard;
  private currentState: BoardState;


  public setBoard(state: BoardState): void {
    this.currentState = state;
  }

  public getBoard(): BoardState {
    return this.currentState;
  }

  public setPlayerName(name: string): void {
    this.player = new Player(name);
  }

  public getPlayer(): Player {
    return this.player;
  }

  public move(index: number): void {
    this.currentState.move(index);
  }
}
