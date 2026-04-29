import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { ToolsService } from '../../../core/services/tools.service';

export const toolDetailResolver: ResolveFn<any> = (route) => {
  const service = inject(ToolsService);
  const id = Number(route.paramMap.get('id'));
  return service.getById(id);
};
