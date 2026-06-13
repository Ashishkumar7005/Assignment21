import { Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html'
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}

  isAdmin = computed(() => this.auth.currentUser()?.role === 'admin');
  isCustomer = computed(() => this.auth.currentUser()?.role === 'customer');

  logout() {
    this.auth.logout();
  }
}