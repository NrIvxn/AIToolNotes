import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AgentsService } from '../../../core/services/agents.service';
import { CategoriesService } from '../../../core/services/categories.service';
import { TagsService } from '../../../core/services/tags.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { RatingsService } from '../../../core/services/ratings.service';

@Component({
  selector: 'app-agents-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agents-list.component.html',
  styleUrls: ['./agents-list.component.scss']
})
export class AgentsListComponent {
  private agentsService = inject(AgentsService);
  private categoriesService = inject(CategoriesService);
  private tagsService = inject(TagsService);
  private favoritesService = inject(FavoritesService);
  private ratingsService = inject(RatingsService);
  private router = inject(Router);

  agents: any[] = [];
  categories: any[] = [];
  tags: any[] = [];

  search = '';
  categoryId: number | null = null;
  tagId: number | null = null;

  ngOnInit(): void {
    this.loadCategories();
    this.loadTags();
    this.loadAgents();
  }

  loadAgents(): void {
    this.agentsService.getAll({
      search: this.search,
      categoryId: this.categoryId ?? undefined,
      tagId: this.tagId ?? undefined
    }).subscribe(res => {
      this.agents = res;

      // cargar rating promedio y favoritos
      this.agents.forEach(agent => {
        this.ratingsService.getAverage({ agentId: agent.id }).subscribe(avg => {
          agent.averageRating = avg?.average ?? 0;
        });

        this.favoritesService.isFavorite(undefined, agent.id).subscribe(fav => {
          agent.isFavorite = fav?.isFavorite ?? false;
        });
      });
    });
  }

  loadCategories(): void {
    this.categoriesService.getAll().subscribe(res => {
      this.categories = res;
    });
  }

  loadTags(): void {
    this.tagsService.getAll().subscribe(res => {
      this.tags = res;
    });
  }

  toggleFavorite(agent: any): void {
    if (agent.isFavorite) {
      this.favoritesService.remove(agent.favoriteId).subscribe(() => {
        agent.isFavorite = false;
      });
    } else {
      this.favoritesService.add({ agentId: agent.id }).subscribe(() => {
        agent.isFavorite = true;
      });
    }
  }

  goToDetail(id: number): void {
    this.router.navigate(['/agents', id]);
  }

  goToEdit(id: number): void {
    this.router.navigate(['/agents/edit', id]);
  }

  applyFilters(): void {
    this.loadAgents();
  }

  clearFilters(): void {
    this.search = '';
    this.categoryId = null;
    this.tagId = null;
    this.loadAgents();
  }
}
