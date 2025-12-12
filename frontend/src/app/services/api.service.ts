import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface POA {
  id: number;
  objetivo: string;
  tarea: string;
  docente_responsable: string;
  porcentaje_ejecutado: number;
  fecha_entrega: string;
  prioridad: string;
  estado: boolean;
  año: number;
  observacion?: string;
  color_estado: string;
}

export interface Proyecto {
  id: number;
  nombre: string;
  descripcion: string;
  responsable: string;
  porcentaje_ejecutado: number;
  indicadores: string;
  año: number;
  observacion?: string;
}

export interface PEDI {
  id: number;
  area: string;
  numero_estrategia: number;
  estrategia_general: string;
  estrategia_especifica: string;
  año: number;
  valor: number;
}

export interface Unidad {
  id: number;
  nombre: string;
  tipo: string;
}

export interface IndicadorCarrera {
  id: number;
  año: number;
  carrera: string;
  indicador: string;
  numero_indicadores: number;
  porcentaje: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  // POA Institucional
  getPOAs(filters?: any): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
    }
    return this.http.get<any>(`${this.apiUrl}/poa/`, { params });
  }

  getPOA(id: number): Observable<POA> {
    return this.http.get<POA>(`${this.apiUrl}/poa/${id}/`);
  }

  createPOA(poa: Partial<POA>): Observable<POA> {
    return this.http.post<POA>(`${this.apiUrl}/poa/`, poa);
  }

  updatePOA(id: number, poa: Partial<POA>): Observable<POA> {
    return this.http.put<POA>(`${this.apiUrl}/poa/${id}/`, poa);
  }

  deletePOA(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/poa/${id}/`);
  }

  // Proyectos
  getProyectos(filters?: any): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
    }
    return this.http.get<any>(`${this.apiUrl}/proyectos/`, { params });
  }

  getProyecto(id: number): Observable<Proyecto> {
    return this.http.get<Proyecto>(`${this.apiUrl}/proyectos/${id}/`);
  }

  // PEDI
  getPEDI(filters?: any): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
    }
    return this.http.get<any>(`${this.apiUrl}/pedi/`, { params });
  }

  // Unidades
  getUnidades(filters?: any): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
    }
    return this.http.get<any>(`${this.apiUrl}/unidades/`, { params });
  }

  // Indicadores Carrera
  getIndicadoresCarrera(filters?: any): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
    }
    return this.http.get<any>(`${this.apiUrl}/indicadores-carrera/`, { params });
  }

  // Estadísticas
  getEstadisticasPOA(año?: number): Observable<any> {
    const params = año ? new HttpParams().set('año', año.toString()) : new HttpParams();
    return this.http.get<any>(`${this.apiUrl}/poa/`, { params });
  }

  getEstadisticasProyectos(año?: number): Observable<any> {
    const params = año ? new HttpParams().set('año', año.toString()) : new HttpParams();
    return this.http.get<any>(`${this.apiUrl}/proyectos/`, { params });
  }
}
