import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FavoritesService } from '../../../core/services/favorites.service';
import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-favorites-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites-list.component.html',
  styleUrls: ['./favorites-list.component.scss']
})
export class FavoritesListComponent {
  private favoritesService = inject(FavoritesService);
  private toast: ToastService = inject(ToastService);

  favorites: any[] = [];

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favoritesService.getAll().subscribe({
      next: res => this.favorites = res,
      error: () => this.toast.error('Error cargando favoritos')
    });
  }

  removeFavorite(id: number): void {
    this.favoritesService.remove(id).subscribe({
      next: () => {
        this.toast.info('Eliminado de favoritos');
        this.loadFavorites();
      },
      error: () => this.toast.error('Error al eliminar favorito')
    });
  }
}
