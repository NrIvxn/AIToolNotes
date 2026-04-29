import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { ToolsService } from '../../../core/services/tools.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { RatingsService } from '../../../core/services/ratings.service';

@Component({
  selector: 'app-tool-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tool-detail.component.html',
  styleUrls: ['./tool-detail.component.scss']
})
export class ToolDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private toolsService = inject(ToolsService);
  private favoritesService = inject(FavoritesService);
  private ratingsService = inject(RatingsService);

  tool: any = null;
  averageRating: number | null = null;
  isFavorite: boolean = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadTool(id);
    this.loadRating(id);
    this.checkFavorite(id);
  }

  loadTool(id: number): void {
    this.toolsService.getById(id).subscribe(tool => {
      this.tool = tool;
    });
  }

  loadRating(id: number): void {
    this.ratingsService.getAverage({ toolId: id }).subscribe(res => {
      this.averageRating = res?.average ?? 0;
    });
  }

  checkFavorite(id: number): void {
    this.favoritesService.isFavorite(id, undefined).subscribe(res => {
      this.isFavorite = res?.isFavorite ?? false;
    });
  }

  toggleFavorite(): void {
    if (this.isFavorite) {
      this.favoritesService.remove(this.tool.favoriteId).subscribe(() => {
        this.isFavorite = false;
      });
    } else {
      this.favoritesService.add({ toolId: this.tool.id }).subscribe(() => {
        this.isFavorite = true;
      });
    }
  }

  goToEdit(): void {
    this.router.navigate(['/tools/edit', this.tool.id]);
  }
}
