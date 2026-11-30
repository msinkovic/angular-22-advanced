import {ApplicationConfig, InjectionToken, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter, withComponentInputBinding} from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient, withFetch} from '@angular/common/http';
import {environment} from '../environments/environment';

export const API_URL = new InjectionToken('API_URL');
export const APP_VERSION = new InjectionToken('APP_VERSION');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    {
      provide: API_URL,
      useValue: environment.apiUrl
    },
    {
      provide: APP_VERSION,
      useValue: '1.0.0'
    },
    provideHttpClient(withFetch())
  ]
};
