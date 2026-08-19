import { Routes } from '@angular/router';
import { Login } from './login/login';
import { AddProduct } from './products/add-product/add-product';
import { authGuard } from './guards/auth-guard';
import { Product } from './products/product/product';

export const routes: Routes = [{
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },{
    path: 'products',
    component: Product,
    canActivate: [authGuard]
  },

  {
    path: 'add-product',
    component: AddProduct,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];