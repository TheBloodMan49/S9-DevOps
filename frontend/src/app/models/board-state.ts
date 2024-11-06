export class BoardState {
  private readonly cells: Array<string>;

  public constructor(cells: Array<string>) {
    this.cells = cells;
  }

  public getCells(): Array<string> {
    return this.cells;
  }
}
