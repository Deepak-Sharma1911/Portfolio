import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Education } from '../../core/models/portfolio.models';

/** Lucide graduation-cap, for degrees */
const CAP_ICON = [
  'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z',
  'M22 10v6', 'M6 12.5V16a6 3 0 0 0 12 0v-3.5'
];
/** Lucide book-open, for school qualifications */
const BOOK_ICON = [
  'M12 7v14',
  'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z'
];

/**
 * Academic Background: a heading with books and a graduation cap, then one
 * horizontal card per qualification: icon, the qualification and where it
 * was studied, then the years and any score the data records.
 */
@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {
  @Input() education: Education[] = [];

  /** A graduation cap for degrees, an open book for school */
  icon(edu: Education): string[] {
    return /bachelor|master|degree|b\.?\s?tech|m\.?\s?tech|diploma|university/i.test(edu.degree) ? CAP_ICON : BOOK_ICON;
  }

  /** "Jul 2010 – May 2014" -> "2010 – 2014"; the period as written when it has no two years */
  years(period: string): string {
    const found = period.match(/\b\d{4}\b/g);
    return found && found.length === 2 ? `${found[0]} – ${found[1]}` : period;
  }
}
