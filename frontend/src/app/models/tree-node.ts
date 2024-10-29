import {BoardState} from "./board-state";

export class TreeNode {
  private readonly children: Array<TreeNode>;
  private readonly storedState: BoardState;

  public constructor(state: BoardState) {
    this.storedState = state;
  }
}
