import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
@Injectable({
    providedIn: 'root'
})
export class Auth {
    private username = 'roja';
    private password = 'roja123';
    userlogin(username: string, password: string): Observable<any> {
        if (
            username === this.username &&
            password === this.password
        ) {
            return of({
                token: 'token-12345'
            });
        }
        return throwError(() =>
            new Error('Invalid username or password')
        );
    }
    saveToken(token: string): void {
        localStorage.setItem('token', token);
    }
    getToken(): string | null {
        return localStorage.getItem('token');
    }
    isLoggedIn(): boolean {
        return !!localStorage.getItem('token');
    }
    logout(): void {
        localStorage.removeItem('token');

    }
}
