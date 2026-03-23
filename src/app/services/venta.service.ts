import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VentaRequest, VentaResponse } from '../models/venta.model';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private url = 'http://localhost:8089/api/ventas';

  constructor(private http: HttpClient) {}

  realizarVenta(venta: VentaRequest): Observable<VentaResponse> {
    return this.http.post<VentaResponse>(this.url, venta);
  }

  listar(): Observable<VentaResponse[]> {
    return this.http.get<VentaResponse[]>(this.url);
  }
}