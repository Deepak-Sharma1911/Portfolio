import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Project } from '../../core/models/portfolio.models';

/** Filter groups, in display order. Only groups some project belongs to get a button. */
const AREAS: { name: string; icon: string[] }[] = [
  { name: '.NET', icon: ['m16 18 6-6-6-6', 'm8 6-6 6 6 6'] },
  { name: 'Azure', icon: ['M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z'] },
  { name: 'Backend', icon: ['M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z', 'M6 6h.01', 'M6 18h.01'] },
  { name: 'Integration', icon: ['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'] },
  { name: 'Data', icon: ['M21 5c0 1.66-4.03 3-9 3S3 6.66 3 5s4.03-3 9-3 9 1.34 9 3z', 'M3 5v14a9 3 0 0 0 18 0V5', 'M3 12a9 3 0 0 0 18 0'] }
];

/** Lucide icon beside each project title, keyed by Project.visual */
const PROJECT_ICONS: Record<string, string[]> = {
  market: ['M3 3v16a2 2 0 0 0 2 2h16', 'm19 9-5 5-4-4-3 3'],
  power: ['M12 2v20', 'M2 5h20', 'M3 3v2', 'M7 3v2', 'M17 3v2', 'M21 3v2', 'm19 5-7 7-7-7'],
  data: [
    'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z',
    'm22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65', 'm22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65'
  ],
  thermal: ['M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M11 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', 'm21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21'],
  factory: ['M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z', 'M17 18h1', 'M12 18h1', 'M7 18h1'],
  document: ['M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z', 'M3 22h18', 'M6 18v-7', 'M10 18v-7', 'M14 18v-7', 'M18 18v-7']
};

/**
 * Featured Projects: a heading with a desk scene, a filter bar built from the
 * projects' own areas, then one card per project with a drawn scene, its
 * stack and a link to its case study.
 */
@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  @Input() projects: Project[] = [];

  /** The selected filter; '' shows every project */
  active = '';

  /** A wave of points for the data-platform scene, nearer rows larger and stronger */
  readonly dataPoints = Array.from({ length: 12 * 40 }, (_, i) => {
    const row = Math.floor(i / 40), col = i % 40;
    const x = 6 + col * 10 + row * 2;
    const y = 52 + row * 9 - 26 * Math.sin(col / 5 + row / 3) * Math.cos(col / 13);
    return { x, y: Math.round(y * 10) / 10, r: 0.8 + row * 0.12, o: 0.25 + row * 0.06 };
  });

  get filters() {
    return AREAS.filter(a => this.projects.some(p => p.areas?.includes(a.name)));
  }

  get shown(): Project[] {
    return this.active ? this.projects.filter(p => p.areas?.includes(this.active)) : this.projects;
  }

  select(area: string) {
    this.active = area;
  }

  icon(project: Project): string[] {
    return PROJECT_ICONS[project.visual ?? ''] ?? PROJECT_ICONS['data'];
  }

  isReal(url?: string): boolean {
    return !!url && url.trim() !== '' && url.trim() !== '#';
  }

  trackById(_: number, project: Project) {
    return project.id;
  }
}
