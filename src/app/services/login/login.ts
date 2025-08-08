import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../models/user.model';
import { map, Observable, tap } from 'rxjs';

export interface Credentials {
  username: string,
  password: string
}

@Injectable({
  providedIn: 'root'
})
export class Login {

  private http = inject(HttpClient);
  private BASE_URL = 'http://localhost:8000';

  user = signal<User | undefined | null>(undefined);

  constructor (){

  }

  login(credentials: Credentials): Observable<User | null | undefined>{

    // return this.http.post(this.BASE_URL + '/sessions/login/', credentials).pipe(
    //   tap((result : any) => {
    //     localStorage.setItem('token', result['token']);
    //     const user = Object.assign(new User(), result['user']);
    //     this.user.set(user);
    //   }),
    //   map((result : any) =>{
    //     return this.user();
    //   })
    // )

    const user = new User();
    user.username = credentials.username;

    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', 'mock-token');

    this.user.set(user);

    return new Observable(observer => {
      observer.next(user);
      observer.complete();
    });
  }

 	getUser(): Observable<User | null | undefined> {
 		// return this.http.get(this.BASE_URL + '/sessions/me/').pipe(
 		// 	tap((result: any) => {
 		// 		const user = Object.assign(new User(), result);
 		// 		this.user.set(user);
 		// 	}),
 		// 	map((result: any) => { return this.user(); })
		// )

    const userData = localStorage.getItem('user');
    let user: User | null = null;
    if (userData) {
      user = Object.assign(new User(), JSON.parse(userData));
      this.user.set(user);
    } else {
      this.user.set(null);
    }
    return new Observable(observer => {
      observer.next(this.user());
      observer.complete();
    });
  }

 	logout() : Observable<null> {
 		// return this.http.get(this.BASE_URL + '/sessions/logout/').pipe(
 		// 	tap((result: any) => {
 		// 		localStorage.removeItem('token');
 		// 		this.user.set(null);
 		// 	})
 		// )

  localStorage.removeItem('token');
  localStorage.removeItem('user');
  this.user.set(null);

  return new Observable(observer => {
    observer.next(null);
    observer.complete();
  });

 	}


}
