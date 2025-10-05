import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  standalone: true,
  selector: 'app-clientes-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './clientes-form.component.html',
  styleUrls: ['./clientes-form.component.scss']
})
export class ClientesFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private srv = inject(ClientesService);

  id = signal<number | null>(null);
  titulo = computed(() => this.id() ? 'Editar cliente' : 'Nuevo cliente');
  cargando = signal(false);
  error = signal<string | undefined>(undefined);

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit(): void {
    const param = this.route.snapshot.paramMap.get('id');
    if (param) {
      const n = Number(param);
      if (!Number.isNaN(n)) {
        this.id.set(n);
        this.cargar(n);
      }
    }
  }

  cargar(id: number): void {
    this.cargando.set(true);
    this.srv.obtener(id).subscribe({
      next: (c) => { this.form.patchValue({ nombre: c.nombre, email: c.email }); this.cargando.set(false); },
      error: (e) => { this.error.set('No se pudo cargar el cliente'); console.error(e); this.cargando.set(false); }
    });
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const payload: Cliente = this.form.value as Cliente;
    this.cargando.set(true);
    this.error.set(undefined);

    if (this.id()) {
      this.srv.actualizar(this.id()!, payload).subscribe({
        next: () => this.router.navigate(['/clientes']),
        error: (e) => this.handleError(e)
      });
    } else {
      this.srv.crear(payload).subscribe({
        next: () => this.router.navigate(['/clientes']),
        error: (e) => this.handleError(e)
      });
    }
  }

  handleError(e:any){ console.error(e); if(e?.status===409){ this.error.set('El email ya existe (409)'); } else { this.error.set('Ocurrió un error. Intenta de nuevo.'); } this.cargando.set(false); }
  get f(){ return this.form.controls; }
}
