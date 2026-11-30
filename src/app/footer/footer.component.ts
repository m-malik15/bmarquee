// footer.component.ts
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SITE, SITE_MAPS_URL, SITE_W3W_URL } from '../site-config';

interface FooterLink {
  title: string;
  path: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  readonly site = SITE;
  readonly mapsUrl = SITE_MAPS_URL;
  readonly w3wUrl = SITE_W3W_URL;

  currentYear = new Date().getFullYear();
  showBackToTop = false;

  quickLinks: FooterLink[] = [
    { title: 'Home',            path: '/' },
    { title: 'Prices',          path: '/prices' },
    { title: 'Gallery',         path: '/gallery' },
    { title: 'Service Areas',   path: '/service-areas' },
    { title: 'Free Quotation',  path: '/free-quote' },
    { title: 'Contact Us',      path: '/contact-us' },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > 400;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
