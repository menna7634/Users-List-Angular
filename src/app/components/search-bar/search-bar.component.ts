
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();
  @Output() reset = new EventEmitter<void>();

  searchTerm: string = '';
  showReset: boolean = false;

  onSearch(): void {
    this.showReset = this.searchTerm.trim().length > 0;
    this.search.emit(this.searchTerm);
  }

  onReset(): void {
    this.searchTerm = '';
    this.showReset = false;
    this.reset.emit();
  }

  onInputChange(): void {
    if (this.searchTerm.trim().length === 0 && this.showReset) {
      this.onReset();
    }
  }
}