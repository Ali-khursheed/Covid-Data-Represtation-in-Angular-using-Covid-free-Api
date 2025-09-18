import { Component, inject, OnInit, signal } from '@angular/core';
import { count, map, Observable, Subscription } from 'rxjs';
import { Covid } from '../../services/covid';
import { CovidData } from '../../model/model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table implements OnInit {
  ngOnInit(): void {
    this.getallcountriesData();
  }
  constructor(private router: Router) {}

  covidService = inject(Covid);
  contries = signal<CovidData[]>([]);

  //   For getting the Api data
  getallcountriesData() {
    this.covidService.getAllCountriesData().subscribe((res) => {
      this.contries.set(res);
    });
  }

  //   Fucntion for getting the remtote data
  onrowClick(country: CovidData) {
    this.router.navigate(['/chart', country.country]);
  }
  sortField: keyof CovidData | null = null;
  sortDirection: 'asc' | 'desc' = 'asc';

  sortBy(field: keyof CovidData) {
    if (this.sortField === field) {
      // toggle direction
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc'; // reset to ascending for new field
    }

    const sorted = [...this.contries()].sort((a, b) => {
      const valA = a[field];
      const valB = b[field];

      if (typeof valA === 'number' && typeof valB === 'number') {
        return this.sortDirection === 'asc' ? valA - valB : valB - valA;
      }

      if (typeof valA === 'string' && typeof valB === 'string') {
        return this.sortDirection === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }

      return 0;
    });

    this.contries.set(sorted);
  }
}
