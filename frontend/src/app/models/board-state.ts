import {signal, WritableSignal} from "@angular/core";

export class BoardState {
  private readonly cells: WritableSignal<Array<string>> = signal([]);
  private name: string;
  public boardId: number;

  public constructor(cells: Array<string>, name?: string, boardId?: number) {
    this.cells.set(cells);
    this.name = name ?? 'Board';
    this.boardId = boardId ?? -1;
  }

  public getCells(): WritableSignal<Array<string>> {
    return this.cells;
  }

  public getName(): string {
    return this.name;
  }

  public isMovePossible(index1: number): boolean {
    const index2 = this.cells().indexOf('');
    return index1 % 4 === index2 % 4 || Math.floor(index1 / 4) === Math.floor(index2 / 4);
  }

  public move(index: number): void {
    console.log("Move called");
    const emptyIndex = this.cells().indexOf('');
    if (emptyIndex === -1 || !this.isMovePossible(index)) {
      console.log("Move not possible");
      console.log(emptyIndex);
      console.log(index);
      return;
    }

    // Create a copy of the board
    const newCells = [...this.cells()];
    let currentEmptyIndex = emptyIndex;

    const distance = Math.abs(index - currentEmptyIndex);
    const direction = index > currentEmptyIndex ? 1 : -1;

    if (distance % 4 === 0) {
      // Move vertically
      for (let i = 0; i < distance; i += 4) {
        this.swapCells(newCells, currentEmptyIndex, currentEmptyIndex + 4 * direction);
        currentEmptyIndex += 4 * direction;
      }
    } else if (Math.floor(index / 4) === Math.floor(currentEmptyIndex / 4)) {
      // Move horizontally
      for (let i = 0; i < distance; i++) {
        this.swapCells(newCells, currentEmptyIndex, currentEmptyIndex + direction);
        currentEmptyIndex += direction;
      }
    }

    // Update the board with the new state
    this.cells.set(newCells);
  }

  private swapCells(cells: string[], index1: number, index2: number): void {
    const temp = cells[index1];
    cells[index1] = cells[index2];
    cells[index2] = temp;
  }

  public snapshot(): string {
    return JSON.stringify({
      cells: this.cells(),
      name: this.name,
      boardId: this.boardId
    });
  }

  public fromSnapshot(snapshot: string): void {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const data: {cells: [], name: string, boardId: number} = JSON.parse(snapshot);
    this.cells.set(data.cells);
    this.name = data.name;
    this.boardId = data.boardId;
  }
}
