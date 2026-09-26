import { HttpClient } from "@angular/common/http";
import { Inject, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { IUserLogin } from "../models/iuser-login";
import { BehaviorSubject, map, Observable } from "rxjs";
import { AppUserAuth } from "../models/app-user-auth";
import { ConfigService } from "./config/config.service";
import { isPlatformBrowser } from "@angular/common";
import { UserProfile } from "../models/user-profile";
import { jwtDecode } from 'jwt-decode';
import { Router } from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private appUserSubject: BehaviorSubject<AppUserAuth | null>;
  private userProfileSubject: BehaviorSubject<UserProfile | null>;
  public appUserAuth: Observable<AppUserAuth | null>;
  private router = inject(Router);

  constructor(
    private http: HttpClient,
    private config: ConfigService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.appUserSubject = this.getUserLoggedIn();
    this.appUserAuth = this.appUserSubject.asObservable();
    this.userProfileSubject = new BehaviorSubject<UserProfile | null>(null);
  }

  public get userValue(): AppUserAuth | null {
    return this.appUserSubject.value;
  }

  public get userProfile$(): Observable<UserProfile | null> {
    return this.userProfileSubject.asObservable();
  }

  login(userLogin: IUserLogin): Observable<AppUserAuth> {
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
      }
    ).pipe(
      map((response: AppUserAuth) => {

        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem(
            'appUserAuth',
            JSON.stringify(response)
          );
        }

        this.appUserSubject.next(response);
        this.updateUserProfile();

        return response;
      })
    );
  }

  private updateUserProfile() {
    const token = this.userValue?.accessToken;

    if (!token) {
      this.userProfileSubject.next(null);
      return;
    }

    try {
      const decodedToken: any = jwtDecode(token);
      const userData = decodedToken?.userInformation;

      if (!userData) {
        this.userProfileSubject.next(null);
        return;
      }

      const user = new UserProfile();
      Object.assign(user, userData);
      this.userProfileSubject.next(user);
    } catch (e) {
      console.error('Error al decodificar el token:', e);
      this.userProfileSubject.next(null);
    }
  }

  getUserLoggedIn(): BehaviorSubject<AppUserAuth | null> {

    if (!isPlatformBrowser(this.platformId)) {
      return new BehaviorSubject<AppUserAuth | null>(null);
    }

    const storedUser = localStorage.getItem('appUserAuth');

    if (!storedUser) {
      return new BehaviorSubject<AppUserAuth | null>(null);
    }

    return new BehaviorSubject<AppUserAuth | null>(
      JSON.parse(storedUser)
    );
  }

  logout(): void {

    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('appUserAuth');
    }

    this.appUserSubject.next(null);
    this.router.navigateByUrl('/auth/login');
  }

  checkToken(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    const storedUser = localStorage.getItem('appUserAuth');
    if(!storedUser) return false;

    try {
      const user: AppUserAuth = JSON.parse(storedUser);
      const token = user.accessToken;

      const decodedToken: any = jwtDecode(token);
      const expirationTime = decodedToken.exp * 1000;
      const remainingTime = expirationTime - Date.now();

      if (remainingTime <= 0) {
        return false;
      }

      return true;
    } catch (e) {
      console.error('Error en la validacion del token: ', e);
      return false;
    }
  }
}
