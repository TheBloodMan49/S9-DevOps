import {Component, signal, WritableSignal, AfterViewInit} from '@angular/core';
import {InteractoModule} from "interacto-angular";
import {TreeHistoryModule} from "../../history.module";
import {StateService} from "../../services/state.service";

@Component({
  selector: 'app-tree-history-view',
  standalone: true,
  imports: [
    InteractoModule, TreeHistoryModule
  ],
  templateUrl: './tree-history-view.component.html',
  styleUrl: './tree-history-view.component.css'
})
export class TreeHistoryViewComponent implements AfterViewInit {
  protected readonly root: WritableSignal<HTMLElement|undefined> = signal(undefined);

  public constructor(
    private readonly stateService: StateService,
  ) {}

  public ngAfterViewInit(): void {
    this.root.set(this.stateService.getBoard().toHTML());
  }

}
