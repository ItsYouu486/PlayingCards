import { Component, inject, type OnDestroy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import type { Subscription } from 'rxjs';
import { Login, type Credentials } from '../../services/login/login';
import type { User } from '../../models/user.model';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent implements OnDestroy {

  private formBuilder = inject(FormBuilder);
  private loginService = inject(Login);
  private router = inject(Router);

  private loginSubscripton: Subscription | null = null;

	loginFormGroup = this.formBuilder.group({
 		'username': ['', [Validators.required]],
 		'password': ['', [Validators.required]]
 	});

 	invalidCredentials = false;

 	login() {
 		this.loginSubscripton = this.loginService.login(
      this.loginFormGroup.value as Credentials )
      .subscribe({
 			next: (result: User | null | undefined) => {
        this.navigateHome();
      },
 			error: error => {

        this.invalidCredentials = true;
      }
 		});
 	}

   	navigateHome() {
 		this.router.navigate(['home']);
 	}

 	ngOnDestroy(): void {
 		this.loginSubscripton?.unsubscribe();
 	}

}
