import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import {interactoTreeUndoProviders} from 'interacto-angular';
import {provideHttpClient} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideZonelessChangeDetection(),
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    provideAnimations(),
    interactoTreeUndoProviders(true),
    provideHttpClient()
  ]
};
