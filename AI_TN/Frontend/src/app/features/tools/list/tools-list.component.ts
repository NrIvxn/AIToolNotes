import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ToolsService } from '../../../core/services/tools.service';
import { CategoriesService } from '../../../core/services/categories.service';
import { TagsService } from '../../../core/services/tags.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { RatingsService } from '../../../core/services/ratings.service';

@Component({
  selector: 'app-tools-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tools-list.component.html',
  styleUrls: ['./tools-list.component.scss']
})
export class ToolsListComponent {
  private toolsService = inject(ToolsService);
  private categoriesService = inject(CategoriesService);
  private tagsService = inject(TagsService);
  private favoritesService = inject(FavoritesService);
  private ratingsService = inject(RatingsService);
  private router = inject(Router);

  tools: any[] = [];
  categories: any[] = [];
  tags: any[] = [];

  search = '';
  categoryId: number | null = null;
  tagId: number | null = null;

  ngOnInit(): void {
    this.loadCategories();
    this.loadTags();
    this.loadTools();
  }

  loadTools(): void {
    this.toolsService.getAll({
      search: this.search,
      categoryId: this.categoryId ?? undefined,
      tagId: this.tagId ?? undefined
    }).subscribe(res => {
      this.tools = res;

      this.tools.forEach(tool => {
        this.ratingsService.getAverage({ toolId: tool.id }).subscribe(avg => {
          tool.averageRating = avg?.average ?? 0;
        });

        this.favoritesService.isFavorite(tool.id, undefined).subscribe(fav => {
          tool.isFavorite = fav?.isFavorite ?? false;
        });
      });
    });
  }

  loadCategories(): void {
    this.categoriesService.getAll().subscribe(res => this.categories = res);
  }

  loadTags(): void {
    this.tagsService.getAll().subscribe(res => this.tags = res);
  }

  toggleFavorite(tool: any): void {
    if (tool.isFavorite) {
      this.favoritesService.remove(tool.favoriteId).subscribe(() => {
        tool.isFavorite = false;
      });
    } else {
      this.favoritesService.add({ toolId: tool.id }).subscribe(() => {
        tool.isFavorite = true;
      });
    }
  }

  goToDetail(id: number): void {
    this.router.navigate(['/tools', id]);
  }

  goToEdit(id: number): void {
    this.router.navigate(['/tools/edit', id]);
  }

  applyFilters(): void {
    this.loadTools();
  }

  clearFilters(): void {
    this.search = '';
    this.categoryId = null;
    this.tagId = null;
    this.loadTools();
  }
}
