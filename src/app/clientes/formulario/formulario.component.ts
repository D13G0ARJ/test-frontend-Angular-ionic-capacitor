import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Cliente, ClienteEstado } from '../../core/models/cliente.model';
import { MockClientesService } from '../../core/services/mock-clientes.service';

const NIF_REGEX = /^[0-9]{8}[A-HJ-NP-TV-Z]$/i;
const PHONE_REGEX = /^[0-9]{9}$/;

@Component({
  selector: 'app-clientes-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.scss'],
  standalone: false,
})
export class FormularioComponent implements OnInit {
  @Output() saved = new EventEmitter<Cliente>();

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly clientesService = inject(MockClientesService);

  loading = false;
  clienteId?: number;

  readonly estados: Array<{ label: string; value: ClienteEstado }> = [
    { label: 'Activo', value: 'ACTIVO' },
    { label: 'Inactivo', value: 'INACTIVO' },
  ];

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required]],
    nif: ['', [Validators.required, Validators.pattern(NIF_REGEX)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.pattern(PHONE_REGEX)]],
    direccion: ['', [Validators.required]],
    fechaAlta: [this.todayIso(), [Validators.required]],
    estado: ['ACTIVO' as ClienteEstado, [Validators.required]],
  });

  constructor() {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const parsed = idParam ? Number(idParam) : undefined;

    if (parsed && Number.isFinite(parsed)) {
      this.clienteId = parsed;
      this.loading = true;
      this.clientesService.getCliente(parsed).subscribe({
        next: (cliente) => {
          if (cliente) {
            this.form.patchValue({
              nombre: cliente.nombre,
              nif: cliente.nif,
              email: cliente.email,
              telefono: cliente.telefono ?? '',
              direccion: cliente.direccion,
              fechaAlta: cliente.fechaAlta,
              estado: cliente.estado,
            });
          }
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const telefono = value.telefono?.trim() || undefined;

    this.loading = true;

    if (this.clienteId) {
      this.clientesService
        .updateCliente(this.clienteId, {
          ...value,
          telefono,
        })
        .subscribe({
          next: (cliente) => {
            if (cliente) {
              this.saved.emit(cliente);
            }
            this.loading = false;
            void this.router.navigate(['/clientes']);
          },
          error: () => {
            this.loading = false;
          },
        });
      return;
    }

    this.clientesService
      .createCliente({
        ...value,
        telefono,
      })
      .subscribe({
        next: (cliente) => {
          this.saved.emit(cliente);
          this.loading = false;
          void this.router.navigate(['/clientes']);
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  cancelar(): void {
    void this.router.navigate(['/clientes']);
  }

  get nombre() {
    return this.form.controls.nombre;
  }
  get nif() {
    return this.form.controls.nif;
  }
  get email() {
    return this.form.controls.email;
  }
  get telefono() {
    return this.form.controls.telefono;
  }

  private todayIso(): string {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
}
