import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { IUserLogin } from '../../../core/models/iuser-login';
import { AppUserAuth } from '../../../core/models/app-user-auth';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isSubmitting = false;
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.nonNullable.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  get username() {
    return this.loginForm.get('username')!;
  }

  get password() {
    return this.loginForm.get('password')!;
  }

  async login(): Promise<void> {
    this.isSubmitting = true;

    const data: IUserLogin = {
      username: this.username.value,
      password: this.password.value
    };

    if (this.loginForm.valid) {
      this.authService.login(data).subscribe({
        next: (response: AppUserAuth) => {
          if (response.isAuthenticated) {
            this.router.navigate(['/']);
          }
        },
        error: (error: HttpErrorResponse) => {
          this.isSubmitting = false;
          this.loginForm.enable();
        }
      });
    }
  }
}
