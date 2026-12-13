import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Theme, ThemeService } from '../../../core/services/theme.service';

/** A compact sun / moon pill that switches between light and dark mode */
@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theme-toggle.component.html',
  styleUrls: ['./theme-toggle.component.css']
})
export class ThemeToggleComponent {
  /** Drop the pill's own border and shadow, for use inside another bar */
  @Input() bare = false;

  readonly theme$ = this.themes.theme$;

  constructor(private themes: ThemeService) { }

  set(theme: Theme) {
    this.themes.setTheme(theme);
  }
}
