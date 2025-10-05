import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private base = `${environment.apiBaseUrl}/api/clientes`;
  constructor(private http: HttpClient) {}
  listar(): Observable<Cliente[]> { return this.http.get<Cliente[]>(this.base); }
  obtener(id: number): Observable<Cliente> { return this.http.get<Cliente>(`${this.base}/${id}`); }
  crear(body: Cliente): Observable<any> { return this.http.post(this.base, body); }
  actualizar(id: number, body: Cliente): Observable<any> { return this.http.put(`${this.base}/${id}`, body); }
  eliminar(id: number): Observable<any> { return this.http.delete(`${this.base}/${id}`); }
}
