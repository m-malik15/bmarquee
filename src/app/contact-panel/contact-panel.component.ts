// contact-panel.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SITE, SITE_W3W_URL } from '../site-config';

@Component({
  selector: 'app-contact-panel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './contact-panel.component.html',
  styleUrls: ['./contact-panel.component.scss']
})
export class ContactPanelComponent {
  @Input() isPanelOpen = false;
  @Output() isPanelOpenChange = new EventEmitter<boolean>();

  readonly site = SITE;
  readonly w3wUrl = SITE_W3W_URL;

  readonly phones = (Object.keys(SITE.phones) as (keyof typeof SITE.phones)[])
    .map(key => ({ key, ...SITE.phones[key] }));

  closePanel() {
    this.isPanelOpen = false;
    this.isPanelOpenChange.emit(false);
    document.body.style.overflow = '';
  }
}
