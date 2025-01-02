export class BoardState {
  private cells: Array<string>;
  private readonly name: string;
  public readonly boardId: number;

  public constructor(cells: Array<string>, name?: string, boardId?: number) {
    this.cells = cells;
    this.name = name ?? 'Board';
    this.boardId = boardId ?? -1;
  }

  public getCells(): Array<string> {
    return this.cells;
  }

  public getName(): string {
    return this.name;
  }

  private canMove(index1: number, index2: number): boolean {
    // Move the cells if they are on the same line or same column
    return index1 % 4 === index2 % 4 || Math.floor(index1 / 4) === Math.floor(index2 / 4);
  }

  public move(index: number): void {
    const emptyIndex = this.cells.indexOf('');
    if (emptyIndex === -1 || !this.canMove(index, emptyIndex)) {
      return;
    }

    // Create a copy of the board
    const newCells = [...this.cells];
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
    this.cells = newCells;
  }

  private swapCells(cells: string[], index1: number, index2: number): void {
    const temp = cells[index1];
    cells[index1] = cells[index2];
    cells[index2] = temp;
  }
}
