export interface DetalleVentaRequest {
  bicicletaId: number;
  cantidad: number;
}

export interface VentaRequest {
  clienteId: number;
  detalles: DetalleVentaRequest[];
}

export interface VentaResponse {
  id: number;
  fechaVenta: string;
  totalVenta: number;
  cliente: {
    nombre: string;
    documento: string;
  };
  detalles: {
    bicicleta: { marca: string; modelo: string };
    cantidad: number;
    precioUnitarioVenta: number;
    subtotal: number;
  }[];
}