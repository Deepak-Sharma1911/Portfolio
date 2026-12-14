/**
 * Scrolls to a section such as "#projects", retrying for about 3 seconds while
 * a lazily loaded page renders it (e.g. right after navigating home).
 */
export function scrollToSection(selector: string, tries = 30): void {
  const el = document.querySelector(selector);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else if (tries > 0) {
    setTimeout(() => scrollToSection(selector, tries - 1), 100);
  }
}
