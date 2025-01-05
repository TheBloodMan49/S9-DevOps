import { Component } from '@angular/core';
import {InteractoModule} from "interacto-angular";
import {TreeHistoryModule} from "../../history.module";

@Component({
  selector: 'app-tree-history-view',
  standalone: true,
  imports: [
    InteractoModule, TreeHistoryModule
  ],
  templateUrl: './tree-history-view.component.html',
  styleUrl: './tree-history-view.component.css'
})
export class TreeHistoryViewComponent {

}
