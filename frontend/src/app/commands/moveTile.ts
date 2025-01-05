import {UndoableCommand, UndoableSnapshot} from "interacto";
import {BoardState} from "../models/board-state";
import {StateService} from "../services/state.service";


export class MoveTile extends UndoableCommand {
  private state: BoardState;
  private shapshotCache: UndoableSnapshot;

  public constructor(private readonly stateService: StateService, private readonly index: number) {
    super();
  }

  public undo(): void {
    this.stateService.setBoard(structuredClone(this.state));
  }

  public redo(): void {
    this.state = structuredClone(this.stateService.getBoard());
    this.stateService.move(this.index);
  }

  public execution(): void {
    console.log('MoveTile execution');
    this.redo();
  }

  public override getVisualSnapshot(): UndoableSnapshot {
    if (this.shapshotCache === undefined) {
      this.shapshotCache = document.getElementById('main-grid-container')!.cloneNode(true) as HTMLElement;
      this.shapshotCache.id = 'snapshot';
      console.log('Snapshot created');
    }
    return this.shapshotCache;
  }
}
