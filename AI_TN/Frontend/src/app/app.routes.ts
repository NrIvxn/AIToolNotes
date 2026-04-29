import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { toolDetailResolver } from './features/tools/detail/tool-detail.resolver';

export const routes: Routes = [

  // HOME (protegido)
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },

  // AGENTS
  {
    path: 'agents',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/agents/list/agents-list.component')
        .then(m => m.AgentsListComponent)
  },
  {
    path: 'agents/create',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/agents/form/agent-form.component')
        .then(m => m.AgentFormComponent)
  },
  {
    path: 'agents/edit/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/agents/form/agent-form.component')
        .then(m => m.AgentFormComponent)
  },
  {
    path: 'agents/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/agents/detail/agent-detail.component')
        .then(m => m.AgentDetailComponent)
  },

  // TOOLS
  {
    path: 'tools',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tools/list/tools-list.component')
        .then(m => m.ToolsListComponent)
  },
  {
    path: 'tools/create',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tools/form/tool-form.component')
        .then(m => m.ToolFormComponent)
  },
  {
    path: 'tools/edit/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tools/form/tool-form.component')
        .then(m => m.ToolFormComponent)
  },
  {
    path: 'tools/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tools/detail/tool-detail.component')
        .then(m => m.ToolDetailComponent),
    resolve: {
      tool: toolDetailResolver
    }
  },

  // FAVORITES
  {
    path: 'favorites',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/favorites/favorites-list.component')
        .then(m => m.FavoritesListComponent)
  },

  // PROFILE
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/profile.component')
        .then(m => m.ProfileComponent)
  },

  // AUTH (público)
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/login/login.component')
        .then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./features/auth/register/register.component')
        .then(m => m.RegisterComponent)
  },

  // 404
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component')
        .then(m => m.NotFoundComponent)
  },

  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },

  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component')
        .then(m => m.NotFoundComponent)
  },


];
