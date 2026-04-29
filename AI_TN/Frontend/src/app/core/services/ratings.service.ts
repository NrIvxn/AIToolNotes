import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RatingsService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/ratings`;

  // Obtener todas las valoraciones de un tool o agent
  getRatings(params: { toolId?: number; agentId?: number }): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { params });
  }

  // Crear una valoración
  create(data: { toolId?: number; agentId?: number; rating: number; comment?: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // Actualizar una valoración
  update(id: number, data: { rating: number; comment?: string }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  // Eliminar una valoración
  remove(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // Obtener la media de valoraciones
  getAverage(params: { toolId?: number; agentId?: number }): Observable<{ average: number }> {
    return this.http.get<{ average: number }>(`${this.apiUrl}/average`, { params });
  }
}
