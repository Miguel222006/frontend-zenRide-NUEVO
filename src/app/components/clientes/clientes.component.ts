import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.scss']
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  mensaje = '';
  error = '';
  cargando = false;
  mostrarFormulario = false;
  busquedaDoc = '';
  clienteBuscado: Cliente | null = null;

  nuevo: Cliente = { documento: '', nombre: '', telefono: '' };

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.cargando = true;
    this.clienteService.listar().subscribe({
      next: data => { this.clientes = data; this.cargando = false; },
      error: () => { this.error = 'Error al cargar clientes'; this.cargando = false; }
    });
  }

  buscar(): void {
    if (!this.busquedaDoc.trim()) return;
    this.clienteService.buscarPorDocumento(this.busquedaDoc).subscribe({
      next: c => { this.clienteBuscado = c; this.error = ''; },
      error: () => {
        this.clienteBuscado = null;
        this.error = 'Cliente no encontrado';
        setTimeout(() => this.error = '', 3000);
      }
    });
  }

  limpiarBusqueda(): void {
    this.busquedaDoc = '';
    this.clienteBuscado = null;
  }

  registrar(): void {
    this.clienteService.registrar(this.nuevo).subscribe({
      next: () => {
        this.mensaje = 'Cliente registrado correctamente';
        this.mostrarFormulario = false;
        this.nuevo = { documento: '', nombre: '', telefono: '' };
        this.cargar();
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: () => this.error = 'Error al registrar cliente'
    });
  }
}