import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IUserLogin } from "../models/iuser-login";
import { BehaviorSubject, map, Observable } from "rxjs";
import { AppUserAuth } from "../models/app-user-auth";
import { ConfigService } from "./config/config.service";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private appUserSubject: BehaviorSubject<AppUserAuth | null>;
  public appUserAuth: Observable<AppUserAuth | null>;

  constructor(
    private http: HttpClient,
    private config: ConfigService
  ){ this.appUserSubject = this.getUserLoggedIn();
    this.appUserAuth = this.appUserSubject.asObservable();
  }

  login(userLogin: IUserLogin) : Observable<AppUserAuth> {
    const apiUrl = this.config.getValue('API_URL');
    const url = apiUrl + this.config.getValue('LOGIN_URL');
    const params = new URLSearchParams();

    params.append('email', userLogin.username);
    params.append('password', userLogin.password);

    return this.http.post<AppUserAuth>(
      url,
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      })
      .pipe(
        map(
          (response: AppUserAuth) => {
            localStorage.setItem('appUserAuth', JSON.stringify(response));
            return response;
          }
        )
      );
  }

  getUserLoggedIn(): BehaviorSubject<AppUserAuth | null> {
    let appUserAuth = JSON.parse(sessionStorage.getItem('appUserAuth')!);

    if (!appUserAuth) {
      appUserAuth = null;
    }

    return new BehaviorSubject<AppUserAuth | null>(appUserAuth);
  }
}
