import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BicicletaService } from '../../services/bicicleta.service';
import { Bicicleta } from '../../models/bicicleta.model';

@Component({
  selector: 'app-bicicletas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bicicletas.component.html',
  styleUrls: ['./bicicletas.component.scss']
})
export class BicicletasComponent implements OnInit {
  bicicletas: Bicicleta[] = [];
  mensaje = '';
  error = '';
  cargando = false;
  mostrarFormulario = false;
  mostrarStock = false;
  stockId: number | null = null;
  stockCantidad = 1;
  stockResponsable = '';

  nueva: Bicicleta = {
    codigo: '', marca: '', modelo: '', tipo: 'Urbana', precioVenta: 0
  };

  constructor(private bicicletaService: BicicletaService) {}

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.cargando = true;
    this.bicicletaService.listar().subscribe({
      next: data => { this.bicicletas = data; this.cargando = false; },
      error: () => { this.error = 'Error al cargar bicicletas'; this.cargando = false; }
    });
  }

  guardar(): void {
    this.bicicletaService.crear(this.nueva).subscribe({
      next: () => {
        this.mostrar('Bicicleta creada correctamente');
        this.mostrarFormulario = false;
        this.nueva = { codigo: '', marca: '', modelo: '', tipo: 'Urbana', precioVenta: 0 };
        this.cargar();
      },
      error: () => this.error = 'Error al crear bicicleta'
    });
  }

  abrirStock(id: number): void {
    this.stockId = id;
    this.stockCantidad = 1;
    this.stockResponsable = '';
    this.mostrarStock = true;
  }

  guardarStock(): void {
    if (!this.stockId) return;
    this.bicicletaService.actualizarStock(this.stockId, this.stockCantidad, this.stockResponsable).subscribe({
      next: () => {
        this.mostrar('Stock actualizado correctamente');
        this.mostrarStock = false;
        this.cargar();
      },
      error: () => this.error = 'Error al actualizar stock'
    });
  }

  eliminar(id: number): void {
    if (!confirm('¿Estás seguro de eliminar esta bicicleta?')) return;
    this.bicicletaService.eliminar(id).subscribe({
      next: () => { this.mostrar('Bicicleta eliminada'); this.cargar(); },
      error: () => this.error = 'Error al eliminar'
    });
  }

  mostrar(msg: string): void {
    this.mensaje = msg;
    setTimeout(() => this.mensaje = '', 3000);
  }

  badgeClass(tipo: string): string {
    const map: Record<string, string> = {
      'Montaña': 'badge-montana',
      'Ruta': 'badge-ruta',
      'Urbana': 'badge-urbana',
      'Electrica': 'badge-electrica'
    };
    return map[tipo] || 'bg-secondary';
  }
}