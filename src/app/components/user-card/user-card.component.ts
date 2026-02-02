
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent {
  @Input() user!: User;

  getRoleClass(): string {
    return `role-${this.user.role}`;
  }

  getRoleText(): string {
    return this.user.role.charAt(0).toUpperCase() + this.user.role.slice(1);
  }

 
  getUserInitials(): string {
    return this.user.username
      .split('_')
      .map(part => part.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2);
  }
}