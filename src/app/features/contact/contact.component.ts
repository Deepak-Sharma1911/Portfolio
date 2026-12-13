import { Component, ElementRef, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PersonalInfo } from '../../core/models/portfolio.models';

/** One profile button under "Connect with me" */
interface Profile {
  label: string;
  url: string;
  /** Icon path(s) on a 24 by 24 grid */
  paths: string[];
  /** Brand marks drawn filled; Lucide icons drawn as strokes */
  filled: boolean;
}

/** What the form last did, shown in a live region under the button */
type SendState = 'idle' | 'sending' | 'sent' | 'failed' | 'mail-app';

/**
 * Contact: a heading with an envelope and paper plane, the real contact
 * details with copy buttons, the profiles that exist, and a message form.
 *
 * The form never pretends to send. With `personal.contactFormEndpoint` set it
 * POSTs the message there and reports the real result; without one it opens
 * the visitor's email app with the message addressed and filled in.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  @Input() personalInfo?: PersonalInfo;

  /** Which detail was just copied ('email' or 'phone'), for the check mark and announcement */
  copiedStr = '';

  state: SendState = 'idle';
  /** True once the visitor has tried to send, so every empty field shows its error */
  attempted = false;

  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
    subject: ['', [Validators.required, Validators.maxLength(150)]],
    message: ['', [Validators.required, Validators.maxLength(5000)]]
  });

  copyToClipboard(text: string | undefined, type: string) {
    if (text) {
      navigator.clipboard.writeText(text).then(() => {
        this.copiedStr = type;
        setTimeout(() => this.copiedStr = '', 2000);
      });
    }
  }

  /** A URL counts only when it is real, never '#' or empty */
  isReal(url?: string): boolean {
    return !!url && url.trim() !== '' && url.trim() !== '#';
  }

  get profiles(): Profile[] {
    const p = this.personalInfo;
    if (!p) { return []; }
    const all: Array<Profile | null> = [
      this.isReal(p.github) ? { label: 'GitHub', url: p.github!, filled: false, paths: [
        'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4',
        'M9 18c-4.51 2-5-2-7-2'] } : null,
      this.isReal(p.linkedin) ? { label: 'LinkedIn', url: p.linkedin, filled: false, paths: [
        'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z', 'M2 9h4v12H2z', 'M6 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'] } : null,
      this.isReal(p.youtube) ? { label: 'YouTube', url: p.youtube!, filled: false, paths: [
        'M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17', 'm10 15 5-3-5-3z'] } : null,
      this.isReal(p.x) ? { label: 'X', url: p.x!, filled: true, paths: [
        'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z'] } : null,
      this.isReal(p.stackoverflow) ? { label: 'Stack Overflow', url: p.stackoverflow!, filled: true, paths: [
        'M15.725 0l-1.72 1.277 6.39 8.588 1.716-1.277L15.725 0zm-3.94 3.418l-1.369 1.644 8.225 6.85 1.369-1.644-8.225-6.85zm-3.15 4.465l-.905 1.94 9.702 4.517.904-1.94-9.701-4.517zm-1.85 4.86l-.44 2.093 10.473 2.201.44-2.092-10.473-2.203zM1.89 15.47V24h19.19v-8.53h-2.133v6.397H4.021v-6.396H1.89zm4.265 2.133v2.13h10.66v-2.13H6.154z'] } : null
    ];
    return all.filter((x): x is Profile => x !== null);
  }

  /** The error to show under a field, or '' while it is fine or untouched */
  error(field: 'name' | 'email' | 'subject' | 'message'): string {
    const control = this.form.controls[field];
    if (control.valid || !(control.touched || this.attempted)) { return ''; }
    const label = { name: 'your name', email: 'your email', subject: 'a subject', message: 'a message' }[field];
    if (control.hasError('required')) { return `Please enter ${label}.`; }
    if (control.hasError('pattern')) { return 'Please enter a valid email address, like name@example.com.'; }
    if (control.hasError('maxlength')) { return 'This is too long.'; }
    return '';
  }

  submit() {
    this.attempted = true;
    if (this.form.invalid) {
      // Take the visitor to the first field that needs attention
      const first = this.host.nativeElement.querySelector<HTMLElement>('form .ng-invalid');
      first?.focus();
      return;
    }
    if (this.state === 'sending' || !this.personalInfo) { return; }

    const value = this.form.getRawValue();
    const endpoint = this.personalInfo.contactFormEndpoint?.trim();

    if (endpoint) {
      this.state = 'sending';
      const headers = new HttpHeaders({ Accept: 'application/json' });
      this.http.post(endpoint, value, { headers }).subscribe({
        next: () => {
          this.state = 'sent';
          this.form.reset();
          this.attempted = false;
        },
        error: () => this.state = 'failed'
      });
      return;
    }

    // No form service: hand the message to the visitor's own email app
    const body = `${value.message}\n\n${value.name}\n${value.email}`;
    window.location.href = `mailto:${this.personalInfo.email}?subject=${encodeURIComponent(value.subject)}&body=${encodeURIComponent(body)}`;
    this.state = 'mail-app';
  }
}
