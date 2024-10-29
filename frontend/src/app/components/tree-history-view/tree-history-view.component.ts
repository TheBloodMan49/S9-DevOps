import { Component } from '@angular/core';
import {TreeHistory} from "../../models/tree-history";

@Component({
  selector: 'app-tree-history-view',
  standalone: true,
  imports: [],
  templateUrl: './tree-history-view.component.html',
  styleUrl: './tree-history-view.component.css'
})
export class TreeHistoryViewComponent {
    private readonly history: TreeHistory;

}
