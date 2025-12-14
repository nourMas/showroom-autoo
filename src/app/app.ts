import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchBarComponent } from './search-bar/search-bar';
import { AutoDetailsComponent } from './auto-details/auto-details';
import { Auto, FilterOptions } from './interfaces/auto';
import { HeadBarComponent } from './head-bar/head-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule,   HeadBarComponent,SearchBarComponent, AutoDetailsComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  readonly title = signal('Luxury Car Showroom');
  currentYear: number = new Date().getFullYear();
  selectedAuto: Auto | null = null;
  filteredAutos: Auto[] = [];
  
  statistics = {
    totalCars: 0,
    availableCars: 0,
    averagePrice: 0,
    brandsCount: 0
  };

  autoList: Auto[] = [
    {
      id: 1,
      brand: "Mercedes Benz",
      model: "C-CLASS",
      price: 230,
      power: 9,
      photo: "images/CLASS-C.jpg",
      availability: 4,
      description: "The Mercedes-Benz C-Class is a line of luxury compact executive cars, known for blending sporty exterior styling with a sophisticated, high-tech interior.",
      fuelType: "Gasoline",
      year: 2023,
      mileage: 15000,
      features: ["Leather Seats", "Sunroof", "Navigation", "Bluetooth"],
      rating: 4.5
    },
    {
      id: 2,
      brand: "Mercedes Benz",
      model: "GLA",
      price: 203,
      power: 8,
      photo: "images/GLA.jpg",
      availability: 4,
      description: "The Mercedes-Benz GLA is a compact luxury SUV, based on the A-Class platform.",
      fuelType: "Hybrid",
      year: 2024,
      mileage: 8000,
      features: ["Panoramic Roof", "Apple CarPlay", "Heated Seats"],
      rating: 4.3
    },
    {
      id: 3,
      brand: "Mercedes Benz",
      model: "GLE",
      price: 450,
      power: 17,
      photo: "images/GLE.jpg",
      availability: 4,
      description: "The Mercedes-Benz GLE is a luxury SUV known for its combination of sportiness and luxurious comfort.",
      fuelType: "Diesel",
      year: 2023,
      mileage: 25000,
      features: ["4MATIC", "Air Suspension", "Massage Seats"],
      rating: 4.7
    },
    {
      id: 4,
      brand: "Jaguar",
      model: "F-Pace",
      price: 399,
      power: 16,
      photo: "images/FPACE.jpg",
      availability: 4,
      description: "The Jaguar F-PACE is a luxury SUV that blends performance and design.",
      fuelType: "Gasoline",
      year: 2024,
      mileage: 12000,
      features: ["Meridian Audio", "Heads-up Display", "360 Camera"],
      rating: 4.6
    },
    {
      id: 5,
      brand: "Jaguar",
      model: "E-PACE",
      price: 350,
      power: 12,
      photo: "images/EPACE.jpg",
      availability: 4,
      description: "The Jaguar E-PACE is a compact luxury SUV that combines sporty design with modern technology.",
      fuelType: "Hybrid",
      year: 2023,
      mileage: 18000,
      features: ["Wireless Charging", "Park Assist", "Keyless Entry"],
      rating: 4.4
    },
    {
      id: 6,
      brand: "Audi",
      model: "Q3 CROSSBACK",
      price: 230,
      power: 9,
      photo: "images/Q3.jpg",
      availability: 3,
      description: "The Audi Q3 Sportback is a compact SUV with a coupé-like design.",
      fuelType: "Gasoline",
      year: 2024,
      mileage: 5000,
      features: ["Virtual Cockpit", "Matrix LED", "Sport Seats"],
      rating: 4.2
    },
    {
      id: 7,
      brand: "Audi",
      model: "Q5",
      price: 350,
      power: 16,
      photo: "images/Q5.jpg",
      availability: 3,
      description: "The Audi Q5 is a luxury SUV that combines performance, technology, and comfort.",
      fuelType: "Diesel",
      year: 2023,
      mileage: 22000,
      features: ["Quattro", "Bang & Olufsen", "Air Quality"],
      rating: 4.5
    },
    {
      id: 8,
      brand: "Audi",
      model: "A3 SPORTBACK",
      price: 145,
      power: 8,
      photo: "images/A3.jpg",
      availability: 3,
      description: "The Audi A3 Sportback is a compact car distinguished by its sporty design.",
      fuelType: "Gasoline",
      year: 2024,
      mileage: 3000,
      features: ["Digital Cluster", "Android Auto", "Sport Suspension"],
      rating: 4.0
    },
    {
      id: 9,
      brand: "BMW",
      model: "X2 SDRIVE PACK",
      price: 245,
      power: 8,
      photo: "images/X2.jpg",
      availability: 3,
      description: "The BMW X2 sDrive pack includes Sporty M Sport design.",
      fuelType: "Gasoline",
      year: 2023,
      mileage: 15000,
      features: ["M Sport Pack", "Harman Kardon", "Driving Assistant"],
      rating: 4.1
    },
    {
      id: 10,
      brand: "BMW",
      model: "IX",
      price: 432,
      power: 11,
      photo: "images/IX.jpg",
      availability: 3,
      description: "The BMW iX is a fully electric luxury SUV.",
      fuelType: "Electric",
      year: 2024,
      mileage: 4000,
      features: ["Electric", "Gesture Control", "Laser Lights"],
      rating: 4.8
    },
    {
      id: 11,
      brand: "BMW",
      model: "X3 HYBRIDE",
      price: 355,
      power: 11,
      photo: "images/X3.jpg",
      availability: 3,
      description: "The BMW X3 plug-in hybrid is a family SUV.",
      fuelType: "Hybrid",
      year: 2023,
      mileage: 20000,
      features: ["Plug-in Hybrid", "Live Cockpit", "Parking Assistant"],
      rating: 4.4
    },
    {
      id: 12,
      brand: "Land Rover",
      model: "Range Rover Evoque",
      price: 340,
      power: 9,
      photo: "images/EVOQUE.jpg",
      availability: 4,
      description: "The Range Rover Evoque is a compact luxury SUV.",
      fuelType: "Hybrid",
      year: 2024,
      mileage: 6000,
      features: ["Terrain Response", "ClearSight", "Activity Key"],
      rating: 4.3
    },
    {
      id: 13,
      brand: "Land Rover",
      model: "Defender 90",
      price: 398,
      power: 21,
      photo: "images/DEFENDER.jpg",
      availability: 4,
      description: "The Land Rover Defender 90 is a compact off-road vehicle.",
      fuelType: "Diesel",
      year: 2023,
      mileage: 18000,
      features: ["Off-road Pack", "Wade Sensing", "Configurable Terrain"],
      rating: 4.7
    },
    {
      id: 14,
      brand: "Land Rover",
      model: "Range Rover",
      price: 702,
      power: 24,
      photo: "images/RANGE.jpg",
      availability: 4,
      description: "The Land Rover Range Rover is a luxury crossover SUV.",
      fuelType: "Gasoline",
      year: 2024,
      mileage: 8000,
      features: ["Executive Seats", "Rear Entertainment", "Climate Control"],
      rating: 4.9
    },
    {
      id: 15,
      brand: "Alfa Romeo",
      model: "Stelvio",
      price: 268,
      power: 18,
      photo: "images/STELVIO.jpg",
      availability: 11,
      description: "The Alfa Romeo Stelvio is a sporty and elegant SUV.",
      fuelType: "Gasoline",
      year: 2023,
      mileage: 12000,
      features: ["DNA Selector", "Sports Exhaust", "Carbon Fiber"],
      rating: 4.5
    },
    {
      id: 16,
      brand: "Alfa Romeo",
      model: "Giulia",
      price: 198,
      power: 18,
      photo: "images/GIULIA.jpg",
      availability: 11,
      description: "The Alfa Romeo Giulia is a premium sports sedan.",
      fuelType: "Gasoline",
      year: 2024,
      mileage: 5000,
      features: ["Alfa DNA", "Sports Suspension", "Performance Seats"],
      rating: 4.6
    }
  ];

  constructor() {
    this.calculateStatistics();
    this.filteredAutos = [...this.autoList];
  }

  onAutoSelected(auto: Auto) {
    this.selectedAuto = auto;
  }

  onFilterChange(filters: FilterOptions) {
    this.filteredAutos = this.autoList.filter(auto => {
      return auto.price >= filters.minPrice &&
             auto.price <= filters.maxPrice &&
             auto.power >= filters.minPower &&
             auto.power <= filters.maxPower &&
             (filters.fuelType === 'all' || 
              auto.fuelType === filters.fuelType) &&
             (!filters.availability || auto.availability > 0);
    });
    this.calculateStatistics();
  }

  calculateStatistics() {
    this.statistics.totalCars = this.autoList.length;
    this.statistics.availableCars = this.autoList.filter(a => a.availability > 0).length;
    this.statistics.averagePrice = this.autoList.reduce((sum, auto) => sum + auto.price, 0) / this.autoList.length;
    
    const uniqueBrands = new Set(this.autoList.map(auto => auto.brand));
    this.statistics.brandsCount = uniqueBrands.size;
  }
}