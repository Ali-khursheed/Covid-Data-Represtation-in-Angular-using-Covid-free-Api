import { Component, inject, OnInit, signal } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Covid } from '../../services/covid';
import { CovidData } from '../../model/model';

@Component({
  selector: 'app-covid-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './chart.html',
})
export class Chart implements OnInit {
  covidService = inject(Covid);
  countries = signal<CovidData[]>([]);

  // chart config
  chartType: ChartType = 'bar';
  changeType(newType: ChartType) {
    this.chartType = newType;
  }
  chartLabels: string[] = [];
  chartDatasets: ChartConfiguration<'bar'>['data']['datasets'] = [];

  ngOnInit(): void {
    this.getAllCountriesData();
  }

  getAllCountriesData() {
    this.covidService.getAllCountriesData().subscribe((res) => {
      this.countries.set(res);

      // take only top 5 by cases
      const topCountries = [...res].sort((a, b) => b.cases - a.cases).slice(0, 6);

      this.chartLabels = topCountries.map((c) => c.country);

      this.chartDatasets = [
        {
          data: topCountries.map((c) => c.cases),
          label: 'Cases',
          backgroundColor: 'rgba(54, 162, 235, 0.6)', // blue
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1,
        },
        {
          data: topCountries.map((c) => c.deaths),
          label: 'Deaths',
          backgroundColor: 'rgba(255, 99, 132, 0.6)', // red
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1,
        },
        {
          data: topCountries.map((c) => c.recovered),
          label: 'Recovered',
          backgroundColor: 'rgba(75, 192, 192, 0.6)', // green
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
        },
      ];
    });
  }
}
