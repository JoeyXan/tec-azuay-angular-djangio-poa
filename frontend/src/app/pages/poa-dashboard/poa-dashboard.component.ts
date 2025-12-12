import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, POA } from '../../services/api.service';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-poa-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  templateUrl: './poa-dashboard.component.html',
  styleUrls: ['./poa-dashboard.component.scss']
})
export class PoaDashboardComponent implements OnInit {
  public poas: POA[] = [];
  public filteredPoas: POA[] = [];
  public responsibleFilter: string = '';
  public yearFilter: number | null = null;
  public uniqueYears: number[] = [];
  public errorMessage: string | null = null;

  // Chart for POA status
  public statusChartData: ChartData<'pie'> = {
    labels: ['Completado', 'Pendiente'],
    datasets: [{
      data: [0, 0],
      backgroundColor: ['#10B981', '#F59E0B'],
      hoverBackgroundColor: ['#10B981', '#F59E0B']
    }]
  };
  public statusChartType: ChartType = 'pie';
  public statusChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    }
  };

  // Chart for completion percentage
  public completionChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [{
      data: [],
      label: '% Ejecutado',
      backgroundColor: 'rgba(59, 130, 246, 0.5)',
      borderColor: '#3B82F6',
      borderWidth: 1
    }]
  };
  public completionChartType: ChartType = 'bar';
  public completionChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    scales: {
      x: {},
      y: {
        min: 0,
        max: 100
      }
    },
    plugins: {
      legend: {
        display: true,
      }
    }
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadPoas();
  }

  loadPoas(): void {
    this.apiService.getPOAs().pipe(
      catchError(error => {
        this.errorMessage = 'Error al cargar los datos del POA. Por favor, intente de nuevo más tarde.';
        console.error(error);
        return of({ results: [] });
      })
    ).subscribe(response => {
      this.poas = response.results;
      this.filteredPoas = response.results;
      this.uniqueYears = [...new Set(this.poas.map(p => p.año))];
      this.updateCharts();
    });
  }

  applyFilters(): void {
    this.filteredPoas = this.poas.filter(poa => {
      const matchesResponsible = this.responsibleFilter ? poa.docente_responsable.toLowerCase().includes(this.responsibleFilter.toLowerCase()) : true;
      const matchesYear = this.yearFilter ? poa.año === this.yearFilter : true;
      return matchesResponsible && matchesYear;
    });
    this.updateCharts();
  }

  updateCharts(): void {
    // Status Chart
    const completed = this.filteredPoas.filter(p => p.estado).length;
    const pending = this.filteredPoas.length - completed;
    this.statusChartData.datasets[0].data = [completed, pending];

    // Completion Chart
    this.completionChartData.labels = this.filteredPoas.map(p => `Tarea ${p.id}`);
    this.completionChartData.datasets[0].data = this.filteredPoas.map(p => p.porcentaje_ejecutado);
  }
}
