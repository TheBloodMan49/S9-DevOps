import { Routes } from '@angular/router';
import { BoardViewComponent } from './components/board-view/board-view.component';

export const routes: Routes = [
  {
    path: 'board',
    component: BoardViewComponent,
  },
  {
    path: '**',
    redirectTo: '/board',
  }
];
