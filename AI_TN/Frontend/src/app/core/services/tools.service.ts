import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToolsService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tools`;

  // Obtener todas las herramientas con filtros opcionales
  getAll(params?: {
    search?: string;
    categoryId?: number;
    tagId?: number;
    sort?: 'rating' | 'name' | 'date';
  }): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { params });
  }

  // Obtener una herramienta por ID
  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Crear una herramienta
  create(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // Actualizar una herramienta
  update(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  // Eliminar una herramienta
  remove(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // Obtener herramientas destacadas (si tu backend lo soporta)
  getFeatured(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/featured`);
  }

  // Obtener herramientas por categoría
  getByCategory(categoryId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/category/${categoryId}`);
  }

  // Obtener herramientas por tag
  getByTag(tagId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tag/${tagId}`);
  }
}
