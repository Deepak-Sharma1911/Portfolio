import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * A full-screen viewer for one image (a certificate, a badge, an award photo).
 * Closes on Escape, on the close button, or on a click outside the image,
 * and hands focus back to whatever opened it.
 */
@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lightbox.component.html',
  styleUrls: ['./lightbox.component.css']
})
export class LightboxComponent implements AfterViewInit, OnDestroy {
  @Input() src = '';
  @Input() alt = '';
  @Input() caption = '';
  /** Optional external link shown under the image, e.g. a credential's verification page */
  @Input() link = '';
  @Input() linkLabel = 'Verify';
  @Output() closed = new EventEmitter<void>();

  @ViewChild('closeButton') closeButton?: ElementRef<HTMLButtonElement>;
  private opener: HTMLElement | null = null;

  ngAfterViewInit() {
    this.opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    this.closeButton?.nativeElement.focus();
  }

  ngOnDestroy() {
    document.body.style.overflow = '';
    this.opener?.focus?.();
  }

  @HostListener('document:keydown.escape')
  close() {
    this.closed.emit();
  }

  /** Close only when the click lands on the backdrop, not on the image or its caption */
  onBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }
}
