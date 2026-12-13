import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Certification } from '../../core/models/portfolio.models';
import { LightboxComponent } from '../../shared/components/lightbox/lightbox.component';

/**
 * Certifications: a heading with a certificate drawing, then one card per
 * certification with its provider mark, issue date, the certifying body's
 * own badge text and, when the data has one, a link to the credential.
 */
@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, LightboxComponent],
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.css']
})
export class CertificationsComponent {
  @Input() certifications: Certification[] = [];

  /** The certification shown large in the viewer, if any */
  open: Certification | null = null;

  /** Which provider mark to draw: microsoft, aws, github, or initials for anything else */
  provider(cert: Certification): 'microsoft' | 'aws' | 'github' | 'other' {
    const issuer = cert.issuer.toLowerCase();
    if (issuer.includes('microsoft')) { return 'microsoft'; }
    if (issuer === 'aws' || issuer.includes('amazon')) { return 'aws'; }
    if (issuer.includes('github')) { return 'github'; }
    return 'other';
  }

  /** Issuer written out in full where the data abbreviates it */
  issuerName(cert: Certification): string {
    return cert.issuer.trim().toUpperCase() === 'AWS' ? 'Amazon Web Services' : cert.issuer;
  }

  /**
   * The badge reads what the title itself states, e.g. "Microsoft Certified"
   * from "Microsoft Certified: Azure Developer Associate". No badge otherwise.
   */
  badge(cert: Certification): string {
    const match = /^(.*?\bCertified)\s*:/i.exec(cert.title);
    return match ? match[1].trim() : '';
  }

  /** Splits off a trailing exam code like "(AZ-204)" so it never breaks at its hyphen */
  titleParts(cert: Certification): [string, string] {
    const match = /^(.*?)\s*(\([^()]+\))$/.exec(cert.title);
    return match ? [match[1], match[2]] : [cert.title, ''];
  }

  initials(text: string): string {
    return text.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  hasLink(cert: Certification): boolean {
    return !!cert.link && cert.link.trim() !== '' && cert.link.trim() !== '#';
  }
}
