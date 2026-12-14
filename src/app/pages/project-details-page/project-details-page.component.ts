import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Subscription, switchMap } from 'rxjs';
import { ConfigService } from '../../core/services/config.service';
import { ArchNode, Project } from '../../core/models/portfolio.models';
import { scrollToSection } from '../../core/utils/scroll-to-section';
import { ProjectSceneComponent } from '../../shared/components/project-scene/project-scene.component';
import { CASE_ICONS, CaseIconName, labelIcon, techIcon } from '../../shared/icons/case-icons';

/** A heading in `content` that has no card of its own */
interface ExtraSection {
  heading: string;
  paragraphs: string[];
  items: string[];
}

/** The project's `content` lines, sorted into the page's sections */
interface CaseContent {
  overview: string[];
  responsibilities: string[];
  contributions: string[];
  impactSummary: string[];
  extras: ExtraSection[];
}

const EMPTY: CaseContent = { overview: [], responsibilities: [], contributions: [], impactSummary: [], extras: [] };

/**
 * Engineering case study for one project (/project/:id). Everything on the
 * page comes from the project's entry in details.json; a section with no data
 * is left out rather than shown empty.
 */
@Component({
  selector: 'app-project-details-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ProjectSceneComponent],
  templateUrl: './project-details-page.component.html',
  styleUrls: ['./project-details-page.component.css']
})
export class ProjectDetailsPageComponent implements OnInit, OnDestroy {
  project: Project | undefined;
  content: CaseContent = EMPTY;
  isLoading = true;

  private projectId = 0;
  private sub?: Subscription;
  private readonly baseTitle: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private configService: ConfigService,
    private title: Title
  ) {
    this.baseTitle = this.title.getTitle();
  }

  ngOnInit() {
    this.sub = this.route.paramMap.pipe(
      switchMap(params => {
        this.isLoading = true;
        this.projectId = Number(params.get('id'));
        return this.configService.getPortfolioData();
      })
    ).subscribe(data => {
      this.project = data?.projects?.find(p => p.id === this.projectId);
      this.content = this.sortContent(this.project?.content ?? []);
      this.isLoading = false;
      this.title.setTitle(this.project ? `${this.project.title} | ${this.baseTitle}` : this.baseTitle);
      // Arriving from further down the home page: start at the top of the case study
      window.scrollTo({ top: 0 });
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
    this.title.setTitle(this.baseTitle);
  }

  // ---- Hero ----

  /** The title split around its gold part, e.g. ["Wood Mackenzie ", "Query Engine", ""] */
  get titleParts(): [string, string, string] {
    const p = this.project!;
    const i = p.titleAccent ? p.title.indexOf(p.titleAccent) : -1;
    if (!p.titleAccent || i < 0) { return [p.title, '', '']; }
    return [p.title.slice(0, i), p.titleAccent, p.title.slice(i + p.titleAccent.length)];
  }

  get crumb(): string {
    return this.project!.titleAccent ?? this.project!.title;
  }

  get labels(): string[] {
    const p = this.project!;
    return p.labels?.length ? p.labels : (p.badge ? [p.badge] : []);
  }

  // ---- Sections ----

  get hasProblem(): boolean {
    return !!(this.project?.problem || this.project?.solution);
  }

  get flow(): ArchNode[] {
    return this.project?.architecture?.flow ?? [];
  }

  get integrations(): ArchNode[] {
    return this.project?.architecture?.integrations ?? [];
  }

  get primaryNode(): ArchNode | undefined {
    return this.flow.find(n => n.primary);
  }

  /** The flow read aloud, e.g. "Request flow: Client Applications, then Query Engine API, then …" */
  get flowLabel(): string {
    return 'Request flow: ' + this.flow.map(n => n.title).join(', then ');
  }

  /** Grid columns for the flow at tablet and up: a box, a connector, a box … */
  get flowColumns(): string {
    return this.flow.map(() => 'minmax(0,1fr)').join(' 56px ');
  }

  /** Grid column (1-based) of the primary box, where the integrations branch hangs */
  get primaryColumn(): number {
    const i = this.flow.findIndex(n => n.primary);
    return i < 0 ? 1 : i * 2 + 1;
  }

  get stack(): string[] {
    const p = this.project;
    return p?.stack?.length ? p.stack : (p?.tags ?? []);
  }

  get hasImpact(): boolean {
    return !!this.project?.impact?.length || this.content.impactSummary.length > 0;
  }

  /** Left column: Overview and Problem & Solution */
  get hasLeft(): boolean {
    return this.content.overview.length > 0 || this.hasProblem;
  }

  /** Right column: Architecture, Responsibilities and Key Contributions */
  get hasRight(): boolean {
    return this.flow.length > 0 || this.content.responsibilities.length > 0 || this.content.contributions.length > 0;
  }

  /** Whether the page has anything beyond the hero */
  get hasBody(): boolean {
    return this.hasLeft || this.hasRight || this.stack.length > 0 || this.hasImpact || this.content.extras.length > 0;
  }

  // ---- Icons ----

  paths(name: CaseIconName | undefined): string[] {
    return CASE_ICONS[name ?? 'layers'];
  }

  techPaths(name: string): string[] {
    return CASE_ICONS[techIcon(name)];
  }

  labelPaths(label: string): string[] {
    const name = labelIcon(label);
    return name ? CASE_ICONS[name] : [];
  }

  // ---- Navigation ----

  /** Home page, then down to the Projects section once it has rendered */
  backToProjects(event: Event) {
    event.preventDefault();
    this.router.navigateByUrl('/#projects').then(() => scrollToSection('#projects'));
  }

  // ---- Content parsing ----

  /** Sort the lightweight markdown lines under their ### headings */
  private sortContent(lines: string[]): CaseContent {
    const out: CaseContent = { overview: [], responsibilities: [], contributions: [], impactSummary: [], extras: [] };
    let current: ExtraSection = { heading: 'Overview', paragraphs: [], items: [] };
    const sections: ExtraSection[] = [current];

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { continue; }
      if (line.startsWith('### ')) {
        current = { heading: line.slice(4).trim(), paragraphs: [], items: [] };
        sections.push(current);
      } else if (line.startsWith('- ')) {
        current.items.push(this.inline(line.slice(2)));
      } else {
        current.paragraphs.push(this.inline(line));
      }
    }

    for (const s of sections) {
      const key = s.heading.toLowerCase();
      if (key === 'overview') {
        out.overview.push(...s.paragraphs, ...s.items);
      } else if (key === 'responsibilities') {
        out.responsibilities.push(...s.items, ...s.paragraphs);
      } else if (key.includes('contribution')) {
        out.contributions.push(...s.items, ...s.paragraphs);
      } else if (key.includes('impact')) {
        out.impactSummary.push(...s.paragraphs, ...s.items);
      } else if (s.paragraphs.length || s.items.length) {
        out.extras.push(s);
      }
    }
    return out;
  }

  /** Escape the text, then allow **bold** */
  private inline(text: string): string {
    const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-fg">$1</strong>');
  }
}
