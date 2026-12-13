import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stat } from '../../core/models/portfolio.models';
import { SEND_ICON } from '../../shared/components/sidebar-nav/sidebar-nav.component';

/** Lucide line icons (24 by 24, stroke) for the stat cards, keyed by Stat.icon */
const STAT_ICONS: Record<string, string[]> = {
  layers: [
    'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z',
    'm22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65',
    'm22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65'
  ],
  code: ['m16 18 6-6-6-6', 'm8 6-6 6 6 6'],
  award: [
    'm15.48 12.89 1.51 8.53a.5.5 0 0 1-.81.47l-3.58-2.69a1 1 0 0 0-1.2 0l-3.59 2.69a.5.5 0 0 1-.81-.47l1.51-8.53',
    'M18 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0z'
  ],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75'
  ]
};

/**
 * The first screen: a greeting with the name in gold, the role and a one-line
 * tagline, the two actions, then a row of headline figures beside what is
 * being built now. A drawn mountain scene sits behind the right side.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  @Input() name = '';
  @Input() role = '';
  @Input() tagline?: string;
  @Input() stats: Stat[] = [];
  @Input() building: string[] = [];
  /** The career objective from details.json, shown under the tagline */
  @Input() set quote(text: string | undefined) {
    // The data stores it wrapped in literal quote marks
    this.objective = (text ?? '').replace(/^["“]|["”]$/g, '').trim();
  }
  objective = '';

  readonly sendIcon = SEND_ICON;
  readonly folderIcon = ['M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z'];

  statIcon(name: string): string[] {
    return STAT_ICONS[name] ?? STAT_ICONS['code'];
  }
}
