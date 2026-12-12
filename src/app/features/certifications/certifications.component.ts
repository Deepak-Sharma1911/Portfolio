import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Certification } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { LightboxComponent } from '../../shared/components/lightbox/lightbox.component';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, LightboxComponent],
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.css']
})
export class CertificationsComponent {
  @Input() certifications: Certification[] = [];

  /** The certification shown large in the viewer, if any */
  open: Certification | null = null;
}
