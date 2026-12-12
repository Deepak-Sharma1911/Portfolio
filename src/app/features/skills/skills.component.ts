import { Component, Input } from '@angular/core';
import { CommonModule, KeyValuePipe } from '@angular/common';
import { Skills } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, KeyValuePipe, SectionHeaderComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  @Input() skills?: Skills;

  /** Keep the categories in the order they appear in the data */
  keepOrder = (): number => 0;
}
