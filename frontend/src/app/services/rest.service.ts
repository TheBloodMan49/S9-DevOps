import { Injectable } from '@angular/core';
import {BoardState} from "../models/board-state";

@Injectable({
  providedIn: 'root'
})
export class RestService {

  public getPossibleBoards(): Array<BoardState> {
    const grid = new Array<string>;
    for (let i = 0; i < 16; i++) {
      if (i === 15) {
        grid[i] = '';
      }
      else if(i % 2 === 0) {
        grid[i] = 'dev/npm.webp';
      } else {
        grid[i] = 'dev/ts.webp';
      }
    }
    const state = new BoardState(grid, "Board 1");
    return [state]; // TODO
  }
}
