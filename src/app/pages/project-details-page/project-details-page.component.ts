import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ConfigService } from '../../core/services/config.service';
import { Project } from '../../core/models/portfolio.models';

type Block =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; html: string }
  | { kind: 'list'; items: string[] };

@Component({
  selector: 'app-project-details-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-details-page.component.html',
  styleUrls: ['./project-details-page.component.css']
})
export class ProjectDetailsPageComponent implements OnInit {
  project: Project | undefined;
  blocks: Block[] = [];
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
          this.blocks = this.toBlocks(this.project?.content ?? []);
          this.isLoading = false;
        });
      } else {
        this.isLoading = false;
      }
    });
  }

  /** Turn the lightweight markdown lines into headings, paragraphs and lists */
  private toBlocks(lines: string[]): Block[] {
    const blocks: Block[] = [];
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { continue; }
      if (line.startsWith('### ')) {
        blocks.push({ kind: 'heading', text: line.slice(4) });
      } else if (line.startsWith('- ')) {
        const last = blocks[blocks.length - 1];
        const item = this.inline(line.slice(2));
        if (last?.kind === 'list') { last.items.push(item); } else { blocks.push({ kind: 'list', items: [item] }); }
      } else {
        blocks.push({ kind: 'paragraph', html: this.inline(line) });
      }
    }
    return blocks;
  }

  private inline(text: string): string {
    const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped.replace(/\*\*(.+?)\*\*/g, '<strong class="font-medium text-fg">$1</strong>');
  }
}
