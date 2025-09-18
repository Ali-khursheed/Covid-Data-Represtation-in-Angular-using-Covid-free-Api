import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CovidData } from '../model/model';

@Injectable({
  providedIn: 'root',
})
export class Covid {
  private Apiurl = 'https://disease.sh/v3/covid-19/countries';

  constructor(private http: HttpClient) {}

  getAllCountriesData(): Observable<CovidData[]> {
    return this.http.get<CovidData[]>(this.Apiurl);
  }
}
