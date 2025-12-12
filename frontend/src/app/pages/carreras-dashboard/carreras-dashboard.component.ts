import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, IndicadorCarrera } from '../../services/api.service';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-carreras-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  templateUrl: './carreras-dashboard.component.html',
  styleUrls: ['./carreras-dashboard.component.scss']
})
export class CarrerasDashboardComponent implements OnInit {
  public indicadores: IndicadorCarrera[] = [];
  public filteredIndicadores: IndicadorCarrera[] = [];
  public carreraFilter: string = '';
  public yearFilter: number | null = null;
  public uniqueCarreras: string[] = [];
  public uniqueYears: number[] = [];

  // Chart for indicators per career
  public indicatorsChartData: ChartData<'polarArea'> = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Número de Indicadores',
      backgroundColor: [
        'rgba(59, 130, 246, 0.5)',
        'rgba(16, 185, 129, 0.5)',
        'rgba(245, 158, 11, 0.5)',
        'rgba(139, 92, 246, 0.5)',
        'rgba(236, 72, 153, 0.5)'
      ]
    }]
  };
  public indicatorsChartType: ChartType = 'polarArea';
  public indicatorsChartOptions: ChartConfiguration['options'] = {
    responsive: true,
  };

  // Chart for compliance percentage
  public complianceChartData: ChartData<'radar'> = {
    labels: [],
    datasets: [{
      data: [],
      label: '% de Cumplimiento',
      backgroundColor: 'rgba(236, 72, 153, 0.2)',
      borderColor: '#EC4899',
      pointBackgroundColor: '#EC4899'
    }]
  };
  public complianceChartType: ChartType = 'radar';
  public complianceChartOptions: ChartConfiguration['options'] = {
    responsive: true,
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadIndicadores();
  }

  loadIndicadores(): void {
    this.apiService.getIndicadoresCarrera().subscribe(response => {
      this.indicadores = response.results;
      this.filteredIndicadores = response.results;
      this.uniqueCarreras = [...new Set(this.indicadores.map(i => i.carrera))];
      this.uniqueYears = [...new Set(this.indicadores.map(i => i.año))];
      this.updateCharts();
    });
  }

  applyFilters(): void {
    this.filteredIndicadores = this.indicadores.filter(indicador => {
      const matchesCarrera = this.carreraFilter ? indicador.carrera === this.carreraFilter : true;
      const matchesYear = this.yearFilter ? indicador.año === this.yearFilter : true;
      return matchesCarrera && matchesYear;
    });
    this.updateCharts();
  }

  updateCharts(): void {
    const dataByCarrera = this.groupDataByCarrera();

    // Indicators Chart
    this.indicatorsChartData.labels = Object.keys(dataByCarrera);
    this.indicatorsChartData.datasets[0].data = Object.values(dataByCarrera).map(c => c.totalIndicadores);

    // Compliance Chart
    this.complianceChartData.labels = Object.keys(dataByCarrera);
    this.complianceChartData.datasets[0].data = Object.values(dataByCarrera).map(c => c.avgPorcentaje);
  }

  private groupDataByCarrera(): { [key: string]: { totalIndicadores: number, avgPorcentaje: number } } {
    const grouped: { [key: string]: { totalIndicadores: number, totalPorcentaje: number, count: number } } = {};

    this.filteredIndicadores.forEach(indicador => {
      if (!grouped[indicador.carrera]) {
        grouped[indicador.carrera] = { totalIndicadores: 0, totalPorcentaje: 0, count: 0 };
      }
      grouped[indicador.carrera].totalIndicadores += indicador.numero_indicadores;
      grouped[indicador.carrera].totalPorcentaje += indicador.porcentaje;
      grouped[indicador.carrera].count++;
    });

    const result: { [key: string]: { totalIndicadores: number, avgPorcentaje: number } } = {};
    for (const carrera in grouped) {
      result[carrera] = {
        totalIndicadores: grouped[carrera].totalIndicadores,
        avgPorcentaje: grouped[carrera].totalPorcentaje / grouped[carrera].count
      };
    }
    return result;
  }
}
