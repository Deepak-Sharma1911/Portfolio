import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Experience } from '../../core/models/portfolio.models';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * Professional Experience: a vertical timeline, latest role first. Each card
 * shows the company, role and dates on the left and its projects on the right.
 */
@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  @Input() experience: Experience[] = [];

  /** True for a company role or a project that is still running */
  isCurrent(item: { period?: string }): boolean {
    return /present/i.test(item.period ?? '');
  }

  /** "Global Logic" -> "GL", "TCS" -> "TCS", "Lelogix Software" -> "LS" */
  initials(company: string): string {
    const words = company.trim().split(/\s+/);
    if (words.length === 1) {
      return words[0].length <= 4 ? words[0].toUpperCase() : words[0].slice(0, 2).toUpperCase();
    }
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  /**
   * Length of a period such as "Oct 2023 – Present" or "Dec 2021 – Oct 2023",
   * as "3 yrs 2 mos". Empty when the period has no readable dates.
   */
  duration(period: string): string {
    const parts = period.split(/\s*[–—-]\s*/);
    if (parts.length !== 2) { return ''; }
    const start = this.parseMonth(parts[0]);
    const end = /present/i.test(parts[1]) ? new Date() : this.parseMonth(parts[1]);
    if (!start || !end) { return ''; }
    // Count both the first and the last month
    const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
    if (months <= 0) { return ''; }
    const y = Math.floor(months / 12), m = months % 12;
    return [y ? `${y} yr${y > 1 ? 's' : ''}` : '', m ? `${m} mo${m > 1 ? 's' : ''}` : ''].filter(Boolean).join(' ');
  }

  private parseMonth(text: string): Date | null {
    const match = /^([a-z]{3})[a-z]*\.?\s+(\d{4})$/i.exec(text.trim());
    if (!match) { return null; }
    const month = MONTHS.indexOf(match[1].toLowerCase());
    return month < 0 ? null : new Date(+match[2], month, 1);
  }
}
