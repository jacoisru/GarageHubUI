import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Vehicle } from './models/vehicle';
import { VehicleService } from './services/vehicle.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  vehicles: Vehicle[] = [];

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
  this.vehicleService.getVehicles().subscribe(data => {
    console.log("DATA RECEIVED:", data);
    this.vehicles = data;
    console.log("VEHICLES ARRAY:", this.vehicles);
  });
}

}

  
