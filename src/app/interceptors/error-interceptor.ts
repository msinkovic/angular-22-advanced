import {HttpErrorResponse, HttpInterceptorFn} from "@angular/common/http";
import {inject} from "@angular/core";
import {catchError, throwError} from "rxjs";
import {NotificationService} from "../services/notification";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notification = inject(NotificationService);

  return next(req).pipe(
      catchError((error: HttpErrorResponse) => {
        const message =
            error.status === 0 ? "Server nije dostupan." : `Greška ${error.status}`;
        notification.show(message);
        return throwError(() => error);
      }),
  );
};
