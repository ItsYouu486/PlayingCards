import { Component, inject, type OnDestroy} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { Login } from './services/login/login';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import type { Subscription } from 'rxjs';
import { MatButton } from '@angular/material/button';
@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [CommonModule, RouterOutlet, MatIcon, MatToolbar, MatButton]
})
export class App implements OnDestroy {
  private router = inject(Router);
 	loginService = inject(Login);

  private logoutSubscription: Subscription | null = null;

 	logout() {
 		this.logoutSubscription = this.loginService.logout().subscribe({
 			next: _ => { this.navigateToLogin(); },
 			error: _ => { this.navigateToLogin(); }
 		})
 	}

 	navigateToLogin() {
 		this.router.navigate(['login']);
 	}

 	navigateHome() {
 		this.router.navigate(['home']);
 	}

  ngOnDestroy(): void {
    this.logoutSubscription?.unsubscribe();
  }


}
