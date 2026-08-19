import {Component,OnInit,OnChanges,OnDestroy,SimpleChanges} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ProductService} from './../../services/productservice'
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit, OnChanges, OnDestroy {
  product: any[] = [];

  loading = false;

  errorMessage = '';

  showProducts = true;

  constructor(
    private productService: ProductService,
    private authService: Auth,
    private router: Router
  ) {
    console.log('Products constructor executed');
  }

  ngOnInit(): void {
    console.log('ngOnInit executed');

    this.loadProducts();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges executed', changes);
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy executed');
  }
loadProducts(): void {

  this.loading = true;
  this.errorMessage = '';

  console.log('Calling Product API...');

  this.productService.addProduct(this.product).subscribe({

    next: (response: any[]) => {
      this.product = response;
      this.loading = false;
    },
    error: (error: any) => {
      console.error('API error:', error);
      this.errorMessage =
        'Unable to get products.';

      this.loading = false;

    }

  });
}
  Products(): void {

    this.showProducts = !this.showProducts;

    console.log('Show products:', this.showProducts);
  }

  logout(): void {

    this.authService.logout();

    console.log('Token removed');

    this.router.navigate(['/login']);
  }
}