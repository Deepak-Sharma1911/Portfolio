import { Component, HostListener, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavLink } from '../../../core/models/portfolio.models';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, ThemeToggleComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input() links: NavLink[] = [];
  @Input() name = '';
  isScrolled = false;
  isMobileMenuOpen = false;
  /** How far down the page the visitor has scrolled, 0 to 1 */
  progress = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 16;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollTo(href: string, event: Event) {
    event.preventDefault();
    this.isMobileMenuOpen = false; // Close menu on click
    const element = document.querySelector(href);
    if (element) {
      // Leave room for the floating navbar
      const yOffset = -88;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }
}
