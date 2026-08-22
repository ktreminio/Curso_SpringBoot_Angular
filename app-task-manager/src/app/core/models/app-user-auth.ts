export class AppUserAuth {
  public isAuthenticated: boolean;
  public accessToken: string;

  constructor(){
    this.isAuthenticated = false;
    this.accessToken = '';
  }
}
