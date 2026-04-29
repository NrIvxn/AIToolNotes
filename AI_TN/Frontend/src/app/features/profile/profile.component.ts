import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private toast: ToastService = inject(ToastService);

  form = this.fb.group({
    name: ['', Validators.required],
    email: [{ value: '', disabled: true }]
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.auth.me().subscribe({
      next: user => {
        this.form.patchValue({
          name: user.name,
          email: user.email
        });
      },
      error: () => this.toast.error('Error cargando perfil')
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.toast.warning('Revisa los campos');
      return;
    }

    this.auth.updateProfile(this.form.getRawValue()).subscribe({
      next: () => this.toast.success('Perfil actualizado'),
      error: () => this.toast.error('Error al actualizar perfil')
    });
  }
}
