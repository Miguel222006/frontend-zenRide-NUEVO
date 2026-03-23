import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bicicleta } from '../models/bicicleta.model';

@Injectable({ providedIn: 'root' })
export class BicicletaService {
  private url = 'http://localhost:8089/api/bicicletas';

  constructor(private http: HttpClient) {}

  listar(): Observable<Bicicleta[]> {
    return this.http.get<Bicicleta[]>(this.url);
  }

  obtenerPorId(id: number): Observable<Bicicleta> {
    return this.http.get<Bicicleta>(`${this.url}/${id}`);
  }

  crear(bicicleta: Bicicleta): Observable<Bicicleta> {
    return this.http.post<Bicicleta>(this.url, bicicleta);
  }

  actualizarStock(id: number, cantidad: number, responsable: string): Observable<string> {
    const params = new HttpParams()
      .set('cantidad', cantidad)
      .set('responsable', responsable);
    return this.http.put<string>(
      `${this.url}/${id}/stock`, null,
      { params, responseType: 'text' as 'json' }
    );
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}