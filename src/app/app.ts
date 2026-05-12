import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { PublicMenu } from './layout/public-menu/public-menu';
import { PrivateMenu } from './layout/private-menu/private-menu';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, PublicMenu, PrivateMenu],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  public authService = inject(AuthService);
  protected readonly title = signal('angular-lab');
}
