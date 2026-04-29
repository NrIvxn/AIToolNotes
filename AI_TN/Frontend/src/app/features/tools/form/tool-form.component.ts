import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ToolsService } from '../../../core/services/tools.service';
import { CategoriesService } from '../../../core/services/categories.service';
import { TagsService } from '../../../core/services/tags.service';
import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-tool-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tool-form.component.html',
  styleUrls: ['./tool-form.component.scss']
})
export class ToolFormComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private toolsService = inject(ToolsService);
  private categoriesService = inject(CategoriesService);
  private tagsService = inject(TagsService);

private toast: ToastService = inject(ToastService);
  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    categoryId: [null, Validators.required],
    tags: [[]],
    pricing: ['', Validators.required],
    website: ['', Validators.required]
  });

  categories: any[] = [];
  tags: any[] = [];
  toolId: number | null = null;
  isEdit = false;

  ngOnInit(): void {
    this.toolId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.toolId;

    this.loadCategories();
    this.loadTags();

    if (this.isEdit) {
      this.loadTool();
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

  loadTool(): void {
    this.toolsService.getById(this.toolId!).subscribe({
      next: tool => {
        this.form.patchValue({
          name: tool.name,
          description: tool.description,
          categoryId: tool.categoryId,
          tags: tool.tags?.map((t: any) => t.id) ?? [],
          pricing: tool.pricing,
          website: tool.website
        });
      },
      error: () => this.toast.error('Error cargando la herramienta')
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.toast.warning('Revisa los campos');
      return;
    }

    const data = this.form.value;

    if (this.isEdit) {
      this.toolsService.update(this.toolId!, data).subscribe({
        next: () => {
          this.toast.success('Herramienta actualizada correctamente');
          this.router.navigate(['/tools']);
        },
        error: () => this.toast.error('Error al actualizar la herramienta')
      });
    } else {
      this.toolsService.create(data).subscribe({
        next: () => {
          this.toast.success('Herramienta creada correctamente');
          this.router.navigate(['/tools']);
        },
        error: () => this.toast.error('Error al crear la herramienta')
      });
    }
  }
}
