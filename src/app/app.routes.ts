import { Routes } from '@angular/router';
import { Signup } from './signup/signup';
import { Signin } from './signin/signin';

export const routes: Routes = [
  { path: '', component: Signup },
  { path: 'signin', component: Signin }
];
