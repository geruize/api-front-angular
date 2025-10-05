import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes, withComponentInputBinding } from '@angular/router';
import { AppComponent } from './app/app.component';
import { ClientesListComponent } from './app/pages/clientes-list/clientes-list.component';
import { ClientesFormComponent } from './app/pages/clientes-form/clientes-form.component';

const routes: Routes = [
  { path: '', redirectTo: 'clientes', pathMatch: 'full' },
  { path: 'clientes', component: ClientesListComponent },
  { path: 'clientes/nuevo', component: ClientesFormComponent },
  { path: 'clientes/:id', component: ClientesFormComponent },
  { path: '**', redirectTo: 'clientes' }
];

bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(), provideRouter(routes, withComponentInputBinding())]
}).catch(err => console.error(err));
