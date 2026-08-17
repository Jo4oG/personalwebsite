import { Component, signal } from '@angular/core';
import { LINKS, PROFILE } from '../../data/portfolio-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  readonly links = LINKS;
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();
  readonly copied = signal(false);

  async copyEmail(): Promise<void> {
    const email = this.links.find((l) => l.icon === 'mail')?.href.replace('mailto:', '');
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }
}
