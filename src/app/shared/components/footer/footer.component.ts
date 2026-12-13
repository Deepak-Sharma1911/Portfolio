import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavLink } from '../../../core/models/portfolio.models';

/**
 * Site footer: a card with the name and tagline, the page's sections, the
 * contact email and any real profile links, then the copyright line and a
 * back-to-top button.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  @Input() name: string = '';
  @Input() year: number = new Date().getFullYear();
  @Input() role?: string;
  @Input() tagline?: string;
  @Input() email?: string;
  @Input() github?: string;
  @Input() linkedin?: string;
  @Input() links: NavLink[] = [];

  constructor(private router: Router) { }

  get initials(): string {
    return this.name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  /** A profile link counts only when it is a real URL, never '#' or empty */
  isReal(url?: string): boolean {
    return !!url && url.trim() !== '' && url.trim() !== '#';
  }

  /** Scrolls to a section on the home page, or goes there first from a project page */
  scrollTo(href: string, event: Event) {
    event.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      // On a project page: go home, then scroll once the lazy-loaded section exists
      this.router.navigateByUrl('/' + href).then(() => this.scrollWhenReady(href));
    }
  }

  /** Waits up to about 3 seconds for a section to render, then scrolls to it */
  private scrollWhenReady(href: string, tries = 30) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (tries > 0) {
      setTimeout(() => this.scrollWhenReady(href, tries - 1), 100);
    }
  }

  toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
