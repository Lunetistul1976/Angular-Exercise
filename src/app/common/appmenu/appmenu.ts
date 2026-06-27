import { CommonModule } from '@angular/common';
import { Component, DoCheck, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../store/auth.store';

@Component({
  selector: 'app-appmenu',
  imports: [RouterLink, MatToolbarModule, MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './appmenu.html',
  styleUrl: './appmenu.css',
})
export class Appmenu implements DoCheck {

  showMenu = true;
  readonly authStore = inject(AuthStore);
  private router = inject(Router);

  
  ngDoCheck(): void {
    let currentUrl = this.router.url;
    if (currentUrl === '/login' || currentUrl === '/register') {
      this.showMenu = false;
    } else {
      this.showMenu = true;
    }
  }

  logout() {
    this.authStore.logout();
  }
}
