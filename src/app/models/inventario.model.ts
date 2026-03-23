export interface InventarioMovimiento {
  id: number;
  tipoMovimiento: 'ENTRADA' | 'SALIDA';
  cantidad: number;
  responsableOperacion: string;
  fechaMovimiento: string;
  descripcion?: string;
  bicicleta: {
    codigo: string;
    marca: string;
    modelo: string;
  };
}