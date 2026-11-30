// header.component.ts - UPDATED
import { Component, OnInit, OnDestroy, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';

import { Subject, takeUntil, filter } from 'rxjs';
import { ContactPanelComponent } from '../contact-panel/contact-panel.component';
import { WordPressMenuItem, WordPressService2 } from '../services/wordpress.service.service';
import { SITE, SITE_MAPS_URL, SITE_W3W_URL } from '../site-config';

/** Below this width the desktop nav collapses into the slide-out drawer (keep in sync with header.component.scss) */
const MOBILE_NAV_BREAKPOINT = 1240;




@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ContactPanelComponent, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly site = SITE;
  readonly mapsUrl = SITE_MAPS_URL;
  readonly w3wUrl = SITE_W3W_URL;

  menuItems: WordPressMenuItem[] = [];
  /** Drawer sub-menus currently expanded (by menu item ID) */
  private expanded = new Set<number>();
  isMenuOpen = false;
  isScrolled = false;
  isContactPanelOpen = false;
  private destroy$ = new Subject<void>();
  wpService = inject(WordPressService2)

  constructor(
    private router: Router
  ) {}

  ngOnInit() {
    this.loadMenu();
    this.setupRouterEvents();
    this.checkScrollPosition();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Open contact panel
   */
  openContactPanel() {
    this.isContactPanelOpen = true;
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close contact panel (called from child component)
   */
  onContactPanelClose() {
    this.isContactPanelOpen = false;
    document.body.style.overflow = '';
  }

  /**
   * Handle navigation link clicks
   */
  handleNavClick(event: Event, item: WordPressMenuItem) {
    event.preventDefault();

    // In the drawer, parent items expand/collapse their children instead of navigating
    if (item.children && item.children.length > 0 && this.isMobileNav()) {
      this.toggleDropdown(item);
    } else if (item.children && item.children.length > 0 && !item.slug) {
      return; // desktop parent with no page of its own — hover shows the dropdown
    } else {
      // Close menu on navigation
      this.closeMenu();

      // Navigate to home or prices route
      if (item.slug === 'home' || item.slug === '') {
        this.router.navigate(['/']);
      } else if (item.slug === 'prices') {
        this.router.navigate(['/prices']);
      }
       else if (item.slug === 'contact-us') {
        this.router.navigate(['/contact-us']);
      }
       else if (item.slug === 'marquee-hire-areas') {
        this.router.navigate(['/service-areas']);
      }
        else {
        this.router.navigate([`/${item.slug}`]);
      }
      // All other routes are disabled (do nothing)
    }
  }

  /**
   * Load primary navigation menu from WordPress
   */
  private loadMenu() {
    this.wpService.getPrimaryMenu()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (items: WordPressMenuItem[]) => {
          // WordPress unreachable or menu empty → keep the site navigable
          this.menuItems = items?.length ? items : this.getFallbackMenu();

        },
        error: (err: any) => {

          this.menuItems = this.getFallbackMenu();
        }
      });
  }

  /**
   * Fallback menu structure if WordPress is unavailable
   */
  private getFallbackMenu(): WordPressMenuItem[] {
    return [
      { ID: 1, title: 'Home', url: '#', slug: 'home' },
      {
        ID: 2,
        title: 'Marquee Styles',
        url: '#',
        slug: 'marquee-styles',
        children: [
          { ID: 21, title: 'Wedding Marquees', url: '#', slug: 'wedding-marquees' },
          { ID: 22, title: 'Corporate Events', url: '#', slug: 'corporate-events' },
          { ID: 23, title: 'Festival Marquees', url: '#', slug: 'festival-marquees' }
        ]
      },
      {
        ID: 3,
        title: 'Accessories',
        url: '#',
        slug: 'accessories',
        children: [
          { ID: 31, title: 'Furniture', url: '#', slug: 'furniture' },
          { ID: 32, title: 'Lighting', url: '#', slug: 'lighting' },
          { ID: 33, title: 'Flooring', url: '#', slug: 'flooring' }
        ]
      },
      { ID: 4, title: 'Gallery', url: '#', slug: 'gallery' },
      { ID: 5, title: 'Testimonials', url: '#', slug: 'testimonials' },
      { ID: 6, title: 'Service Areas', url: '#', slug: 'service-areas' },
      { ID: 7, title: 'Prices', url: '#', slug: 'prices' },
      { ID: 8, title: 'Contact Us', url: '#', slug: 'contact-us' }
    ];
  }

  /**
   * Setup router events to close mobile menu on navigation
   */
  private setupRouterEvents() {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.closeMenu();
      });
  }

  /**
   * Toggle mobile menu
   */
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;

    if (this.isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  /**
   * Close mobile menu
   */
  closeMenu() {
    this.isMenuOpen = false;
    this.expanded.clear();
    if (!this.isContactPanelOpen) {
      document.body.style.overflow = '';
    }
  }

  /**
   * Check if current route is active
   */
  isActive(slug: string): boolean {
    const currentUrl = this.router.url;

    if (slug === 'home' || slug === '') {
      return currentUrl === '/' || currentUrl === '';
    }

    return currentUrl.includes(`/${slug}`);
  }

  /**
   * Listen for scroll events to add shadow to header
   */
  @HostListener('window:scroll')
  onWindowScroll() {
    this.checkScrollPosition();
  }

  /**
   * Check scroll position and update header state
   */
  private checkScrollPosition() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled = scrollPosition > 20;

    const header = document.querySelector('.site-header');
    if (header) {
      if (this.isScrolled) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }

  /**
   * Expand / collapse a sub-menu in the mobile drawer
   */
  toggleDropdown(item: WordPressMenuItem) {
    this.expanded.has(item.ID) ? this.expanded.delete(item.ID) : this.expanded.add(item.ID);
  }

  isExpanded(item: WordPressMenuItem): boolean {
    return this.expanded.has(item.ID);
  }

  private isMobileNav(): boolean {
    return window.innerWidth < MOBILE_NAV_BREAKPOINT;
  }

  /**
   * Close the drawer if the window is widened past the mobile breakpoint
   */
  @HostListener('window:resize')
  onResize() {
    if (this.isMenuOpen && !this.isMobileNav()) {
      this.closeMenu();
    }
  }

  /**
   * Close menu on ESC key press
   */
  @HostListener('document:keydown.escape')
  onEscapeKey() {
    if (this.isMenuOpen) {
      this.closeMenu();
    }
    if (this.isContactPanelOpen) {
      this.onContactPanelClose();
    }
  }
}
