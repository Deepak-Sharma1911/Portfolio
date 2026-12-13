import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Award, Certification } from '../../core/models/portfolio.models';
import { LightboxComponent } from '../../shared/components/lightbox/lightbox.component';

/** Lucide line icons (24 by 24, stroke) for each award, keyed by Award.icon */
const AWARD_ICONS: Record<string, string[]> = {
  trophy: [
    'M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M4 22h16',
    'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
    'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22', 'M18 2H6v7a6 6 0 0 0 12 0V2z'
  ],
  award: [
    'm15.48 12.89 1.51 8.53a.5.5 0 0 1-.81.47l-3.58-2.69a1 1 0 0 0-1.2 0l-3.59 2.69a.5.5 0 0 1-.81-.47l1.51-8.53',
    'M18 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0z'
  ],
  star: ['M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'
  ]
};

/**
 * Awards & Recognition: a timeline, latest first in the data's order. Each
 * card shows the award, its original description and who gave it. An award
 * photo or certificate is offered only once its file actually loads, so a
 * path added ahead of the upload never shows a broken image.
 */
@Component({
  selector: 'app-awards',
  standalone: true,
  imports: [CommonModule, LightboxComponent],
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent {
  private list: Award[] = [];
  /** Image paths confirmed to load */
  private loaded = new Set<string>();

  @Input() set awards(value: Award[]) {
    this.list = value ?? [];
    for (const award of this.list) {
      if (award.image && typeof Image !== 'undefined') {
        const probe = new Image();
        probe.onload = () => this.loaded.add(award.image!);
        probe.src = award.image;
      }
    }
  }
  get awards(): Award[] { return this.list; }

  /** Kept so existing callers still compile; certifications now have their own section */
  @Input() certifications: Certification[] = [];

  /** The award shown large in the viewer, if any */
  open: Award | null = null;

  hasImage(award: Award): boolean {
    return !!award.image && this.loaded.has(award.image);
  }

  icon(name?: string): string[] {
    return AWARD_ICONS[name ?? ''] ?? AWARD_ICONS['award'];
  }

  /** "Dec 2025" -> "2025"; empty when the data has no date */
  year(award: Award): string {
    return /\b(\d{4})\b/.exec(award.date ?? '')?.[1] ?? '';
  }

  /** "Global Logic" -> "GL", "TCS" -> "TCS" */
  monogram(org: string): string {
    const words = org.trim().split(/\s+/);
    if (words.length === 1) { return words[0].length <= 4 ? words[0].toUpperCase() : words[0].slice(0, 2).toUpperCase(); }
    return (words[0][0] + words[1][0]).toUpperCase();
  }
}
