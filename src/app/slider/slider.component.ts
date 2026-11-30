// slider.component.ts
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaItem } from '../services/wordpress.service.service';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss'
})
export class SliderComponent implements OnInit, OnDestroy {
  @Input() images: MediaItem[] = [];
  @Input() autoplay = true;
  @Input() speed = 5000;
  @Input() showCaptions = true;
  @Input() showDots = true;
  @Input() showCta = true;
  @Input() useSize: 'thumbnail' | 'medium' | 'large' | 'full' = 'large';
  /**
   * 'cover'   – image fills the slide, cropped as needed (original behaviour).
   * 'contain' – image is shown at its original aspect ratio; empty space around
   *             it is filled with a blurred, colour-matched backdrop derived from
   *             the same image.
   */
  @Input() fitMode: 'cover' | 'contain' = 'cover';

  currentIndex = 0;
  private intervalId: any;
  private touchStartX: number | null = null;

  // ── Touch swipe (arrows are hidden on small phones) ─────────────────────
  onTouchStart(e: TouchEvent) {
    this.touchStartX = e.touches[0]?.clientX ?? null;
  }

  onTouchEnd(e: TouchEvent) {
    if (this.touchStartX === null || this.images.length < 2) return;
    const dx = (e.changedTouches[0]?.clientX ?? this.touchStartX) - this.touchStartX;
    this.touchStartX = null;
    if (Math.abs(dx) < 40) return;
    dx < 0 ? this.next() : this.prev();
  }

  ngOnInit() {
    if (this.autoplay && this.images.length > 1) {
      this.startAutoplay();
    }
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  getSizedImage(image: MediaItem): string {
    return image.sizes[this.useSize]?.source_url || image.source_url;
  }

  getImageSrc(image: MediaItem): string {
    return this.useSize === 'full' ? image.source_url : this.getSizedImage(image);
  }

  /**
   * Responsive srcset built from every WordPress rendition (≥ 640px wide).
   * The browser then picks the right file for the screen width and pixel density —
   * e.g. 2048px on a 1920px desktop, 1536px on a laptop, 768–1024px on phones —
   * instead of stretching the 1024px "large" size across a full-width hero.
   */
  getSrcset(image: MediaItem): string | null {
    const r = (image.renditions || []).filter(x => x.width >= 640);
    if (!r.length) return null;
    return r.map(x => `${x.source_url.replace(/ /g, '%20').replace(/,/g, '%2C')} ${x.width}w`).join(', ');
  }

  /** Best single fallback for browsers without srcset: the largest rendition ≤ 2048px, else the original */
  getFallbackSrc(image: MediaItem): string {
    const r = (image.renditions || []).filter(x => x.width <= 2048);
    return r.length ? r[r.length - 1].source_url : image.source_url;
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.resetAutoplay();
  }

  prev() {
    this.currentIndex = this.currentIndex === 0
      ? this.images.length - 1
      : this.currentIndex - 1;
    this.resetAutoplay();
  }

  goToSlide(index: number) {
    this.currentIndex = index;
    this.resetAutoplay();
  }

  private startAutoplay() {
    this.intervalId = setInterval(() => this.next(), this.speed);
  }

  private stopAutoplay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private resetAutoplay() {
    if (this.autoplay) {
      this.stopAutoplay();
      this.startAutoplay();
    }
  }
}
