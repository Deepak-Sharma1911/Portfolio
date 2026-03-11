import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from './core/services/config.service';
import { PortfolioData } from './core/models/portfolio.models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'portfolio';
  portfolioData$!: Observable<PortfolioData | null>;

  constructor(private configService: ConfigService) { }

  ngOnInit() {
    this.portfolioData$ = this.configService.getPortfolioData();
  }
}
