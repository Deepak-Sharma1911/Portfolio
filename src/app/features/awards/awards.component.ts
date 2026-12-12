import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Award, Certification } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { LightboxComponent } from '../../shared/components/lightbox/lightbox.component';

@Component({
  selector: 'app-awards',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, LightboxComponent],
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent {
  @Input() awards: Award[] = [];
  /** Kept so existing callers still compile; certifications now have their own section */
  @Input() certifications: Certification[] = [];

  /** The award shown large in the viewer, if any */
  open: Award | null = null;
}
