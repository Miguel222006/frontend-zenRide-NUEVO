import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventarioService } from '../../services/inventario.service';
import { BicicletaService } from '../../services/bicicleta.service';
import { InventarioMovimiento } from '../../models/inventario.model';
import { Bicicleta } from '../../models/bicicleta.model';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario.component.html',
  styleUrls: ['./inventario.component.scss']
})
export class InventarioComponent implements OnInit {
  movimientos: InventarioMovimiento[] = [];
  bicicletas: Bicicleta[] = [];
  cargando = false;
  error = '';
  filtroId: number | null = null;

  constructor(
    private inventarioService: InventarioService,
    private bicicletaService: BicicletaService
  ) {}

  ngOnInit(): void {
    this.cargar();
    this.bicicletaService.listar().subscribe(d => this.bicicletas = d);
  }

  cargar(): void {
    this.cargando = true;
    this.inventarioService.listarTodo().subscribe({
      next: data => { this.movimientos = data; this.cargando = false; },
      error: () => { this.error = 'Error al cargar movimientos'; this.cargando = false; }
    });
  }

  filtrar(): void {
    if (!this.filtroId) { this.cargar(); return; }
    this.cargando = true;
    this.inventarioService.listarPorBicicleta(Number(this.filtroId)).subscribe({
      next: data => { this.movimientos = data; this.cargando = false; },
      error: () => { this.error = 'Error al filtrar'; this.cargando = false; }
    });
  }

  limpiarFiltro(): void {
    this.filtroId = null;
    this.cargar();
  }
}