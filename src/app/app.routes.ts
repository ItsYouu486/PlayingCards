import { MonsterComponent } from './pages/monster/monster';
import { MonsterList } from './pages/monster-list/monster-list';
import { Routes } from '@angular/router';
import { NotFound } from './pages/not-found/not-found';
import { LoginComponent } from './pages/login/login';
import { isLoggedInGuard } from './guards/is-logged-in-guard';

 export const routes: Routes = [{
 	path: '',
 	redirectTo: 'home',
 	pathMatch: 'full',
 },{
 	path: 'home',
 	component: MonsterList,
 	canActivate: [isLoggedInGuard]
 },{
 	path: 'login',
 	component: LoginComponent
 }, {
 	path: 'monster',
 	children: [{
 		path: '',
 		component: MonsterComponent,
 		canActivate: [isLoggedInGuard]
 	}, {
 		path: ':monster',
 		component: MonsterComponent,
 		canActivate: [isLoggedInGuard]
 	}]
 }, {
 	path: '**',
 	component: NotFound
 }];
