import { Injectable, signal } from '@angular/core';

export interface ModalOptions {
  title?: string;
  content?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  isOpen = signal(false);
  options = signal<ModalOptions | null>(null);

  open(options: ModalOptions) {
    this.options.set(options);
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
    this.options.set(null);
  }

  confirm() {
    const opts = this.options();
    opts?.onConfirm?.();
    this.close();
  }

  cancel() {
    const opts = this.options();
    opts?.onCancel?.();
    this.close();
  }
}
