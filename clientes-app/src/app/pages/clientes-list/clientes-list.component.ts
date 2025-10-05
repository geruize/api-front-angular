import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  standalone: true,
  selector: 'app-clientes-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './clientes-list.component.html',
  styleUrls: ['./clientes-list.component.scss']
})
export class ClientesListComponent implements OnInit {
  private srv = inject(ClientesService);
  clientes: Cliente[] = [];
  cargando = false;
  error?: string;

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.cargando = true;
    this.srv.listar().subscribe({
      next: data => { this.clientes = data; this.cargando = false; },
      error: err => { this.error = 'No se pudo cargar el listado'; console.error(err); this.cargando = false; }
    });
  }

  eliminar(id?: number): void {
    if (!id) return;
    if (!confirm('¿Eliminar este cliente?')) return;
    this.srv.eliminar(id).subscribe({
      next: () => this.cargar(),
      error: err => { alert('No se pudo eliminar'); console.error(err); }
    });
  }
}
