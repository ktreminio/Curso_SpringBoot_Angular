export class UserProfile {

  constructor() {
    this.email = '';
    this.username = '';
    this.firstName = '';
    this.lastName = '';
  }

  public email: string;
  public username: string;
  public firstName: string;
  public lastName: string;

  public get fullName(): string {
    return `${this.firstName} ${this.lastName ? this.lastName : ''}`;
  }
}
