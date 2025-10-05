import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="nav">
      <a routerLink="/clientes" class="brand">App Angular + API</a>
 
    </nav>
    <main class="main"><router-outlet></router-outlet></main>
  `,
  styles: [`
    .nav { display:flex; align-items:center; gap:12px; padding:10px 16px; background:#0f172a; }
    .brand { color:#fff; font-weight:600; margin-right:auto; text-decoration:none; }
    .link { color:#cbd5e1; text-decoration:none; }
    .link:hover { color:#fff; }
    .main { padding:12px; }
  `]
})
export class AppComponent {}
