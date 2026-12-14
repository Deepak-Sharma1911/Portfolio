import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/** A wave of points for the data-platform scene, nearer rows larger and stronger */
const DATA_POINTS = Array.from({ length: 12 * 40 }, (_, i) => {
  const row = Math.floor(i / 40), col = i % 40;
  const x = 6 + col * 10 + row * 2;
  const y = 52 + row * 9 - 26 * Math.sin(col / 5 + row / 3) * Math.cos(col / 13);
  return { x, y: Math.round(y * 10) / 10, r: 0.8 + row * 0.12, o: 0.25 + row * 0.06 };
});

/**
 * The drawn scene for a project (market, power, data, thermal, factory or
 * document). It fills its host, so size and position it from outside. Used on
 * the project cards and inside the laptop on the case study page.
 */
@Component({
  selector: 'app-project-scene',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-scene.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectSceneComponent {
  @Input() visual?: string;
  readonly dataPoints = DATA_POINTS;
}
