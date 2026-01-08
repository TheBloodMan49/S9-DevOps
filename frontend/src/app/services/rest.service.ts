import { Injectable } from '@angular/core';
import { BoardState } from '../models/board-state';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, map } from 'rxjs';

interface Motif {
  id: number;
  motif: Array<string>;
  nbTimes: number;
}

interface BoardResponse {
  startingGrid: Array<string>;
  name: string;
  boardId: number;
  motifs: Array<Motif>;
}

interface LeaderboardResponse {
  boardId: number;
  scores: Array<{ player: string, score: number }>;
}

@Injectable({
  providedIn: 'root'
})
export class RestService {

  public constructor(private readonly http: HttpClient) {}

  public async getPossibleBoards(): Promise<Array<BoardState>> {
    return firstValueFrom(this.http.get<Array<BoardResponse>>('/api/grids').pipe(map((ans) => {
      return ans.map((board) => {
        return new BoardState({
          cells: board.startingGrid,
          name: board.name,
          boardId: board.boardId,
          motifs: board.motifs
        });
      });
    })));
  }

  public async getLeaderboard(boardId: number): Promise<Array<{ player: string, score: number }>> {
    return firstValueFrom(this.http.get<LeaderboardResponse>(`/api/leaderboards/${boardId}`).pipe(map((ans) => {
      if ((Boolean(ans)) && typeof ans === 'object' && 'boardId' in ans && 'scores' in ans) {
        return ans.scores;
      } else {
        return [];
      }
    })));
  }

  public postScore(boardId: number, playerName: string, score: number): void {
    this.http.post(`/api/score/${boardId}`, { player: playerName, score: score }).subscribe();
  }
}
