import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Slide } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  @Input() slides: Slide[] = [];
  /** The career objective from details.json, shown under the slides */
  @Input() set quote(text: string | undefined) {
    // The data stores it wrapped in literal quote marks
    this.objective = (text ?? '').replace(/^["“]|["”]$/g, '').trim();
  }
  objective = '';
  currentSlide = 0;
  /** Time each slide stays up, in ms. The active track fills over this time. */
  readonly slideInterval = 5000;
  /** True while the visitor hovers or focuses the hero, or prefers reduced motion */
  isPaused = false;
  private intervalId: any;
  private reducedMotion = false;

  ngOnInit() {
    this.reducedMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reducedMotion) {
      this.isPaused = true;
      return;
    }
    this.startSlideshow();
  }

  ngOnDestroy() {
    this.stopSlideshow();
  }

  startSlideshow() {
    this.stopSlideshow();
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, this.slideInterval);
  }

  stopSlideshow() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  nextSlide() {
    if (this.slides.length > 0) {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    }
  }

  setSlide(index: number) {
    this.currentSlide = index;
    // Reset timer when manually navigating
    if (!this.isPaused) {
      this.startSlideshow();
    }
  }

  /** Hold the current slide while the visitor reads or uses the controls */
  pause() {
    this.isPaused = true;
    this.stopSlideshow();
  }

  resume() {
    if (this.reducedMotion) { return; }
    this.isPaused = false;
    this.startSlideshow();
  }
}
