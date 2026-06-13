import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private currentUserSignal = signal<User | null>(
    JSON.parse(sessionStorage.getItem('shopzone_user') || 'null')
  );

  constructor(private router: Router) {}

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.currentUserSignal() !== null;
  }

  // Get current user
  currentUser() {
    return this.currentUserSignal();
  }

  // Get token
  getToken(): string | null {
    return sessionStorage.getItem('shopzone_token');
  }

  // Login
  login(email: string, password: string): Promise<User> {
    return fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          sessionStorage.setItem('shopzone_token', data.token);
          sessionStorage.setItem('shopzone_user', JSON.stringify(data.user));
          this.currentUserSignal.set(data.user);
          return data.user;
        }
        throw new Error(data.message || 'Login failed');
      });
  }

  // Signup
  signup(name: string, email: string, password: string): Promise<User> {
    return fetch('http://localhost:3000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role: 'customer' })
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          sessionStorage.setItem('shopzone_token', data.token);
          sessionStorage.setItem('shopzone_user', JSON.stringify(data.user));
          this.currentUserSignal.set(data.user);
          return data.user;
        }
        throw new Error(data.message || 'Signup failed');
      });
  }

  // Logout
  logout(): void {
    sessionStorage.removeItem('shopzone_token');
    sessionStorage.removeItem('shopzone_user');
    this.currentUserSignal.set(null);
    this.router.navigate(['/']);
  }
}