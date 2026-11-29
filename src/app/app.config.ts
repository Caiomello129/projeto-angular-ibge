import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { routes } from './app.routes';
export const appConfig: ApplicationConfig = {
  providers: [provideIonicAngular({ mode: 'md' }), provideHttpClient(), provideRouter(routes)]
};
