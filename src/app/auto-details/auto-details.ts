import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auto } from '../interfaces/auto';


@Component({
  selector: 'app-auto-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auto-details.html',
  styleUrls: ['./auto-details.css']
})
export class AutoDetailsComponent {
  @Input() auto: Auto | null = null;
  selectedImage: string = '';
  activeTab: string = 'details';

  ngOnInit() {
    if (this.auto) {
      this.selectedImage = '/' + this.auto.photo;
    }
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  calculateDailyRate(price: number): number {
    return price * 0.7; // 30% discount for weekly booking
  }
}