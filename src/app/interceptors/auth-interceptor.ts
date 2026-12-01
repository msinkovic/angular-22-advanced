import { HttpInterceptorFn } from "@angular/common/http";
import {inject} from "@angular/core";
import {UserService} from "../services/user-service";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const user = inject(UserService).currentUser();
  if (!user) return next(req);

  return next(
      req.clone({ setHeaders: { Authorization: `Bearer demo-token-${user.id}` } }),
  );
};
