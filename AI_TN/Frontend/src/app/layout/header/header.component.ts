import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  user: any = null;

  ngOnInit(): void {
    this.authService.me().subscribe({
      next: user => this.user = user,
      error: () => this.user = null
    });
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }
}
