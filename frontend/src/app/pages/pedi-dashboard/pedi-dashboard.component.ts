import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, PEDI } from '../../services/api.service';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-pedi-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  templateUrl: './pedi-dashboard.component.html',
  styleUrls: ['./pedi-dashboard.component.scss']
})
export class PediDashboardComponent implements OnInit {
  public pedis: PEDI[] = [];
  public filteredPedis: PEDI[] = [];
  public areaFilter: string = '';
  public yearFilter: number | null = null;
  public uniqueAreas: string[] = [];
  public uniqueYears: number[] = [];
  public errorMessage: string | null = null;

  // Chart for strategies by area
  public areaChartData: ChartData<'pie'> = {
    labels: ['Docencia', 'Investigación', 'Vinculación', 'Gestión'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EC4899'],
      hoverBackgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EC4899']
    }]
  };
  public areaChartType: ChartType = 'pie';
  public areaChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    }
  };

  // Chart for strategy values
  public valueChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Valor',
      backgroundColor: 'rgba(139, 92, 246, 0.5)',
      borderColor: '#8B5CF6',
      borderWidth: 1
    }]
  };
  public valueChartType: ChartType = 'bar';
  public valueChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    scales: {
      x: {},
      y: {
        beginAtZero: true
      }
    }
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadPediData();
  }

  loadPediData(): void {
    this.apiService.getPEDI().pipe(
      catchError(error => {
        this.errorMessage = 'Error al cargar los datos del PEDI. Por favor, intente de nuevo más tarde.';
        console.error(error);
        return of({ results: [] });
      })
    ).subscribe(response => {
      this.pedis = response.results;
      this.filteredPedis = response.results;
      this.uniqueAreas = [...new Set(this.pedis.map(p => p.area))];
      this.uniqueYears = [...new Set(this.pedis.map(p => p.año))];
      this.updateCharts();
    });
  }

  applyFilters(): void {
    this.filteredPedis = this.pedis.filter(pedi => {
      const matchesArea = this.areaFilter ? pedi.area === this.areaFilter : true;
      const matchesYear = this.yearFilter ? pedi.año === this.yearFilter : true;
      return matchesArea && matchesYear;
    });
    this.updateCharts();
  }

  updateCharts(): void {
    // Area Chart
    const docencia = this.filteredPedis.filter(p => p.area === 'DOCENCIA').length;
    const investigacion = this.filteredPedis.filter(p => p.area === 'INVESTIGACIÓN').length;
    const vinculacion = this.filteredPedis.filter(p => p.area === 'VINCULACIÓN').length;
    const gestion = this.filteredPedis.filter(p => p.area === 'GESTIÓN').length;
    this.areaChartData.datasets[0].data = [docencia, investigacion, vinculacion, gestion];

    // Value Chart
    this.valueChartData.labels = this.filteredPedis.map(p => `Estrategia ${p.id}`);
    this.valueChartData.datasets[0].data = this.filteredPedis.map(p => p.valor);
  }
}
