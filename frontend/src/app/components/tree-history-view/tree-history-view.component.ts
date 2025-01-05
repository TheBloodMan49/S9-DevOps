import { Component } from '@angular/core';
import {InteractoModule} from "interacto-angular";

@Component({
  selector: 'app-tree-history-view',
  standalone: true,
  imports: [
    InteractoModule
  ],
  templateUrl: './tree-history-view.component.html',
  styleUrl: './tree-history-view.component.css'
})
export class TreeHistoryViewComponent {

}
