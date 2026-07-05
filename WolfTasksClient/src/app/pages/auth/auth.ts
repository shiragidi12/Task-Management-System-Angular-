import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class AuthComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isLogin = true;
  name = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/teams']);
    }
  }

  toggleMode(): void {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
    this.successMessage = '';
  }

  submit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const action = this.isLogin
      ? this.authService.login(this.email, this.password)
      : this.authService.register(this.name, this.email, this.password);

    action.subscribe({
      next: () => {
        this.successMessage = this.isLogin ? 'Logged in successfully.' : 'Account created successfully.';
        this.router.navigate(['/teams']);
      },
      error: () => {
        this.errorMessage = this.isLogin
          ? 'Unable to sign in. Check your email and password.'
          : 'Unable to create the account. Please try again.';
      }
    });
  }
}
