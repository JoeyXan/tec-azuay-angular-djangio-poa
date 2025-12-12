import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  dashboards = [
    {
      title: 'POA Institucional',
      description: 'Planificación Operativa Anual',
      icon: '📊',
      route: '/poa',
      color: '#3B82F6'
    },
    {
      title: 'Proyectos Institucionales',
      description: '15 Proyectos principales',
      icon: '🎯',
      route: '/proyectos',
      color: '#10B981'
    },
    {
      title: 'PEDI 2023-2028',
      description: 'Plan Estratégico de Desarrollo',
      icon: '📈',
      route: '/pedi',
      color: '#F59E0B'
    },
    {
      title: 'Carreras Académicas',
      description: 'Seguimiento de Carreras',
      icon: '🎓',
      route: '/carreras',
      color: '#8B5CF6'
    },
    {
      title: 'Unidades Administrativas',
      description: 'Gestión Administrativa',
      icon: '🏢',
      route: '/unidades-admin',
      color: '#EC4899'
    },
    {
      title: 'Unidades Académicas',
      description: 'Gestión Académica',
      icon: '📚',
      route: '/unidades-acad',
      color: '#06B6D4'
    }
  ];
}
