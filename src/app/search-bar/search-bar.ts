import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auto,FilterOptions } from '../interfaces/auto';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBarComponent implements OnInit {
  @Input() autos: Auto[] = [];
  @Output() onSelectAuto = new EventEmitter<Auto>();
  @Output() onFilterChange = new EventEmitter<FilterOptions>();
  
  selectedAutos: Auto[] = [];
  searchTerm: string = '';
  showFilters = false;
  
  filterOptions: FilterOptions = {
    minPrice: 0,
    maxPrice: 1000,
    minPower: 0,
    maxPower: 25,
    fuelType: 'all',
    availability: true
  };
  
  uniqueBrands: string[] = [];
  fuelTypes = ['all', 'Gasoline', 'Diesel', 'Electric', 'Hybrid'];
  
  ngOnInit() {
    this.uniqueBrands = [...new Set(this.autos.map(auto => auto.brand))];
    this.selectedAutos = [...this.autos];
  }
  
  getImageUrl(photo: string): string {
    return '/' + photo;
  }
  
  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = '/images/default-car.jpg';
  }
  
  selectAutoList(brand: string) {
    this.searchTerm = brand;
    if (!brand.trim()) {
      this.selectedAutos = this.applyFilters(this.autos);
      return;
    }
    
    const filtered = this.autos.filter(
      x => x.brand.toLowerCase().includes(brand.toLowerCase()) ||
           x.model.toLowerCase().includes(brand.toLowerCase())
    );
    this.selectedAutos = this.applyFilters(filtered);
  }
  
  showDetails(auto: Auto) {
    this.onSelectAuto.emit(auto);
  }
  
  toggleFilters() {
    this.showFilters = !this.showFilters;
  }
  
  applyCustomFilters() {
    this.onFilterChange.emit(this.filterOptions);
    this.selectedAutos = this.applyFilters(
      this.searchTerm ? 
      this.autos.filter(x => 
        x.brand.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        x.model.toLowerCase().includes(this.searchTerm.toLowerCase())
      ) : 
      [...this.autos]
    );
  }
  
  resetFilters() {
    this.filterOptions = {
      minPrice: 0,
      maxPrice: 1000,
      minPower: 0,
      maxPower: 25,
      fuelType: 'all',
      availability: true
    };
    this.applyCustomFilters();
  }
  
  private applyFilters(autos: Auto[]): Auto[] {
    return autos.filter(auto => {
      return auto.price >= this.filterOptions.minPrice &&
             auto.price <= this.filterOptions.maxPrice &&
             auto.power >= this.filterOptions.minPower &&
             auto.power <= this.filterOptions.maxPower &&
             (this.filterOptions.fuelType === 'all' || 
              auto.fuelType === this.filterOptions.fuelType) &&
             (!this.filterOptions.availability || auto.availability > 0);
    });
  }
  
  getBrandCount(brand: string): number {
    return this.autos.filter(auto => auto.brand === brand).length;
  }
}