import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { PortfolioData } from '../models/portfolio.models';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private configUrl = 'assets/details.json';

  constructor(private http: HttpClient, private logger: LoggerService) { }

  getPortfolioData(): Observable<PortfolioData | null> {
    return this.http.get<PortfolioData>(this.configUrl).pipe(
      catchError(error => {
        this.logger.error('Failed to load portfolio data', error);
        return of(null);
      })
    );
  }
}
