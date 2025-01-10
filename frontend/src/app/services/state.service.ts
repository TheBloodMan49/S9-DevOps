import {Injectable, signal, WritableSignal} from '@angular/core';
import {Player} from "../models/player";
import {BoardState} from "../models/board-state";

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private player: Player = new Player('');
  private currentState: BoardState;
  private gameEnded: boolean;

  public constructor() {
    this.gameEnded = false;
  }
  private readonly score: WritableSignal<number> = signal(0);


  public setBoard(state: BoardState): void {
    this.currentState = state;
  }

  public setBoardFromSnapshot(snapshot: string): void {
    this.currentState.fromSnapshot(snapshot);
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

  public isMovePossible(index: number): boolean {
    return this.currentState.isMovePossible(index);
  }

  public move(index: number): void {
    this.currentState.move(index);
  }

  public startGame() {
    this.gameEnded = false;
  }

  public isGameEnded(): boolean {
    return this.gameEnded;
  }

  public getScore(): WritableSignal<number> {
    return this.score;
  }
}
