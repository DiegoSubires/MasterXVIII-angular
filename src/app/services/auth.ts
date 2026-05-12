/*import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Usamos un signal para que Angular detecte cambios automáticamente
  public loggedIn = signal<boolean>(localStorage.getItem('logged') === 'true');
  private router = inject(Router);

  // Método para saber si está logueado
  isLogged() {
    return this.loggedIn();
  }

  getUsername() {
    return 'Admin Lab';
  }

  login() {
    this.loggedIn.set(true);
    localStorage.setItem('logged', 'true');
    this.router.navigate(['/dashboard']);
  }

  logout() {
    this.loggedIn.set(false);
    localStorage.setItem('logged', 'false');
    this.router.navigate(['/home']);
  }
*/

import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, tap } from 'rxjs'; // Importamos RxJS

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public loggedIn = signal<boolean>(localStorage.getItem('logged') === 'true');
  private router = inject(Router);

  // 1. Modificación para que devuelva Observable<boolean>
  // 3. Simulación de delay de 2000ms
  login(credentials: { username: string; password: string }): Observable<boolean> {
    const isValid = credentials.username === 'admin' && credentials.password === '1234';

    return of(isValid).pipe(
      delay(2000), // Simula el tiempo de red
      tap((valid) => {
        // El operador tap permite ejecutar efectos secundarios sin alterar el dato
        if (valid) {
          this.loggedIn.set(true);
          localStorage.setItem('logged', 'true');
        }
      }),
    );
  }

  logout() {
    this.loggedIn.set(false);
    localStorage.setItem('logged', 'false');
    this.router.navigate(['/home']);
  }

  isLogged() {
    return this.loggedIn();
  }
  getUsername() {
    return 'Admin Lab';
  }
}
