import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ConfigService } from '../../core/services/config.service';
import { Project } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-project-details-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-details-page.component.html',
  styleUrls: ['./project-details-page.component.css']
})
export class ProjectDetailsPageComponent implements OnInit {
  project: Project | undefined;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private configService: ConfigService
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const projectId = Number(params.get('id'));
      if (projectId) {
        this.configService.getPortfolioData().subscribe(data => {
          this.project = data?.projects?.find(p => p.id === projectId);
          this.isLoading = false;
        });
      } else {
        this.isLoading = false;
      }
    });
  }
}
