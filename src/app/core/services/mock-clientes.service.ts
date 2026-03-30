import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

import { Cliente, ClienteEstado } from '../models/cliente.model';

export type ClienteCreateDto = Omit<Cliente, 'id'>;
export type ClienteUpdateDto = Partial<Omit<Cliente, 'id'>>;

@Injectable({
  providedIn: 'root',
})
export class MockClientesService {
  private clientes: Cliente[] = this.buildSeed();
  private nextId = Math.max(...this.clientes.map((c) => c.id)) + 1;

  getClientes(): Observable<Cliente[]> {
    return of(this.clone(this.clientes)).pipe(delay(500));
  }

  getCliente(id: number): Observable<Cliente | undefined> {
    const cliente = this.clientes.find((c) => c.id === id);
    return of(cliente ? this.clone(cliente) : undefined).pipe(delay(500));
  }

  createCliente(data: ClienteCreateDto): Observable<Cliente> {
    const cliente: Cliente = {
      id: this.nextId++,
      ...data,
    };
    this.clientes = [cliente, ...this.clientes];
    return of(this.clone(cliente)).pipe(delay(500));
  }

  updateCliente(id: number, data: ClienteUpdateDto): Observable<Cliente | undefined> {
    const index = this.clientes.findIndex((c) => c.id === id);
    if (index === -1) {
      return of(undefined).pipe(delay(500));
    }

    const updated: Cliente = {
      ...this.clientes[index],
      ...data,
      id,
    };

    this.clientes = [...this.clientes.slice(0, index), updated, ...this.clientes.slice(index + 1)];
    return of(this.clone(updated)).pipe(delay(500));
  }

  deleteCliente(id: number): Observable<boolean> {
    const before = this.clientes.length;
    this.clientes = this.clientes.filter((c) => c.id !== id);
    const deleted = this.clientes.length !== before;
    return of(deleted).pipe(delay(500));
  }

  private buildSeed(): Cliente[] {
    const estados: ClienteEstado[] = ['ACTIVO', 'INACTIVO'];

    return Array.from({ length: 20 }).map((_, index) => {
      const id = index + 1;
      const nombre = `Cliente ${String(id).padStart(2, '0')}`;
      const nif = this.fakeNif(id);

      return {
        id,
        nombre,
        nif,
        email: `cliente${String(id).padStart(2, '0')}@unifema.demo`,
        telefono: id % 3 === 0 ? undefined : `6${String(10000000 + id).padStart(8, '0')}`,
        direccion: `Calle Demo ${id}, UNIFEMA`,
        fechaAlta: this.fakeDate(id),
        estado: estados[id % estados.length],
      } satisfies Cliente;
    });
  }

  private fakeDate(id: number): string {
    const year = 2025;
    const month = ((id - 1) % 12) + 1;
    const day = ((id - 1) % 28) + 1;
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  private fakeNif(id: number): string {
    const number = 10000000 + id;
    const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
    const letter = letters[number % 23];
    return `${number}${letter}`;
  }

  private clone<T>(value: T): T {
    return JSON.parse(JSON.stringify(value)) as T;
  }
}
