import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

/**
 * The header beside the sidebar on laptops and up: the site mark, the name
 * and role, the theme switch and profile links. Phones and tablets use the
 * floating pill navbar instead.
 */
@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [CommonModule, ThemeToggleComponent],
  templateUrl: './top-bar.component.html'
})
export class TopBarComponent {
  @Input() name = '';
  @Input() role = '';
  @Input() github?: string;
  @Input() linkedin?: string;

  /** A link is shown only once it is a real URL, never '#' or empty */
  isReal(url?: string): boolean {
    return !!url && url.trim() !== '' && url.trim() !== '#';
  }
}
