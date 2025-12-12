import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Unidad } from '../../services/api.service';

@Component({
  selector: 'app-unidades-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './unidades-admin-dashboard.component.html',
  styleUrls: ['./unidades-admin-dashboard.component.scss']
})
export class UnidadesAdminDashboardComponent implements OnInit {
  public unidades: Unidad[] = [];
  public filteredUnidades: Unidad[] = [];
  public nameFilter: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUnidades();
  }

  loadUnidades(): void {
    this.apiService.getUnidades({ tipo: 'ADMINISTRATIVA' }).subscribe(response => {
      this.unidades = response.results;
      this.filteredUnidades = response.results;
    });
  }

  applyFilters(): void {
    this.filteredUnidades = this.unidades.filter(unidad => {
      return this.nameFilter ? unidad.nombre.toLowerCase().includes(this.nameFilter.toLowerCase()) : true;
    });
  }
}
