import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from './modal.service';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  modal = inject(ModalService);

  @HostListener('document:keydown.escape')
  onEsc() {
    if (this.modal.isOpen()) {
      this.modal.cancel();
    }
  }

  closeBackdrop(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.modal.cancel();
    }
  }
}
