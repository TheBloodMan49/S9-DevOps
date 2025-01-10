import {UndoableCommand, UndoableSnapshot} from "interacto";
import {StateService} from "../services/state.service";


export class MoveTile extends UndoableCommand {
  private state: string;
  private snapshotCache: UndoableSnapshot;

  public constructor(private readonly stateService: StateService, private readonly index: number) {
    super();
  }

  public undo(): void {
    this.stateService.setBoardFromSnapshot(this.state);
    this.stateService.getScore().update((x) => x + 1);
  }

  public redo(): void {
    this.state = this.stateService.getBoard().snapshot();
    this.stateService.move(this.index);
    this.stateService.getScore().update((x) => x + 1);
    if (this.stateService.getBoard().isPatternComplete()) {
      let curMotif = this.stateService.getBoard().nextMotif();
      if (curMotif === 0) {
        this.stateService.endGame();
      }
    }
    if (this.stateService.isGameEnded()) {
      // console.log('Game ended');
    }
    // console.log(this.stateService.getScore()());
  }

  public execution(): void {
    // console.log('MoveTile execution');
    this.redo();
  }

  public override getVisualSnapshot(): UndoableSnapshot {
    if (this.snapshotCache === undefined) {
      // this.shapshotCache = document.getElementById('main-grid-container')!.cloneNode(true) as HTMLElement;
      // this.shapshotCache.id = 'snapshot';
      this.snapshotCache = this.stateService.getBoard().toHTML();
      // console.log('Snapshot created');
    }
    return this.snapshotCache;
  }
}
