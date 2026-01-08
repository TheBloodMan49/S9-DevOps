import {NgModule} from "@angular/core";
import {interactoTreeUndoProviders} from "interacto-angular";


@NgModule({
  providers: [interactoTreeUndoProviders()]
})
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class TreeHistoryModule {
}
