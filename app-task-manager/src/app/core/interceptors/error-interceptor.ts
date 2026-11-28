import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, Observable, throwError } from "rxjs";
import { ToastService } from "../services/toast.service";

export enum STATUS {
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
  OK = 200,
}

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  private router = inject(Router);
  private toast = inject(ToastService);

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => this.handleError(error))
    );
  }

  private handleError(
    error: HttpErrorResponse
  ): Observable<never> {
    if (error.status === 0) {
      this.toast.error('No se pudo conectar con el servidor');

      return throwError(() => error);
    }

    const apiError = error.error;

    if (apiError?.message) {
      if (Array.isArray(apiError.errors) && apiError.errors.length > 0) {
        apiError.errors.forEach((msg: string) => {
          this.toast.error(msg);
        });
      } else {
        this.toast.error(apiError.message);
      }
    } else {
      this.toast.error(`${error.status} ${error.statusText}`);
    }

    if (error.status === STATUS.UNAUTHORIZED) {
      this.router.navigateByUrl('/auth/login');
    }

    return throwError(() => error);
  }
}
