import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { PageShellComponent } from '../page-shell/page-shell.component';
import { SITE, SITE_ADDRESS_ONE_LINE, SITE_MAPS_URL, SITE_W3W_URL } from '../site-config';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, RouterLink, PageShellComponent],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent implements OnInit {
  readonly site = SITE;
  readonly addressOneLine = SITE_ADDRESS_ONE_LINE;
  readonly mapsUrl = SITE_MAPS_URL;
  readonly w3wUrl = SITE_W3W_URL;

  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle("Contact Us | Baillies Marquees");
    this.meta.updateTag({
      name: 'description',
      content: "Contact Baillies Marquees Ltd, Legbrannoch Road, Motherwell ML1 5SZ, by phone or email. For marquee hire quotes, please use our free quotation form."
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
