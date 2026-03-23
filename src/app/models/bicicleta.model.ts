export interface Bicicleta {
  id?: number;
  codigo: string;
  marca: string;
  modelo: string;
  tipo: 'Montaña' | 'Ruta' | 'Urbana' | 'Electrica';
  precioVenta: number;
  stockActual?: number;
}