import { Component, ElementRef, HostListener, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { NavLink } from '../../../core/models/portfolio.models';

/** Space kept above a section when jumping to it (clears the 88px sticky header) */
const OFFSET = 104;

/** Line icons (24 by 24, stroke) for each section, keyed by its href */
const ICONS: Record<string, string[]> = {
  '#home': ['M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],
  '#skills': ['m16 18 6-6-6-6', 'm8 6-6 6 6 6'],
  '#experience': ['M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'],
  '#projects': ['M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z'],
  '#certifications': ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'm9 11 3 3L22 4'],
  '#achievements': ['M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M4 22h16', 'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22', 'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22', 'M18 2H6v7a6 6 0 0 0 12 0V2z'],
  '#education': ['M22 10 12 5 2 10l10 5 10-5z', 'M6 12v5c3 3 9 3 12 0v-5'],
  '#contact': ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'm22 7-10 5L2 7'],
};

/** Lucide "send", for the Get in touch action */
export const SEND_ICON = ['M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z', 'm21.854 2.147-10.94 10.939'];

/**
 * The site's navigation on laptops and up: a charcoal rail that sits
 * collapsed at 80px and expands to 280px over the content while the pointer
 * or keyboard focus is inside it. On touch screens the DS monogram toggles it.
 * The section in view is marked with a gold circle (collapsed) or a
 * gold-tinted row (expanded).
 */
@Component({
  selector: 'app-sidebar-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar-nav.component.html',
  styleUrls: ['./sidebar-nav.component.css']
})
export class SidebarNavComponent implements OnInit, OnDestroy {
  @Input() links: NavLink[] = [];
  @Input() name = '';
  @Input() role = '';

  readonly sendIcon = SEND_ICON;
  activeHref = '';
  /** Open because a mouse or pen is over the sidebar */
  private hovered = false;
  /** Open because keyboard focus is inside the sidebar */
  private focused = false;
  /** Open because the monogram was tapped or clicked */
  pinned = false;
  private sub?: Subscription;

  constructor(private router: Router, private host: ElementRef<HTMLElement>) { }

  get expanded(): boolean {
    return this.hovered || this.focused || this.pinned;
  }

  /** "Deepak Sharma" becomes "DS" for the monogram */
  get initials(): string {
    return this.name.split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  }

  icon(href: string): string[] {
    return ICONS[href] ?? [];
  }

  onPointerEnter(event: PointerEvent) {
    // A touch "hover" would open and close it on every tap; touch uses the monogram instead
    if (event.pointerType !== 'touch') { this.hovered = true; }
  }

  onPointerLeave() {
    this.hovered = false;
  }

  onFocusIn(event: FocusEvent) {
    // Only keyboard focus opens it; a mouse click should not leave it stuck open
    const target = event.target as HTMLElement | null;
    if (target?.matches(':focus-visible')) { this.focused = true; }
  }

  onFocusOut(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) { this.focused = false; }
  }

  toggle() {
    this.pinned = !this.pinned;
  }

  @HostListener('document:keydown.escape')
  close() {
    this.pinned = false;
    this.hovered = false;
  }

  ngOnInit() {
    // The page's sections are lazy-loaded, so check again shortly after each navigation
    this.sub = this.router.events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.updateSoon());
    this.updateSoon();
  }

  private updateSoon() {
    [0, 300, 1000].forEach((ms) => setTimeout(() => this.update(), ms));
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  update() {
    const sections = this.links
      .map((link) => ({ href: link.href, el: document.querySelector(link.href) }))
      .filter((s): s is { href: string; el: Element } => !!s.el);
    let active = sections[0]?.href ?? '';
    for (const s of sections) {
      if (s.el.getBoundingClientRect().top <= OFFSET + 80) { active = s.href; }
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0 && window.scrollY >= max - 2 && sections.length) { active = sections[sections.length - 1].href; }
    this.activeHref = active;
  }

  scrollTo(href: string, event: Event) {
    event.preventDefault();
    this.pinned = false;
    const el = document.querySelector(href);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - OFFSET, behavior: 'smooth' });
    } else {
      // On a project page the sections live on the home route
      this.router.navigateByUrl('/' + href);
    }
  }
}
