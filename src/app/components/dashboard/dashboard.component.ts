import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BicicletaService } from '../../services/bicicleta.service';
import { ClienteService } from '../../services/cliente.service';
import { VentaService } from '../../services/venta.service';
import { InventarioService } from '../../services/inventario.service';
import { VentaResponse } from '../../models/venta.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalBicicletas = 0;
  totalClientes = 0;
  totalVentas = 0;
  totalMovimientos = 0;
  ingresosTotales = 0;
  ultimasVentas: VentaResponse[] = [];
  cargando = true;

  constructor(
    private bicicletaService: BicicletaService,
    private clienteService: ClienteService,
    private ventaService: VentaService,
    private inventarioService: InventarioService
  ) {}

  ngOnInit(): void {
    this.bicicletaService.listar().subscribe(d => this.totalBicicletas = d.length);
    this.clienteService.listar().subscribe(d => this.totalClientes = d.length);
    this.inventarioService.listarTodo().subscribe(d => this.totalMovimientos = d.length);
    this.ventaService.listar().subscribe(d => {
      this.totalVentas = d.length;
      this.ingresosTotales = d.reduce((acc, v) => acc + v.totalVenta, 0);
      this.ultimasVentas = d.slice(-5).reverse();
      this.cargando = false;
    });
  }
}