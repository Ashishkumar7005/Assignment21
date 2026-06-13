import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html'
})
export class AuthComponent {
  activeTab = signal<'login' | 'signup'>('login');

  // Login fields
  loginEmail = '';
  loginPassword = '';

  // Signup fields
  signupName = '';
  signupEmail = '';
  signupPassword = '';

  loading = false;
  errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    if (!this.loginEmail || !this.loginPassword) {
      this.errorMsg = 'Please fill in all fields';
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.auth.login(this.loginEmail, this.loginPassword)
      .then(user => {
        if (user.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/customer']);
        }
      })
      .catch(err => {
        this.errorMsg = err.message || 'Login failed';
      })
      .finally(() => this.loading = false);
  }

  signup(): void {
    if (!this.signupName || !this.signupEmail || !this.signupPassword) {
      this.errorMsg = 'Please fill in all fields';
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.auth.signup(this.signupName, this.signupEmail, this.signupPassword)
      .then(() => {
        this.router.navigate(['/customer']);
      })
      .catch(err => {
        this.errorMsg = err.message || 'Signup failed';
      })
      .finally(() => this.loading = false);
  }
}