import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AgentsService } from '../../../core/services/agents.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { RatingsService } from '../../../core/services/ratings.service';

@Component({
  selector: 'app-agent-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-detail.component.html',
  styleUrls: ['./agent-detail.component.scss']
})
export class AgentDetailComponent {
  private route = inject(ActivatedRoute);
  private agentsService = inject(AgentsService);
  private favoritesService = inject(FavoritesService);
  private ratingsService = inject(RatingsService);

  agent: any = null;
  averageRating: number | null = null;
  isFavorite: boolean = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadAgent(id);
    this.loadRating(id);
    this.checkFavorite(id);
  }

  loadAgent(id: number): void {
    this.agentsService.getById(id).subscribe(agent => {
      this.agent = agent;
    });
  }

  loadRating(id: number): void {
    this.ratingsService.getAverage({ agentId: id }).subscribe(res => {
      this.averageRating = res?.average ?? 0;
    });
  }

  checkFavorite(id: number): void {
    this.favoritesService.isFavorite(undefined, id).subscribe(res => {
      this.isFavorite = res?.isFavorite ?? false;
    });
  }

  toggleFavorite(): void {
    if (this.isFavorite) {
      this.favoritesService.remove(this.agent.favoriteId).subscribe(() => {
        this.isFavorite = false;
      });
    } else {
      this.favoritesService.add({ agentId: this.agent.id }).subscribe(() => {
        this.isFavorite = true;
      });
    }
  }
}
