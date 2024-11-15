import { Component } from '@angular/core';
import {FormsModule} from "@angular/forms";
import {BoardState} from "../../models/board-state";
import {GameService} from "../../services/game.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-menu-view',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './menu-view.component.html',
  styleUrl: './menu-view.component.css'
})
export class MenuViewComponent {
  protected playerName: string;
  protected possibleBoards: Array<BoardState>;

  public constructor(private readonly gameService: GameService, private readonly router: Router) {
    this.playerName = 'Player 1';
    this.possibleBoards = this.getPossibleBoards();
  }

  public getPossibleBoards(): Array<BoardState> {
    return this.gameService.getRestService().getPossibleBoards();
  }

  public async selectBoard(board: BoardState): Promise<void> {
    // Set the board in the game service
    // Set the player name in the game service
    // And navigate to /board

    this.gameService.getStateService().setBoard(board);
    this.gameService.getStateService().setPlayerName(this.playerName);
    const res = await this.router.navigate(['/board']);
    console.log(res);
  }
}
