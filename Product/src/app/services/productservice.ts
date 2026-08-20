import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/products';
 getProducts(): Observable<any[]> {
  return this.http.get<any[]>(this.apiUrl).pipe(
    map(products => {
      return products.map(product => {
        return {
          id: product.id,
          title: product.title,
          price: product.id * 10,
          category: 'General',
          image: product.image,
          rating: {
            rate: (product.id % 5) + 1
          }
        };
      });
    })
  );
}
  addProduct(product: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      product
    );

  }

}