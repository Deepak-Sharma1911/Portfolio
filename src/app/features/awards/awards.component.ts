import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { Certification } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-awards',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent {
  @Input() awards: string[] = [];
  @Input() certifications: Certification[] = [];
}
