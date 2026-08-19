import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/productservice';
@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {
  addProductForm: FormGroup;
  apiResponse: any = null;
  errorMessage = '';
  constructor(private fb: FormBuilder, private productService: ProductService) {
    this.addProductForm = this.fb.group({
      title: ['',[Validators.required,Validators.minLength(3)]],
      price: ['',[Validators.required,Validators.min(1)]],
      description: ['',[Validators.required,Validators.minLength(10)]],
      category: ['',Validators.required],
      image: ['',[Validators.required]
    ]
    });

  }
  onSubmit(): void {
    console.log('Submited');
    if (this.addProductForm.invalid) {
      this.addProductForm.markAllAsTouched();
      console.log('Product Form is invalid');
      return;
    }
    const payload = {
      title: this.addProductForm.value.title,
      price: Number(this.addProductForm.value.price),
      description: this.addProductForm.value.description,
      category: this.addProductForm.value.category,
      image: this.addProductForm.value.image
    };
    console.log('Payload:', payload);
    this.productService.addProduct(payload).subscribe({
      next: (response: any) => {
        console.log('API Response:', response);
        this.apiResponse = response;
        this.errorMessage = '';
      },
      error: (error: any) => {
        console.error('API Error:', error);
        this.errorMessage = 'Unable to add product.';
      }
    });

  }

}