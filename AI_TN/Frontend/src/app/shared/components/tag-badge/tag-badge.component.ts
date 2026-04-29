import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tag } from '../../models/tag.model';

@Component({
  selector: 'app-tag-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tag-badge.component.html',
  styleUrls: ['./tag-badge.component.scss']
})
export class TagBadgeComponent {
  @Input() tag!: Tag;
}
