import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InventarioMovimiento } from '../models/inventario.model';

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private url = 'http://localhost:8089/api/inventario';

  constructor(private http: HttpClient) {}

  listarTodo(): Observable<InventarioMovimiento[]> {
    return this.http.get<InventarioMovimiento[]>(`${this.url}/movimientos`);
  }

  listarPorBicicleta(id: number): Observable<InventarioMovimiento[]> {
    return this.http.get<InventarioMovimiento[]>(`${this.url}/bicicleta/${id}`);
  }
}