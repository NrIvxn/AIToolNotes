import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { ToolsService } from '../../core/services/tools.service';
import { AgentsService } from '../../core/services/agents.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { ToastService } from '../../shared/components/toast/toast.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    private authService = inject(AuthService);
    private toolsService = inject(ToolsService);
    private agentsService = inject(AgentsService);
    private favoritesService = inject(FavoritesService);
    private router = inject(Router);
    private toast: ToastService = inject(ToastService);

    user = signal<any>(null);

    stats = signal({
        tools: 0,
        agents: 0,
        favorites: 0
    });

    ngOnInit(): void {
        this.loadUser();
        this.loadStats();
    }

    loadUser(): void {
        this.authService.me().subscribe(user => this.user.set(user));
        next: user => this.user.set(user),
        error: () => this.toast.error('Error cargando usuario')
    }

    loadStats(): void {
        this.toolsService.getAll().subscribe(res => {
            this.stats.update(s => ({ ...s, tools: res.length }));
        });

        this.agentsService.getAll().subscribe(res => {
            this.stats.update(s => ({ ...s, agents: res.length }));
        });

        this.favoritesService.getAll().subscribe(res => {
            this.stats.update(s => ({ ...s, favorites: res.length }));
        });
    }

    goTo(path: string): void {
        this.router.navigate([path]);
    }
}
