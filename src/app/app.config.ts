import {
  ApplicationConfig,
  InjectionToken,
  provideBrowserGlobalErrorListeners,
  isDevMode,
} from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";

import { routes } from "./app.routes";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { environment } from "../environments/environment";
import { loggingInterceptor } from "./interceptors/logging-interceptor";
import { authInterceptor } from "./interceptors/auth-interceptor";
import { errorInterceptor } from "./interceptors/error-interceptor";
import { provideClientHydration } from "@angular/platform-browser";
import { TranslocoHttpLoader } from "./transloco-loader";
import { provideTransloco } from "@jsverse/transloco";

export const API_URL = new InjectionToken("API_URL");
export const APP_VERSION = new InjectionToken("APP_VERSION");

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    {
      provide: API_URL,
      useValue: environment.apiUrl,
    },
    {
      provide: APP_VERSION,
      useValue: "1.0.0",
    },
    provideHttpClient(
      withInterceptors([loggingInterceptor, errorInterceptor, authInterceptor]),
    ),
    provideClientHydration(),
    provideHttpClient(),
    provideTransloco({
      config: {
        availableLangs: ["hr", "en"],
        defaultLang: "hr",
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
  ],
};
