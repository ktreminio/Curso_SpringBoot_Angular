import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IUserLogin } from "../models/iuser-login";
import { Observable } from "rxjs";
import { AppUserAuth } from "../models/app-user-auth";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private http: HttpClient
  ){}

  login(userLogin: IUserLogin) : Observable<AppUserAuth> {
    
  }
}
