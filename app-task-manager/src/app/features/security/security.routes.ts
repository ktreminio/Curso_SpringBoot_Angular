import { Route } from "@angular/router";
import { Login } from "./login/login";

export const SECURITY_ROUTE: Route[] = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    component: Login
  },
];
