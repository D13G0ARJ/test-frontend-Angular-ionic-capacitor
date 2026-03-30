export type ClienteEstado = 'ACTIVO' | 'INACTIVO';

export interface Cliente {
  id: number;
  nombre: string;
  nif: string;
  email: string;
  telefono?: string;
  direccion: string;
  fechaAlta: string; // ISO date (yyyy-MM-dd)
  estado: ClienteEstado;
}
