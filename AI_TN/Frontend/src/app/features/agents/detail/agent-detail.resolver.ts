import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { AgentsService } from '../../../core/services/agents.service';

export const agentDetailResolver: ResolveFn<any> = (route) => {
  const service = inject(AgentsService);
  const id = Number(route.paramMap.get('id'));
  return service.getById(id);
};
