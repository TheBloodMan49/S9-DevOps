import {NgModule} from "@angular/core";
import {interactoTreeUndoProviders} from "interacto-angular";


@NgModule({
  providers: [interactoTreeUndoProviders()]
})
export class TreeHistoryModule {
}
