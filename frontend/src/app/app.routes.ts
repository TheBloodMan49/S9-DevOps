import { Routes } from '@angular/router';
import { BoardViewComponent } from './components/board-view/board-view.component';
import {MenuViewComponent} from "./components/menu-view/menu-view.component";

export const routes: Routes = [
  {
    path: 'board',
    component: BoardViewComponent,
  },
  {
    path: '',
    component: MenuViewComponent,
  },
  {
    path: '**',
    redirectTo: '/',
  }
];
