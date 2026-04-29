import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AgentsService } from '../../../core/services/agents.service';
import { CategoriesService } from '../../../core/services/categories.service';
import { TagsService } from '../../../core/services/tags.service';
import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-agent-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './agent-form.component.html',
  styleUrls: ['./agent-form.component.scss']
})
export class AgentFormComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private agentsService = inject(AgentsService);
  private categoriesService = inject(CategoriesService);
  private tagsService = inject(TagsService);

  private toast: ToastService = inject(ToastService);

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    categoryId: [null, Validators.required],
    tags: [[]]
  });

  categories: any[] = [];
  tags: any[] = [];
  agentId: number | null = null;
  isEdit = false;

  ngOnInit(): void {
    this.agentId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.agentId;

    this.loadCategories();
    this.loadTags();

    if (this.isEdit) {
      this.loadAgent();
    }
  }

  loadCategories(): void {
    this.categoriesService.getAll().subscribe({
      next: res => this.categories = res,
      error: () => this.toast.error('Error cargando categorías')
    });
  }

  loadTags(): void {
    this.tagsService.getAll().subscribe({
      next: res => this.tags = res,
      error: () => this.toast.error('Error cargando tags')
    });
  }

  loadAgent(): void {
    this.agentsService.getById(this.agentId!).subscribe({
      next: agent => {
        this.form.patchValue({
          name: agent.name,
          description: agent.description,
          categoryId: agent.categoryId,
          tags: agent.tags?.map((t: any) => t.id) ?? []
        });
      },
      error: () => this.toast.error('Error cargando el agente')
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.toast.warning('Revisa los campos');
      return;
    }

    const data = this.form.value;

    if (this.isEdit) {
      this.agentsService.update(this.agentId!, data).subscribe({
        next: () => {
          this.toast.success('Agente actualizado correctamente');
          this.router.navigate(['/agents']);
        },
        error: () => this.toast.error('Error al actualizar el agente')
      });
    } else {
      this.agentsService.create(data).subscribe({
        next: () => {
          this.toast.success('Agente creado correctamente');
          this.router.navigate(['/agents']);
        },
        error: () => this.toast.error('Error al crear el agente')
      });
    }
  }
}
