import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Proyecto } from '../../services/api.service';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-proyectos-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  templateUrl: './proyectos-dashboard.component.html',
  styleUrls: ['./proyectos-dashboard.component.scss']
})
export class ProyectosDashboardComponent implements OnInit {
  public proyectos: Proyecto[] = [];
  public filteredProyectos: Proyecto[] = [];
  public responsibleFilter: string = '';
  public yearFilter: number | null = null;
  public uniqueYears: number[] = [];
  public errorMessage: string | null = null;

  // Chart for project status
  public statusChartData: ChartData<'doughnut'> = {
    labels: ['Verde', 'Amarillo', 'Naranja', 'Rojo'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: ['#10B981', '#F59E0B', '#F97316', '#EF4444'],
      hoverBackgroundColor: ['#10B981', '#F59E0B', '#F97316', '#EF4444']
    }]
  };
  public statusChartType: ChartType = 'doughnut';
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

  constructor(private apiService: Api-Service) {}

  ngOnInit(): void {
    this.loadProyectos();
  }

  loadProyectos(): void {
    this.apiService.getProyectos().pipe(
      catchError(error => {
        this.errorMessage = 'Error al cargar los datos de los Proyectos. Por favor, intente de nuevo más tarde.';
        console.error(error);
        return of({ results: [] });
      })
    ).subscribe(response => {
      this.proyectos = response.results;
      this.filteredProyectos = response.results;
      this.uniqueYears = [...new Set(this.proyectos.map(p => p.año))];
      this.updateCharts();
    });
  }

  applyFilters(): void {
    this.filteredProyectos = this.proyectos.filter(proyecto => {
      const matchesResponsible = this.responsibleFilter ? proyecto.responsable.toLowerCase().includes(this.responsibleFilter.toLowerCase()) : true;
      const matchesYear = this.yearFilter ? proyecto.año === this.yearFilter : true;
      return matchesResponsible && matchesYear;
    });
    this.updateCharts();
  }

  updateCharts(): void {
    // Status Chart
    const verde = this.filteredProyectos.filter(p => p.indicadores === 'VERDE').length;
    const amarillo = this.filteredProyectos.filter(p => p.indicadores === 'AMARILLO').length;
    const naranja = this.filteredProyectos.filter(p => p.indicadores === 'NARANJA').length;
    const rojo = this.filteredProyectos.filter(p => p.indicadores === 'ROJO').length;
    this.statusChartData.datasets[0].data = [verde, amarillo, naranja, rojo];

    // Completion Chart
    this.completionChartData.labels = this.filteredProyectos.map(p => p.nombre);
    this.completionChartData.datasets[0].data = this.filteredProyectos.map(p => p.porcentaje_ejecutado);
  }
}
