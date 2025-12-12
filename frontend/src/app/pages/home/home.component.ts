import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

declare var feather: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {
  dashboards = [
    {
      title: 'POA Institucional',
      description: 'Planificación Operativa Anual',
      icon: 'bar-chart-2',
      route: '/poa',
      color: '#3B82F6'
    },
    {
      title: 'Proyectos Institucionales',
      description: '15 Proyectos principales',
      icon: 'target',
      route: '/proyectos',
      color: '#10B981'
    },
    {
      title: 'PEDI 2023-2028',
      description: 'Plan Estratégico de Desarrollo',
      icon: 'trending-up',
      route: '/pedi',
      color: '#F59E0B'
    },
    {
      title: 'Carreras Académicas',
      description: 'Seguimiento de Carreras',
      icon: 'book-open',
      route: '/carreras',
      color: '#8B5CF6'
    },
    {
      title: 'Unidades Administrativas',
      description: 'Gestión Administrativa',
      icon: 'briefcase',
      route: '/unidades-admin',
      color: '#EC4899'
    },
    {
      title: 'Unidades Académicas',
      description: 'Gestión Académica',
      icon: 'book',
      route: '/unidades-acad',
      color: '#06B6D4'
    }
  ];

  ngAfterViewInit() {
    this.replaceIcons();
  }

  replaceIcons() {
    if (typeof feather !== 'undefined') {
      feather.replace();
    }
  }
}
