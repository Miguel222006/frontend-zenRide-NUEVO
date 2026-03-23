import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentaService } from '../../services/venta.service';
import { ClienteService } from '../../services/cliente.service';
import { BicicletaService } from '../../services/bicicleta.service';
import { VentaRequest, VentaResponse, DetalleVentaRequest } from '../../models/venta.model';
import { Cliente } from '../../models/cliente.model';
import { Bicicleta } from '../../models/bicicleta.model';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.scss']
})
export class VentasComponent implements OnInit {
  ventas: VentaResponse[] = [];
  clientes: Cliente[] = [];
  bicicletas: Bicicleta[] = [];
  mensaje = '';
  error = '';
  cargando = false;
  mostrarFormulario = false;
  clienteId: number | null = null;
  detalles: { bicicletaId: number | null; cantidad: number }[] = [
    { bicicletaId: null, cantidad: 1 }
  ];

  constructor(
    private ventaService: VentaService,
    private clienteService: ClienteService,
    private bicicletaService: BicicletaService
  ) {}

  ngOnInit(): void {
    this.cargar();
    this.clienteService.listar().subscribe(d => this.clientes = d);
    this.bicicletaService.listar().subscribe(d => this.bicicletas = d);
  }

  cargar(): void {
    this.cargando = true;
    this.ventaService.listar().subscribe({
      next: data => { this.ventas = data; this.cargando = false; },
      error: () => { this.error = 'Error al cargar ventas'; this.cargando = false; }
    });
  }

  agregarDetalle(): void {
    this.detalles.push({ bicicletaId: null, cantidad: 1 });
  }

  quitarDetalle(i: number): void {
    this.detalles.splice(i, 1);
  }

  getPrecio(bicicletaId: number | null): number {
    if (!bicicletaId) return 0;
    return this.bicicletas.find(b => b.id === Number(bicicletaId))?.precioVenta ?? 0;
  }

  totalEstimado(): number {
    return this.detalles.reduce((acc, d) => acc + this.getPrecio(d.bicicletaId) * d.cantidad, 0);
  }

  realizarVenta(): void {
    if (!this.clienteId) { this.error = 'Selecciona un cliente'; return; }
    const detallesValidos = this.detalles.filter(d => d.bicicletaId && d.cantidad > 0);
    if (detallesValidos.length === 0) { this.error = 'Agrega al menos una bicicleta'; return; }

    const request: VentaRequest = {
      clienteId: Number(this.clienteId),
      detalles: detallesValidos as DetalleVentaRequest[]
    };

    this.ventaService.realizarVenta(request).subscribe({
      next: () => {
        this.mensaje = 'Venta realizada correctamente';
        this.mostrarFormulario = false;
        this.clienteId = null;
        this.detalles = [{ bicicletaId: null, cantidad: 1 }];
        this.cargar();
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: () => this.error = 'Error al realizar la venta'
    });
  }
}