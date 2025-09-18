import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Covid } from '../../services/covid';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-country-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './country-chart.html',
})
export class CountryChart implements OnInit {
  covidService = inject(Covid);
  countryName: string = '';
  countryData: any;

  chartLabels: string[] = ['Cases', 'Deaths', 'Recovered', 'Active'];
  chartDatasets: any[] = [];
  chartType: any = 'bar';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.countryName = this.route.snapshot.paramMap.get('country') || '';
    this.covidService.getAllCountriesData().subscribe((res) => {
      this.countryData = res.find((c) => c.country === this.countryName);
      if (this.countryData) {
        this.chartDatasets = [
          {
            data: [
              this.countryData.cases,
              this.countryData.deaths,
              this.countryData.recovered,
              this.countryData.active,
            ],
            label: this.countryName,
            backgroundColor: [
              'rgba(54, 162, 235, 0.6)',
              'rgba(255, 99, 132, 0.6)',
              'rgba(75, 192, 192, 0.6)',
              'rgba(255, 206, 86, 0.6)',
            ],
            borderColor: [
              'rgba(54, 162, 235, 1)',
              'rgba(255, 99, 132, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(255, 206, 86, 1)',
            ],
            borderWidth: 1,
          },
        ];
      }
    });
  }
}
