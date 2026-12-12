import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonalInfo } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  @Input() personalInfo?: PersonalInfo;
  copiedStr = '';

  /** The quote is stored with literal quote marks around it */
  unquote(text?: string): string {
    return (text ?? '').replace(/^["“]|["”]$/g, '');
  }

  copyToClipboard(text: string | undefined, type: string) {
    if (text) {
      navigator.clipboard.writeText(text).then(() => {
        this.copiedStr = type;
        setTimeout(() => this.copiedStr = '', 2000);
      });
    }
  }
}
