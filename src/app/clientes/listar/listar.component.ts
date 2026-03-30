import { Component, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Table } from 'primeng/table';

import { Cliente } from '../../core/models/cliente.model';
import { MockClientesService } from '../../core/services/mock-clientes.service';

type ColDef = {
  field: keyof Cliente;
  header: string;
  filterable?: boolean;
};

@Component({
  selector: 'app-clientes-listar',
  templateUrl: './listar.component.html',
  styleUrls: ['./listar.component.scss'],
  standalone: false,
})
export class ListarComponent {
  @ViewChild('dt') dt?: Table;

  private readonly router = inject(Router);
  private readonly clientesService = inject(MockClientesService);

  clientes: Cliente[] = [];
  loading = false;

  readonly columns: ColDef[] = [
    { field: 'nombre', header: 'Nombre', filterable: true },
    { field: 'nif', header: 'NIF', filterable: true },
    { field: 'email', header: 'Email', filterable: true },
    { field: 'telefono', header: 'Teléfono', filterable: true },
    { field: 'direccion', header: 'Dirección', filterable: true },
    { field: 'fechaAlta', header: 'Fecha alta', filterable: true },
    { field: 'estado', header: 'Estado', filterable: true },
  ];

  constructor() {}

  ionViewWillEnter(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.clientesService.getClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  nuevo(): void {
    void this.router.navigate(['/clientes/nuevo']);
  }

  editar(cliente: Cliente): void {
    void this.router.navigate(['/clientes', cliente.id, 'editar']);
  }

  eliminar(cliente: Cliente): void {
    const ok = window.confirm(`¿Eliminar a ${cliente.nombre}?`);
    if (!ok) return;

    this.loading = true;
    this.clientesService.deleteCliente(cliente.id).subscribe({
      next: (deleted) => {
        if (deleted) {
          this.clientes = this.clientes.filter((c) => c.id !== cliente.id);
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  applyGlobalFilter(value: string): void {
    this.dt?.filterGlobal(value, 'contains');
  }
}
