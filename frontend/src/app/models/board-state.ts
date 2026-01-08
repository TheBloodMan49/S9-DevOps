import {signal, WritableSignal} from "@angular/core";

interface Motif {
  motif: Array<string>;
  nbTimes: number;
  id: number;
}

interface BoardStateOptions {
  cells: Array<string>;
  name?: string;
  boardId?: number;
  motifs?: Array<Motif>;
}

export class BoardState {
  private readonly cells: WritableSignal<Array<string>> = signal([]);
  private name: string;
  private boardId: number;
  private readonly motifs: Array<Motif>;
  private currentMotif: number;

  public constructor(options: BoardStateOptions) {
    this.cells.set(options.cells);
    this.name = options.name ?? 'Board';
    this.boardId = options.boardId ?? -1;
    this.motifs = options.motifs ?? [];
    this.currentMotif = 0;
  }

  public getCells(): WritableSignal<Array<string>> {
    return this.cells;
  }

  public getName(): string {
    return this.name;
  }

  public getCurrentMotif(): Motif {
    return this.motifs[this.currentMotif];
  }

  public nextMotif(): number {
    this.currentMotif = (this.currentMotif + 1) % this.motifs.length;
    return this.currentMotif;
  }

  public isMovePossible(index1: number): boolean {
    const index2 = this.cells().indexOf('');
    return index1 % 4 === index2 % 4 || Math.floor(index1 / 4) === Math.floor(index2 / 4);
  }

  public move(index: number): void {
    const emptyIndex = this.cells().indexOf('');
    if (emptyIndex === -1 || !this.isMovePossible(index)) {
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

  public getBoardId(): number {
    return this.boardId;
  }

  public isPartOfPattern(i: number): boolean {
    if (this.cells()[i] === '') {
      return false;
    }
    if (
      i%4 !== 0 &&
      this.cells()[i] === this.getCurrentMotif().motif[1] &&
      this.cells()[i-1] === this.getCurrentMotif().motif[0]
    ) { return true; }
    else if (
      i%4 !== 3 &&
      this.cells()[i] === this.getCurrentMotif().motif[0] &&
      this.cells()[i+1] === this.getCurrentMotif().motif[1]
    ) { return true; }
    return false;
  }

  public isPatternComplete(): boolean {
    let nb = 0;
    for (let i = 0; i < 16; i++) {
      if (this.isPartOfPattern(i)) {
        nb++;
      }
    }
    return nb === 2*this.getCurrentMotif().nbTimes ||
      (
        this.getCurrentMotif().motif[0] === this.getCurrentMotif().motif[1] &&
        nb === this.getCurrentMotif().nbTimes+1
      );
  }

  public toHTML(): HTMLElement {
    const element = document.getElementById('main-grid-container');
    if (!element) {
      throw new Error('main-grid-container not found');
    }
    if (!(element instanceof HTMLElement)) {
      throw new Error('main-grid-container is not an HTMLElement');
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    const html = element.cloneNode(true) as HTMLElement;
    html.id = 'snapshot';
    const els = html.getElementsByClassName('cell-img');
    for (let i = 0; i < els.length; i++) {
      const item = els.item(i);
      if (item) {
        item.setAttribute('src', this.cells()[i]);
      }
    }
    return html;
  }
}
