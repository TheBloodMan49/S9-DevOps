import { Injectable } from '@angular/core';
import {BoardState} from "../models/board-state";
import {HttpClient} from "@angular/common/http";
import {firstValueFrom, map} from "rxjs";

interface BoardResponse {
  startingGrid: Array<string>;
  name: string;
  boardId: number;
}

@Injectable({
  providedIn: 'root'
})
export class RestService {

  public constructor(private readonly http: HttpClient) {
  }

  public async getPossibleBoards(): Promise<Array<BoardState>> {

    return firstValueFrom(this.http.get('/api/grids').pipe(map((ans: unknown) => {
      if (Array.isArray(ans)) {
        return ans.map((board: BoardResponse) => {
          return new BoardState(board.startingGrid, board.name, board.boardId);
        });
      }
        else {
        return [];
        }
      })
    ));

    /*const grid = new Array<string>;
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
    const state = new BoardState(grid, "Web dev");
    return [state]; // TODO*/
  }
}
