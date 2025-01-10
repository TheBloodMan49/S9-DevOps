import {Component, OnInit, signal, WritableSignal} from '@angular/core';
import { FormsModule } from "@angular/forms";
import { BoardState } from "../../models/board-state";
import { GameService } from "../../services/game.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-menu-view',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './menu-view.component.html',
  styleUrl: './menu-view.component.css'
})
export class MenuViewComponent implements OnInit {
  protected playerName: string;
  protected possibleBoards: WritableSignal<Array<BoardState>> = signal([]);

  public constructor(private readonly gameService: GameService, private readonly router: Router) {
    this.playerName = 'Player 1';
  }

  public async ngOnInit(): Promise<void> {
    await this.initializePossibleBoards();
  }

  private async initializePossibleBoards(): Promise<void> {
    this.possibleBoards.set(await this.getPossibleBoards());
  }

  public async getPossibleBoards(): Promise<Array<BoardState>> {
    return this.gameService.getRestService().getPossibleBoards();
  }

  public async selectBoard(board: BoardState): Promise<void> {
    this.gameService.getStateService().setBoard(board);
    this.gameService.getStateService().setPlayerName(this.playerName);
    await this.router.navigate(['/board']);
  }
}
