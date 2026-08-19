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
      map(post => {
        return post.map(post => {
          return {
            id: post.id,
            title: post.title,
            price: post.id * 10,
            category: 'General',
            image: post.image,
            rating: {
              rate: (post.id % 5) + 1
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