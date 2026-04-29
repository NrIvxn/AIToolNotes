import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/favorites`;

  // Obtener todos los favoritos del usuario autenticado
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Añadir un favorito (toolId o agentId según tu backend)
  add(data: { toolId?: number; agentId?: number }): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // Eliminar un favorito por ID
  remove(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // Verificar si un tool/agent está en favoritos
  isFavorite(toolId?: number, agentId?: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/check`, { toolId, agentId });
  }
}
