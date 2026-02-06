import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Inicio } from './inicio/inicio';
import { Login } from './login/login';

const routes: Routes = [
  {path: 'inicio', component: Inicio},
  {path: 'login', component: Login},
  {path:'', redirectTo:'/inicio', pathMatch: 'full'}                    
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
