import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ProductService } from './../../services/productservice';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {

  product: any[] = [];

  loading = false;
  errorMessage = '';

  showProducts = true;

  constructor(
    private productService: ProductService,
    private authService: Auth,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    console.log('ngOnInit executed');

    this.showProducts = true;

    this.loadProducts();
  }

  toggleProducts(): void {

    this.showProducts = !this.showProducts;

    console.log('showProducts:', this.showProducts);
  }

  loadProducts(): void {

    this.loading = true;
    this.errorMessage = '';

    console.log('Calling GET products API...');

    this.productService.getProducts().subscribe({

      next: (response: any[]) => {

        console.log('Products received:', response);
        console.log('Product count:', response.length);

        this.product = response;

        this.loading = false;
        this.showProducts = true;

        console.log('PRODUCT LENGTH:', this.product.length);
        console.log('LOADING:', this.loading);
        console.log('SHOW PRODUCTS:', this.showProducts);

        // Force UI update
        this.cdr.detectChanges();
      },

      error: (error: any) => {

        console.error('API error:', error);

        this.errorMessage = 'Unable to get products.';
        this.loading = false;

        this.cdr.detectChanges();
      }

    });
  }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);
  }
}