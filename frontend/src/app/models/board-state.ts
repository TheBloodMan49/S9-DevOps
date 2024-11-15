export class BoardState {
  private readonly cells: Array<string>;
  private readonly name: string;

  public constructor(cells: Array<string>, name?: string) {
    this.cells = cells;
    this.name = name ?? 'Board';
  }

  public getCells(): Array<string> {
    return this.cells;
  }

  public getName(): string {
    return this.name;
  }
}
