import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ConfigService } from '../../core/services/config.service';
import { PortfolioData } from '../../core/models/portfolio.models';

import { HomeComponent } from '../../features/home/home.component';
import { SkillsComponent } from '../../features/skills/skills.component';
import { ExperienceComponent } from '../../features/experience/experience.component';
import { ProjectsComponent } from '../../features/projects/projects.component';
import { CertificationsComponent } from '../../features/certifications/certifications.component';
import { AwardsComponent } from '../../features/awards/awards.component';
import { EducationComponent } from '../../features/education/education.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [
    CommonModule,
    HomeComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    CertificationsComponent,
    AwardsComponent,
    EducationComponent,
    ContactComponent
  ],
  templateUrl: './portfolio-page.component.html',
  styleUrls: ['./portfolio-page.component.css']
})
export class PortfolioPageComponent implements OnInit {
  portfolioData$!: Observable<PortfolioData | null>;

  constructor(private configService: ConfigService) { }

  ngOnInit() {
    this.portfolioData$ = this.configService.getPortfolioData();
  }
}
